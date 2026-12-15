import test from 'node:test';
import assert from 'node:assert/strict';
import {
  STARTING_CREDITS,
  createSeedState,
  loadOrSeedState,
  getMemberBalance,
  verifyAllMemberBalances,
  queryOffers,
  isOfferFullyBooked,
  getOpenSlots,
  bookSession,
  cancelBooking,
  completeBooking,
  rateBooking,
  createOffer,
} from '../src/lib/engine.js';

const NOW = 1_765_000_000_000;

test('seed state satisfies starting invariants and corrupted storage fallback', () => {
  const seed = createSeedState(NOW);
  assert.ok(seed.members.length >= 5);
  assert.ok(seed.offers.length >= 12);
  assert.equal(getMemberBalance(seed, 'm-aarav'), STARTING_CREDITS);
  assert.equal(verifyAllMemberBalances(seed).ok, true);

  // Fully booked offer seeded
  const fullyBooked = seed.offers.find((o) => o.id === 'off-14');
  assert.equal(isOfferFullyBooked(fullyBooked, NOW), true);

  // Corrupted or empty storage safely falls back
  const fromNull = loadOrSeedState(null, NOW);
  assert.equal(fromNull.offers.length, seed.offers.length);

  const fromGarbage = loadOrSeedState('{not valid json!!!', NOW);
  assert.equal(fromGarbage.members.length, seed.members.length);

  const fromPartial = loadOrSeedState(JSON.stringify({ members: [] }), NOW);
  assert.equal(fromPartial.offers.length, seed.offers.length);
});

test('marketplace search, filters, and sort work together', () => {
  const state = createSeedState(NOW);

  const codingIntermediate = queryOffers(
    state,
    { search: 'react', category: 'Coding', level: 'Intermediate', sortBy: 'cost-asc' },
    NOW
  );
  assert.equal(codingIntermediate.length, 1);
  assert.equal(codingIntermediate[0].id, 'off-1');

  const byMentor = queryOffers(state, { search: 'Meera', sortBy: 'cost-asc' }, NOW);
  assert.equal(byMentor.length, 2);
  assert.ok(byMentor.every((o) => o.mentorName === 'Meera Iyer'));

  const sortedCostDesc = queryOffers(state, { sortBy: 'cost-desc' }, NOW);
  for (let i = 1; i < sortedCostDesc.length; i += 1) {
    assert.ok(sortedCostDesc[i - 1].creditCost >= sortedCostDesc[i].creditCost);
  }
});

test('booking succeeds, deducts credits, writes ledger, and does not pay mentor yet', () => {
  const state = createSeedState(NOW);
  const offer = state.offers.find((o) => o.id === 'off-3'); // Priya, 3 credits
  const openSlot = getOpenSlots(offer, NOW)[0];
  const mentorBalanceBefore = getMemberBalance(state, offer.mentorId);

  const res = bookSession(
    state,
    { learnerId: 'm-aarav', offerId: offer.id, slotId: openSlot.id },
    NOW
  );
  assert.equal(res.ok, true);
  assert.equal(res.newBalance, 7);
  assert.equal(getMemberBalance(res.state, 'm-aarav'), 7);
  assert.equal(getMemberBalance(res.state, offer.mentorId), mentorBalanceBefore);
  assert.equal(res.ledgerEntry.amount, -3);
  assert.equal(res.ledgerEntry.type, 'booking');
  assert.equal(verifyAllMemberBalances(res.state).ok, true);
});

test('all 5 blocked booking conditions return clear errors', () => {
  const state = createSeedState(NOW);

  // 1. Not enough credits (Kabir has 4 credits and 2 active bookings; off-11 costs 5)
  const off11 = state.offers.find((o) => o.id === 'off-11');
  const off11Slot = getOpenSlots(off11, NOW)[0];
  const lowCreditErr = bookSession(
    state,
    { learnerId: 'm-kabir', offerId: off11.id, slotId: off11Slot.id },
    NOW
  );
  assert.equal(lowCreditErr.ok, false);
  assert.match(lowCreditErr.error, /not enough credits/i);

  // 2a. Slot already taken
  const takenErr = bookSession(
    state,
    { learnerId: 'm-zara', offerId: 'off-2', slotId: 'slot-2-1' },
    NOW
  );
  assert.equal(takenErr.ok, false);
  assert.match(takenErr.error, /already booked/i);

  // 2b. Slot in the past
  const pastState = {
    ...state,
    offers: state.offers.map((o) =>
      o.id !== 'off-9'
        ? o
        : { ...o, slots: [...o.slots, { id: 'slot-past', startTime: NOW - 1000, bookedByBookingId: null }] }
    ),
  };
  const pastErr = bookSession(
    pastState,
    { learnerId: 'm-aarav', offerId: 'off-9', slotId: 'slot-past' },
    NOW
  );
  assert.equal(pastErr.ok, false);
  assert.match(pastErr.error, /past/i);

  // 3. Learner already has 3 active bookings (Priya in seed state)
  const off9Slot = getOpenSlots(state.offers.find((o) => o.id === 'off-9'), NOW)[0];
  const maxErr = bookSession(
    state,
    { learnerId: 'm-priya', offerId: 'off-9', slotId: off9Slot.id },
    NOW
  );
  assert.equal(maxErr.ok, false);
  assert.match(maxErr.error, /3 active/i);

  // 4. Overlapping time slot (Zara books off-1 slot 1-1, then tries off-3 slot 3-1 at exact same time)
  const z1 = bookSession(state, { learnerId: 'm-zara', offerId: 'off-1', slotId: 'slot-1-1' }, NOW);
  assert.equal(z1.ok, true);
  const overlapErr = bookSession(
    z1.state,
    { learnerId: 'm-zara', offerId: 'off-3', slotId: 'slot-3-1' },
    NOW
  );
  assert.equal(overlapErr.ok, false);
  assert.match(overlapErr.error, /overlap/i);

  // 5. Booking own offer
  const ownErr = bookSession(
    state,
    { learnerId: 'm-aarav', offerId: 'off-1', slotId: 'slot-1-1' },
    NOW
  );
  assert.equal(ownErr.ok, false);
  assert.match(ownErr.error, /own skill offer/i);
});

test('cancellation refunds follow 2-hour rule and reopen slot', () => {
  const state = createSeedState(NOW);

  // >= 2 hours before start (BK-1003, 5.5h ahead, cost 2) -> full refund 2
  const fullCancel = cancelBooking(state, { memberId: 'm-priya', bookingId: 'BK-1003' }, NOW);
  assert.equal(fullCancel.ok, true);
  assert.equal(fullCancel.refundAmount, 2);
  assert.equal(fullCancel.newBalance, 5);
  const slot7 = fullCancel.state.offers.find((o) => o.id === 'off-7').slots.find((s) => s.id === 'slot-7-0');
  assert.equal(slot7.bookedByBookingId, null);

  // < 2 hours before start (BK-1002, ~1h ahead, cost 3) -> floor(3 * 0.5) = 1
  const halfCancel = cancelBooking(
    fullCancel.state,
    { memberId: 'm-priya', bookingId: 'BK-1002' },
    NOW
  );
  assert.equal(halfCancel.ok, true);
  assert.equal(halfCancel.refundAmount, 1);
  assert.equal(halfCancel.newBalance, 6);
  const slot5 = halfCancel.state.offers.find((o) => o.id === 'off-5').slots.find((s) => s.id === 'slot-5-0');
  assert.equal(slot5.bookedByBookingId, null);

  // Cannot cancel already cancelled
  const doubleCancel = cancelBooking(
    halfCancel.state,
    { memberId: 'm-priya', bookingId: 'BK-1002' },
    NOW
  );
  assert.equal(doubleCancel.ok, false);

  // Cannot cancel completed session
  const compCancel = cancelBooking(state, { memberId: 'm-rohan', bookingId: 'BK-1005' }, NOW);
  assert.equal(compCancel.ok, false);
  assert.equal(verifyAllMemberBalances(halfCancel.state).ok, true);
});

test('mentor completion requires start time passed and pays mentor only on completion', () => {
  const state = createSeedState(NOW);

  // Before start time -> blocked (BK-1004 starts in +4h)
  const early = completeBooking(state, { mentorId: 'm-aarav', bookingId: 'BK-1004' }, NOW);
  assert.equal(early.ok, false);
  assert.match(early.error, /before its scheduled start time/i);

  // After start time -> succeeds (BK-1001 started 25m ago)
  const done = completeBooking(state, { mentorId: 'm-aarav', bookingId: 'BK-1001' }, NOW);
  assert.equal(done.ok, true);
  assert.equal(done.earnedCredits, 2);
  assert.equal(getMemberBalance(done.state, 'm-aarav'), 12);

  // Cancelled session can never be completed
  const cancelled = cancelBooking(state, { memberId: 'm-kabir', bookingId: 'BK-1004' }, NOW);
  assert.equal(cancelled.ok, true);
  const compAfterCancel = completeBooking(
    cancelled.state,
    { mentorId: 'm-aarav', bookingId: 'BK-1004' },
    NOW + 10 * 3600 * 1000
  );
  assert.equal(compAfterCancel.ok, false);
  assert.match(compAfterCancel.error, /cancelled/i);
});

test('rating completed session works once and updates offer average rating', () => {
  const state = createSeedState(NOW);

  // Cannot rate Booked session
  const rateBooked = rateBooking(
    state,
    { learnerId: 'm-kabir', bookingId: 'BK-1004', score: 5 },
    NOW
  );
  assert.equal(rateBooked.ok, false);

  // Rate Completed session BK-1005 (off-8 had [4, 5] -> adding 3 gives [4,5,3] avg 4.0)
  const rated = rateBooking(
    state,
    { learnerId: 'm-rohan', bookingId: 'BK-1005', score: 3 },
    NOW
  );
  assert.equal(rated.ok, true);
  assert.equal(rated.averageRating.average, 4);
  assert.equal(rated.averageRating.count, 3);

  // Second rating is blocked
  const second = rateBooking(
    rated.state,
    { learnerId: 'm-rohan', bookingId: 'BK-1005', score: 5 },
    NOW
  );
  assert.equal(second.ok, false);
  assert.match(second.error, /already rated/i);
});

test('createOffer validates fields and rejects missing or past slots', () => {
  const state = createSeedState(NOW);

  const missingSlots = createOffer(
    state,
    {
      mentorId: 'm-aarav',
      title: 'Docker Compose Deep Dive',
      category: 'Coding',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slotTimes: [],
    },
    NOW
  );
  assert.equal(missingSlots.ok, false);
  assert.ok(missingSlots.fieldErrors.slots);

  const pastSlot = createOffer(
    state,
    {
      mentorId: 'm-aarav',
      title: 'Docker Compose Deep Dive',
      category: 'Coding',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slotTimes: [NOW - 60_000],
    },
    NOW
  );
  assert.equal(pastSlot.ok, false);
  assert.ok(pastSlot.fieldErrors.slots);

  const valid = createOffer(
    state,
    {
      mentorId: 'm-aarav',
      title: 'Docker Compose Deep Dive',
      category: 'Coding',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      slotTimes: [NOW + 86_400_000],
    },
    NOW
  );
  assert.equal(valid.ok, true);
  assert.equal(valid.offer.slots.length, 1);
});
