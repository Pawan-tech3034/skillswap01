export const STARTING_CREDITS = 10;
export const MAX_ACTIVE_BOOKINGS = 3;
export const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
export const STORAGE_KEY = 'skillswap_state_v1';

export const CATEGORIES = [
  'Coding',
  'Design',
  'Music',
  'Languages',
  'Academics',
  'Career',
];

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export const DURATIONS = [30, 60];

export const DEMO_MEMBERS = [
  {
    id: 'm-aarav',
    name: 'Aarav Mehta',
    avatar: 'AM',
    major: 'Computer Science',
    year: 'Junior',
    color: '#7C5CFF',
    bio: 'Full-stack builder helping peers ship clean React & Git workflows.',
  },
  {
    id: 'm-priya',
    name: 'Priya Nair',
    avatar: 'PN',
    major: 'Interaction Design',
    year: 'Senior',
    color: '#22D3EE',
    bio: 'UI systems enthusiast with 3 active bookings ready to test cancellations.',
  },
  {
    id: 'm-rohan',
    name: 'Rohan Verma',
    avatar: 'RV',
    major: 'Music Technology',
    year: 'Sophomore',
    color: '#FBBF24',
    bio: 'Audio producer & guitarist; has a completed session ready to rate.',
  },
  {
    id: 'm-kabir',
    name: 'Kabir Kapoor',
    avatar: 'KK',
    major: 'Data Science',
    year: 'Senior',
    color: '#34D399',
    bio: 'Python & ML tutor focused on practical portfolio projects.',
  },
  {
    id: 'm-meera',
    name: 'Meera Iyer',
    avatar: 'MI',
    major: 'Linguistics',
    year: 'Junior',
    color: '#FB7185',
    bio: 'Bilingual communication coach teaching Japanese & public speaking.',
  },
  {
    id: 'm-zara',
    name: 'Zara Khan',
    avatar: 'ZK',
    major: 'Software Engineering',
    year: 'Senior',
    color: '#A78BFA',
    bio: 'Algorithms & interview prep mentor.',
  },
];

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

function roundUpToNextHour(ms) {
  return Math.ceil(ms / HOUR_MS) * HOUR_MS;
}

/**
 * Creates a fresh, deterministic-relative-to-now seed state so every module rule
 * can be demonstrated immediately without waiting.
 */
export function createSeedState(now = Date.now()) {
  const nextHour = roundUpToNextHour(now);
  const slotId = (offerNum, idx) => `slot-${offerNum}-${idx}`;

  const offers = [
    {
      id: 'off-1',
      title: 'React & Tailwind Rapid UI',
      mentorId: 'm-aarav',
      mentorName: 'Aarav Mehta',
      category: 'Coding',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      description:
        'Build responsive component systems with React hooks, Tailwind CSS utilities, and clean state architecture.',
      ratings: [5, 5, 4],
      slots: [
        { id: slotId(1, 1), startTime: nextHour + 1 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(1, 2), startTime: nextHour + 2 * DAY_MS + 4 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(1, 3), startTime: nextHour + 4 * DAY_MS + 1 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-2',
      title: 'Git & GitHub Team Workflows',
      mentorId: 'm-aarav',
      mentorName: 'Aarav Mehta',
      category: 'Coding',
      level: 'Beginner',
      duration: 30,
      creditCost: 2,
      description:
        'Master branching, interactive rebasing, resolving merge conflicts, and clean pull requests.',
      ratings: [5, 4, 5],
      slots: [
        { id: slotId(2, 0), startTime: now - 25 * 60 * 1000, bookedByBookingId: 'BK-1001' },
        { id: slotId(2, 1), startTime: now + 4 * HOUR_MS, bookedByBookingId: 'BK-1004' },
        { id: slotId(2, 2), startTime: nextHour + 1 * DAY_MS + 5 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(2, 3), startTime: nextHour + 3 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-3',
      title: 'Figma Auto-Layout & Design Tokens',
      mentorId: 'm-priya',
      mentorName: 'Priya Nair',
      category: 'Design',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      description:
        'Design scalable UI kits using Figma variables, responsive constraints, and glassmorphism patterns.',
      ratings: [5, 5, 5, 4],
      slots: [
        // Deliberately overlaps off-1 slot 1-1 for easy overlap testing
        { id: slotId(3, 1), startTime: nextHour + 1 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(3, 2), startTime: nextHour + 2 * DAY_MS + 6 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(3, 3), startTime: nextHour + 5 * DAY_MS + 3 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-4',
      title: 'Portfolio Case Study Critique',
      mentorId: 'm-priya',
      mentorName: 'Priya Nair',
      category: 'Design',
      level: 'Beginner',
      duration: 30,
      creditCost: 2,
      description:
        'Turn class projects into crisp, story-driven product design case studies that recruiters read.',
      ratings: [4, 5],
      slots: [
        { id: slotId(4, 1), startTime: nextHour + 6 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(4, 2), startTime: nextHour + 2 * DAY_MS + 1 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(4, 3), startTime: nextHour + 4 * DAY_MS + 4 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-5',
      title: 'Python Data Wrangling with Pandas',
      mentorId: 'm-kabir',
      mentorName: 'Kabir Kapoor',
      category: 'Coding',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      description:
        'Clean messy CSV datasets, run groupby aggregations, and build exploratory notebooks quickly.',
      ratings: [5, 4, 4],
      slots: [
        // Seeded ~1 hour from now for Priya to test 50% refund (cost 3 -> refund 1)
        { id: slotId(5, 0), startTime: now + 62 * 60 * 1000, bookedByBookingId: 'BK-1002' },
        { id: slotId(5, 1), startTime: nextHour + 1 * DAY_MS + 3 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(5, 2), startTime: nextHour + 3 * DAY_MS + 5 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-6',
      title: 'Applied Machine Learning Kickstart',
      mentorId: 'm-kabir',
      mentorName: 'Kabir Kapoor',
      category: 'Academics',
      level: 'Advanced',
      duration: 60,
      creditCost: 5,
      description:
        'Cross-validation, feature engineering, and avoiding data leakage in scikit-learn pipelines.',
      ratings: [5, 5, 5],
      slots: [
        { id: slotId(6, 1), startTime: nextHour + 1 * DAY_MS + 6 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(6, 2), startTime: nextHour + 4 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-7',
      title: 'Conversational Japanese Essentials',
      mentorId: 'm-meera',
      mentorName: 'Meera Iyer',
      category: 'Languages',
      level: 'Beginner',
      duration: 30,
      creditCost: 2,
      description:
        'Practice everyday greetings, pitch accent, and survival phrases for travel and exchange programs.',
      ratings: [5, 5, 4, 5],
      slots: [
        // Seeded 5.5 hours from now for Priya to test 100% refund
        { id: slotId(7, 0), startTime: now + 5.5 * HOUR_MS, bookedByBookingId: 'BK-1003' },
        { id: slotId(7, 1), startTime: nextHour + 2 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(7, 2), startTime: nextHour + 5 * DAY_MS + 1 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-8',
      title: 'Public Speaking & Pitch Delivery',
      mentorId: 'm-meera',
      mentorName: 'Meera Iyer',
      category: 'Career',
      level: 'Beginner',
      duration: 30,
      creditCost: 2,
      description:
        'Structure a memorable 3-minute hackathon pitch with vocal pacing and confident stage presence.',
      ratings: [4, 5],
      slots: [
        { id: slotId(8, 0), startTime: now - 24 * HOUR_MS, bookedByBookingId: 'BK-1005' },
        { id: slotId(8, 1), startTime: nextHour + 1 * DAY_MS + 4 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(8, 2), startTime: nextHour + 3 * DAY_MS + 3 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-9',
      title: 'Acoustic Fingerstyle Guitar Basics',
      mentorId: 'm-rohan',
      mentorName: 'Rohan Verma',
      category: 'Music',
      level: 'Beginner',
      duration: 30,
      creditCost: 1,
      description:
        'Learn alternating thumb patterns, clean chord transitions, and two warm indie progressions.',
      ratings: [5, 4, 5],
      slots: [
        { id: slotId(9, 1), startTime: nextHour + 8 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(9, 2), startTime: nextHour + 2 * DAY_MS + 3 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(9, 3), startTime: nextHour + 6 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-10',
      title: 'Lo-Fi Beat Production in Ableton',
      mentorId: 'm-rohan',
      mentorName: 'Rohan Verma',
      category: 'Music',
      level: 'Intermediate',
      duration: 60,
      creditCost: 3,
      description:
        'Chop samples, program swing drums, and mix warm vinyl textures from scratch.',
      ratings: [4, 4, 5],
      slots: [
        { id: slotId(10, 1), startTime: nextHour + 1 * DAY_MS + 7 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(10, 2), startTime: nextHour + 4 * DAY_MS + 5 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-11',
      title: 'Data Structures & Graph Algorithms',
      mentorId: 'm-zara',
      mentorName: 'Zara Khan',
      category: 'Academics',
      level: 'Advanced',
      duration: 60,
      creditCost: 5,
      description:
        'Intuitive walkthroughs of BFS, Dijkstra, union-find, and dynamic programming patterns.',
      ratings: [5, 5, 5, 5],
      slots: [
        { id: slotId(11, 1), startTime: nextHour + 1 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(11, 2), startTime: nextHour + 3 * DAY_MS + 4 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(11, 3), startTime: nextHour + 5 * DAY_MS + 2 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-12',
      title: 'Resume & Behavioral Interview Prep',
      mentorId: 'm-zara',
      mentorName: 'Zara Khan',
      category: 'Career',
      level: 'Intermediate',
      duration: 30,
      creditCost: 2,
      description:
        'Quantify project impact on your resume and practice crisp STAR stories for internship loops.',
      ratings: [5, 4, 4],
      slots: [
        { id: slotId(12, 1), startTime: nextHour + 9 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(12, 2), startTime: nextHour + 2 * DAY_MS + 5 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-13',
      title: 'Linear Algebra Visual Intuition',
      mentorId: 'm-kabir',
      mentorName: 'Kabir Kapoor',
      category: 'Academics',
      level: 'Beginner',
      duration: 30,
      creditCost: 1,
      description:
        'See eigenvalues, projections, and matrix transformations geometrically instead of memorizing formulas.',
      ratings: [4, 5, 4],
      slots: [
        { id: slotId(13, 1), startTime: nextHour + 10 * HOUR_MS, bookedByBookingId: null },
        { id: slotId(13, 2), startTime: nextHour + 3 * DAY_MS + 6 * HOUR_MS, bookedByBookingId: null },
      ],
    },
    {
      id: 'off-14',
      title: 'System Design Mock Interview',
      mentorId: 'm-zara',
      mentorName: 'Zara Khan',
      category: 'Career',
      level: 'Advanced',
      duration: 60,
      creditCost: 4,
      description:
        'Practice high-throughput caching, rate limiting, and database sharding under realistic time pressure.',
      ratings: [5, 5, 4],
      // Single future slot already booked -> demonstrates "Fully Booked" badge & disabled button
      slots: [
        { id: slotId(14, 0), startTime: nextHour + 2 * DAY_MS + 7 * HOUR_MS, bookedByBookingId: 'BK-1006' },
      ],
    },
  ];

  const bookings = [
    {
      id: 'BK-1001',
      offerId: 'off-2',
      offerTitle: 'Git & GitHub Team Workflows',
      category: 'Coding',
      mentorId: 'm-aarav',
      mentorName: 'Aarav Mehta',
      learnerId: 'm-priya',
      learnerName: 'Priya Nair',
      slotId: slotId(2, 0),
      startTime: now - 25 * 60 * 1000,
      duration: 30,
      credits: 2,
      status: 'Booked',
      rating: null,
      createdAt: now - 3 * HOUR_MS,
      completedAt: null,
      cancelledAt: null,
      refundAmount: null,
    },
    {
      id: 'BK-1002',
      offerId: 'off-5',
      offerTitle: 'Python Data Wrangling with Pandas',
      category: 'Coding',
      mentorId: 'm-kabir',
      mentorName: 'Kabir Kapoor',
      learnerId: 'm-priya',
      learnerName: 'Priya Nair',
      slotId: slotId(5, 0),
      startTime: now + 62 * 60 * 1000,
      duration: 60,
      credits: 3,
      status: 'Booked',
      rating: null,
      createdAt: now - 4 * HOUR_MS,
      completedAt: null,
      cancelledAt: null,
      refundAmount: null,
    },
    {
      id: 'BK-1003',
      offerId: 'off-7',
      offerTitle: 'Conversational Japanese Essentials',
      category: 'Languages',
      mentorId: 'm-meera',
      mentorName: 'Meera Iyer',
      learnerId: 'm-priya',
      learnerName: 'Priya Nair',
      slotId: slotId(7, 0),
      startTime: now + 5.5 * HOUR_MS,
      duration: 30,
      credits: 2,
      status: 'Booked',
      rating: null,
      createdAt: now - 2 * HOUR_MS,
      completedAt: null,
      cancelledAt: null,
      refundAmount: null,
    },
    {
      id: 'BK-1004',
      offerId: 'off-2',
      offerTitle: 'Git & GitHub Team Workflows',
      category: 'Coding',
      mentorId: 'm-aarav',
      mentorName: 'Aarav Mehta',
      learnerId: 'm-kabir',
      learnerName: 'Kabir Kapoor',
      slotId: slotId(2, 1),
      startTime: now + 4 * HOUR_MS,
      duration: 30,
      credits: 2,
      status: 'Booked',
      rating: null,
      createdAt: now - 1 * HOUR_MS,
      completedAt: null,
      cancelledAt: null,
      refundAmount: null,
    },
    {
      id: 'BK-1005',
      offerId: 'off-8',
      offerTitle: 'Public Speaking & Pitch Delivery',
      category: 'Career',
      mentorId: 'm-meera',
      mentorName: 'Meera Iyer',
      learnerId: 'm-rohan',
      learnerName: 'Rohan Verma',
      slotId: slotId(8, 0),
      startTime: now - 24 * HOUR_MS,
      duration: 30,
      credits: 2,
      status: 'Completed',
      rating: null,
      createdAt: now - 30 * HOUR_MS,
      completedAt: now - 23 * HOUR_MS,
      cancelledAt: null,
      refundAmount: null,
    },
    {
      id: 'BK-1006',
      offerId: 'off-14',
      offerTitle: 'System Design Mock Interview',
      category: 'Career',
      mentorId: 'm-zara',
      mentorName: 'Zara Khan',
      learnerId: 'm-kabir',
      learnerName: 'Kabir Kapoor',
      slotId: slotId(14, 0),
      startTime: nextHour + 2 * DAY_MS + 7 * HOUR_MS,
      duration: 60,
      credits: 4,
      status: 'Booked',
      rating: null,
      createdAt: now - 5 * HOUR_MS,
      completedAt: null,
      cancelledAt: null,
      refundAmount: null,
    },
  ];

  const ledger = [
    {
      id: 'LED-1001',
      memberId: 'm-priya',
      type: 'booking',
      amount: -2,
      bookingId: 'BK-1001',
      offerTitle: 'Git & GitHub Team Workflows',
      counterpartyName: 'Aarav Mehta',
      timestamp: now - 3 * HOUR_MS,
      note: 'Booked session with Aarav Mehta',
    },
    {
      id: 'LED-1002',
      memberId: 'm-priya',
      type: 'booking',
      amount: -3,
      bookingId: 'BK-1002',
      offerTitle: 'Python Data Wrangling with Pandas',
      counterpartyName: 'Kabir Kapoor',
      timestamp: now - 4 * HOUR_MS,
      note: 'Booked session with Kabir Kapoor',
    },
    {
      id: 'LED-1003',
      memberId: 'm-priya',
      type: 'booking',
      amount: -2,
      bookingId: 'BK-1003',
      offerTitle: 'Conversational Japanese Essentials',
      counterpartyName: 'Meera Iyer',
      timestamp: now - 2 * HOUR_MS,
      note: 'Booked session with Meera Iyer',
    },
    {
      id: 'LED-1004',
      memberId: 'm-kabir',
      type: 'booking',
      amount: -2,
      bookingId: 'BK-1004',
      offerTitle: 'Git & GitHub Team Workflows',
      counterpartyName: 'Aarav Mehta',
      timestamp: now - 1 * HOUR_MS,
      note: 'Booked session with Aarav Mehta',
    },
    {
      id: 'LED-1005',
      memberId: 'm-rohan',
      type: 'booking',
      amount: -2,
      bookingId: 'BK-1005',
      offerTitle: 'Public Speaking & Pitch Delivery',
      counterpartyName: 'Meera Iyer',
      timestamp: now - 30 * HOUR_MS,
      note: 'Booked session with Meera Iyer',
    },
    {
      id: 'LED-1006',
      memberId: 'm-meera',
      type: 'earning',
      amount: 2,
      bookingId: 'BK-1005',
      offerTitle: 'Public Speaking & Pitch Delivery',
      counterpartyName: 'Rohan Verma',
      timestamp: now - 23 * HOUR_MS,
      note: 'Earned credits for completing session with Rohan Verma',
    },
    {
      id: 'LED-1007',
      memberId: 'm-kabir',
      type: 'booking',
      amount: -4,
      bookingId: 'BK-1006',
      offerTitle: 'System Design Mock Interview',
      counterpartyName: 'Zara Khan',
      timestamp: now - 5 * HOUR_MS,
      note: 'Booked session with Zara Khan',
    },
  ];

  return {
    version: 1,
    activeMemberId: DEMO_MEMBERS[0].id,
    members: DEMO_MEMBERS,
    offers,
    bookings,
    ledger,
    nextBookingSeq: 1007,
    nextLedgerSeq: 1008,
    nextOfferSeq: 15,
    nextSlotSeq: 200,
  };
}

/**
 * Safely parses and validates persisted JSON state; returns seed state if empty or corrupted.
 */
export function loadOrSeedState(rawJson, now = Date.now()) {
  if (!rawJson || typeof rawJson !== 'string') {
    return createSeedState(now);
  }
  try {
    const parsed = JSON.parse(rawJson);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.members) ||
      parsed.members.length < 5 ||
      !Array.isArray(parsed.offers) ||
      !Array.isArray(parsed.bookings) ||
      !Array.isArray(parsed.ledger)
    ) {
      return createSeedState(now);
    }

    const memberIds = new Set(parsed.members.map((m) => m && m.id).filter(Boolean));
    const activeMemberId = memberIds.has(parsed.activeMemberId)
      ? parsed.activeMemberId
      : parsed.members[0].id;

    // Basic integrity sanity check on offers/slots/bookings/ledger
    const validOffers = parsed.offers.every(
      (o) =>
        o &&
        typeof o.id === 'string' &&
        typeof o.title === 'string' &&
        typeof o.creditCost === 'number' &&
        Array.isArray(o.slots) &&
        Array.isArray(o.ratings)
    );
    const validBookings = parsed.bookings.every(
      (b) =>
        b &&
        typeof b.id === 'string' &&
        typeof b.offerId === 'string' &&
        typeof b.learnerId === 'string' &&
        typeof b.mentorId === 'string' &&
        typeof b.startTime === 'number'
    );
    const validLedger = parsed.ledger.every(
      (l) =>
        l &&
        typeof l.id === 'string' &&
        typeof l.memberId === 'string' &&
        typeof l.amount === 'number' &&
        Number.isFinite(l.amount)
    );

    if (!validOffers || !validBookings || !validLedger) {
      return createSeedState(now);
    }

    return {
      ...parsed,
      activeMemberId,
      nextBookingSeq: Number.isFinite(parsed.nextBookingSeq) ? parsed.nextBookingSeq : 2000,
      nextLedgerSeq: Number.isFinite(parsed.nextLedgerSeq) ? parsed.nextLedgerSeq : 2000,
      nextOfferSeq: Number.isFinite(parsed.nextOfferSeq) ? parsed.nextOfferSeq : 100,
      nextSlotSeq: Number.isFinite(parsed.nextSlotSeq) ? parsed.nextSlotSeq : 500,
    };
  } catch {
    return createSeedState(now);
  }
}

export function saveStateToStorage(state, storage = typeof window !== 'undefined' ? window.localStorage : null) {
  if (!storage) return { ok: false, error: 'Storage unavailable.' };
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch {
    return { ok: false, error: 'Failed to persist state to localStorage.' };
  }
}

export function getMemberById(state, memberId) {
  return state.members.find((m) => m.id === memberId) || null;
}

/**
 * Returns ledger entries for a member sorted newest-first.
 */
export function getMemberLedger(state, memberId) {
  return state.ledger
    .filter((entry) => entry.memberId === memberId)
    .slice()
    .sort((a, b) => b.timestamp - a.timestamp || b.id.localeCompare(a.id));
}

/**
 * Invariant: balance = 10 starting credits + sum of all ledger entries for the member.
 */
export function getMemberBalance(state, memberId) {
  const ledgerSum = state.ledger
    .filter((entry) => entry.memberId === memberId)
    .reduce((sum, entry) => sum + entry.amount, 0);
  return STARTING_CREDITS + ledgerSum;
}

export function verifyMemberInvariant(state, memberId) {
  const entries = state.ledger.filter((entry) => entry.memberId === memberId);
  const ledgerSum = entries.reduce((sum, entry) => sum + entry.amount, 0);
  const balance = STARTING_CREDITS + ledgerSum;
  return {
    ok: balance === getMemberBalance(state, memberId),
    startingCredits: STARTING_CREDITS,
    ledgerSum,
    balance,
    entryCount: entries.length,
  };
}

export function verifyAllMemberBalances(state) {
  const details = state.members.map((member) => ({
    memberId: member.id,
    name: member.name,
    ...verifyMemberInvariant(state, member.id),
  }));
  return {
    ok: details.every((d) => d.ok),
    details,
  };
}

export function getOfferAverageRating(offer) {
  const ratings = Array.isArray(offer.ratings) ? offer.ratings : [];
  if (ratings.length === 0) {
    return { average: 0, count: 0 };
  }
  const sum = ratings.reduce((acc, r) => acc + r, 0);
  return {
    average: Math.round((sum / ratings.length) * 10) / 10,
    count: ratings.length,
  };
}

export function getOpenSlots(offer, now = Date.now()) {
  return (offer.slots || [])
    .filter((slot) => !slot.bookedByBookingId && slot.startTime > now)
    .slice()
    .sort((a, b) => a.startTime - b.startTime);
}

export function isOfferFullyBooked(offer, now = Date.now()) {
  return getOpenSlots(offer, now).length === 0;
}

export function queryOffers(
  state,
  { search = '', category = 'All', level = 'All', sortBy = 'rating-desc' } = {},
  now = Date.now()
) {
  const term = search.trim().toLowerCase();

  const filtered = state.offers.filter((offer) => {
    if (category !== 'All' && offer.category !== category) return false;
    if (level !== 'All' && offer.level !== level) return false;
    if (term) {
      const inTitle = offer.title.toLowerCase().includes(term);
      const inMentor = offer.mentorName.toLowerCase().includes(term);
      if (!inTitle && !inMentor) return false;
    }
    return true;
  });

  return filtered.slice().sort((a, b) => {
    if (sortBy === 'cost-asc') {
      return a.creditCost - b.creditCost || getOfferAverageRating(b).average - getOfferAverageRating(a).average;
    }
    if (sortBy === 'cost-desc') {
      return b.creditCost - a.creditCost || getOfferAverageRating(b).average - getOfferAverageRating(a).average;
    }
    if (sortBy === 'slots-desc') {
      return getOpenSlots(b, now).length - getOpenSlots(a, now).length;
    }
    // Default: 'rating-desc'
    const ratingDiff = getOfferAverageRating(b).average - getOfferAverageRating(a).average;
    if (ratingDiff !== 0) return ratingDiff;
    return getOpenSlots(b, now).length - getOpenSlots(a, now).length;
  });
}

export function getLearnerSessions(state, learnerId) {
  return state.bookings
    .filter((b) => b.learnerId === learnerId)
    .slice()
    .sort((a, b) => b.startTime - a.startTime);
}

export function getMentorBookings(state, mentorId) {
  return state.bookings
    .filter((b) => b.mentorId === mentorId)
    .slice()
    .sort((a, b) => a.startTime - b.startTime);
}

export function getMentorOffers(state, mentorId) {
  return state.offers.filter((o) => o.mentorId === mentorId);
}

export function getRecommendedOffers(state, memberId, now = Date.now(), limit = 3) {
  const pastCategories = new Set(
    state.bookings.filter((b) => b.learnerId === memberId).map((b) => b.category)
  );
  const candidates = state.offers.filter(
    (o) => o.mentorId !== memberId && !isOfferFullyBooked(o, now)
  );
  return candidates
    .slice()
    .sort((a, b) => {
      const aMatch = pastCategories.has(a.category) ? 1 : 0;
      const bMatch = pastCategories.has(b.category) ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return getOfferAverageRating(b).average - getOfferAverageRating(a).average;
    })
    .slice(0, limit);
}

/**
 * Books a time slot on an offer for a learner.
 * Enforces all 5 blocking rules and writes an immediate debit ledger entry.
 */
export function bookSession(state, { learnerId, offerId, slotId }, now = Date.now()) {
  const learner = getMemberById(state, learnerId);
  if (!learner) {
    return { ok: false, error: 'Selected member was not found.' };
  }

  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) {
    return { ok: false, error: 'Skill offer was not found.' };
  }

  // Rule 5: cannot book own offer
  if (offer.mentorId === learnerId) {
    return { ok: false, error: 'You cannot book your own skill offer.' };
  }

  const slot = offer.slots.find((s) => s.id === slotId);
  if (!slot) {
    return { ok: false, error: 'Selected time slot was not found.' };
  }

  // Rule 2: slot already taken or in the past
  if (slot.bookedByBookingId) {
    return { ok: false, error: 'This time slot is already booked by another learner.' };
  }
  if (slot.startTime <= now) {
    return { ok: false, error: 'Cannot book a time slot in the past.' };
  }

  const learnerActiveBookings = state.bookings.filter(
    (b) => b.learnerId === learnerId && b.status === 'Booked'
  );

  // Rule 3: max 3 active (Booked) bookings
  if (learnerActiveBookings.length >= MAX_ACTIVE_BOOKINGS) {
    return {
      ok: false,
      error: `Booking limit reached: you already have ${MAX_ACTIVE_BOOKINGS} active booked sessions.`,
    };
  }

  // Rule 4: overlapping time with another active session
  const newStart = slot.startTime;
  const newEnd = newStart + offer.duration * 60 * 1000;
  const conflict = learnerActiveBookings.find((existing) => {
    const existingStart = existing.startTime;
    const existingEnd = existingStart + existing.duration * 60 * 1000;
    return existingStart < newEnd && newStart < existingEnd;
  });
  if (conflict) {
    return {
      ok: false,
      error: `Time conflict: overlaps with your booked session "${conflict.offerTitle}".`,
    };
  }

  // Rule 1: not enough credits
  const currentBalance = getMemberBalance(state, learnerId);
  if (currentBalance < offer.creditCost) {
    return {
      ok: false,
      error: `Not enough credits: you have ${currentBalance} credit${
        currentBalance === 1 ? '' : 's'
      }, but "${offer.title}" costs ${offer.creditCost}.`,
    };
  }

  const bookingId = `BK-${state.nextBookingSeq}`;
  const ledgerId = `LED-${state.nextLedgerSeq}`;

  const booking = {
    id: bookingId,
    offerId: offer.id,
    offerTitle: offer.title,
    category: offer.category,
    mentorId: offer.mentorId,
    mentorName: offer.mentorName,
    learnerId: learner.id,
    learnerName: learner.name,
    slotId: slot.id,
    startTime: slot.startTime,
    duration: offer.duration,
    credits: offer.creditCost,
    status: 'Booked',
    rating: null,
    createdAt: now,
    completedAt: null,
    cancelledAt: null,
    refundAmount: null,
  };

  const ledgerEntry = {
    id: ledgerId,
    memberId: learner.id,
    type: 'booking',
    amount: -offer.creditCost,
    bookingId,
    offerTitle: offer.title,
    counterpartyName: offer.mentorName,
    timestamp: now,
    note: `Booked session with ${offer.mentorName}`,
  };

  const nextOffers = state.offers.map((o) =>
    o.id !== offer.id
      ? o
      : {
          ...o,
          slots: o.slots.map((s) =>
            s.id !== slot.id ? s : { ...s, bookedByBookingId: bookingId }
          ),
        }
  );

  const nextState = {
    ...state,
    offers: nextOffers,
    bookings: [booking, ...state.bookings],
    ledger: [ledgerEntry, ...state.ledger],
    nextBookingSeq: state.nextBookingSeq + 1,
    nextLedgerSeq: state.nextLedgerSeq + 1,
  };

  return {
    ok: true,
    state: nextState,
    booking,
    ledgerEntry,
    newBalance: getMemberBalance(nextState, learnerId),
  };
}

/**
 * Cancels a Booked session for the learner.
 * >= 2 hours before start: full refund.
 * < 2 hours before start: 50% refund rounded down (Math.floor).
 * Frees the slot and writes a refund ledger entry.
 */
export function cancelBooking(state, { memberId, bookingId }, now = Date.now()) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Booking was not found.' };
  }
  if (booking.learnerId !== memberId) {
    return { ok: false, error: 'Only the learner who booked this session can cancel it.' };
  }
  if (booking.status === 'Completed') {
    return { ok: false, error: 'Completed sessions cannot be cancelled.' };
  }
  if (booking.status === 'Cancelled') {
    return { ok: false, error: 'This session is already cancelled.' };
  }
  if (booking.status !== 'Booked') {
    return { ok: false, error: 'Only active booked sessions can be cancelled.' };
  }
  if (now >= booking.startTime) {
    return { ok: false, error: 'Cannot cancel a session that has already started.' };
  }

  const msUntilStart = booking.startTime - now;
  const isFullRefund = msUntilStart >= TWO_HOURS_MS;
  const refundAmount = isFullRefund
    ? booking.credits
    : Math.floor(booking.credits * 0.5);

  const ledgerId = `LED-${state.nextLedgerSeq}`;
  const ledgerEntry = {
    id: ledgerId,
    memberId,
    type: 'refund',
    amount: refundAmount,
    bookingId: booking.id,
    offerTitle: booking.offerTitle,
    counterpartyName: booking.mentorName,
    timestamp: now,
    note: isFullRefund
      ? `Full refund (2h+ notice) for ${booking.id}`
      : `50% late-cancel refund (<2h notice) for ${booking.id}`,
  };

  const updatedBooking = {
    ...booking,
    status: 'Cancelled',
    cancelledAt: now,
    refundAmount,
  };

  const nextBookings = state.bookings.map((b) =>
    b.id === bookingId ? updatedBooking : b
  );

  const nextOffers = state.offers.map((o) =>
    o.id !== booking.offerId
      ? o
      : {
          ...o,
          slots: o.slots.map((s) =>
            s.id === booking.slotId && s.bookedByBookingId === bookingId
              ? { ...s, bookedByBookingId: null }
              : s
          ),
        }
  );

  const nextState = {
    ...state,
    offers: nextOffers,
    bookings: nextBookings,
    ledger: [ledgerEntry, ...state.ledger],
    nextLedgerSeq: state.nextLedgerSeq + 1,
  };

  return {
    ok: true,
    state: nextState,
    booking: updatedBooking,
    refundAmount,
    isFullRefund,
    ledgerEntry,
    newBalance: getMemberBalance(nextState, memberId),
  };
}

/**
 * Mentor marks a Booked session as Completed ONLY after its start time.
 * Adds credits to the mentor's wallet via an "earning" ledger entry.
 */
export function completeBooking(state, { mentorId, bookingId }, now = Date.now()) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Booking was not found.' };
  }
  if (booking.mentorId !== mentorId) {
    return { ok: false, error: 'Only the assigned mentor can complete this session.' };
  }
  if (booking.status === 'Cancelled') {
    return { ok: false, error: 'Cancelled sessions can never be marked as completed.' };
  }
  if (booking.status === 'Completed') {
    return { ok: false, error: 'This session has already been marked as completed.' };
  }
  if (booking.status !== 'Booked') {
    return { ok: false, error: 'Only booked sessions can be marked as completed.' };
  }
  if (now < booking.startTime) {
    return {
      ok: false,
      error: 'Cannot complete a session before its scheduled start time.',
    };
  }

  const updatedBooking = {
    ...booking,
    status: 'Completed',
    completedAt: now,
  };

  const ledgerId = `LED-${state.nextLedgerSeq}`;
  const ledgerEntry = {
    id: ledgerId,
    memberId: mentorId,
    type: 'earning',
    amount: booking.credits,
    bookingId: booking.id,
    offerTitle: booking.offerTitle,
    counterpartyName: booking.learnerName,
    timestamp: now,
    note: `Earned credits for completing session with ${booking.learnerName}`,
  };

  const nextState = {
    ...state,
    bookings: state.bookings.map((b) => (b.id === bookingId ? updatedBooking : b)),
    ledger: [ledgerEntry, ...state.ledger],
    nextLedgerSeq: state.nextLedgerSeq + 1,
  };

  return {
    ok: true,
    state: nextState,
    booking: updatedBooking,
    earnedCredits: booking.credits,
    ledgerEntry,
    newBalance: getMemberBalance(nextState, mentorId),
  };
}

/**
 * Learner rates a Completed session from 1 to 5, strictly ONCE.
 * Updates the offer's average rating.
 */
export function rateBooking(state, { learnerId, bookingId, score }, now = Date.now()) {
  const booking = state.bookings.find((b) => b.id === bookingId);
  if (!booking) {
    return { ok: false, error: 'Session booking was not found.' };
  }
  if (booking.learnerId !== learnerId) {
    return { ok: false, error: 'Only the learner of this session can rate it.' };
  }
  if (booking.status !== 'Completed') {
    return { ok: false, error: 'You can only rate a session after it is Completed.' };
  }
  if (booking.rating !== null && booking.rating !== undefined) {
    return {
      ok: false,
      error: 'You have already rated this session. A second rating is not allowed.',
    };
  }

  const numericScore = Number(score);
  if (!Number.isInteger(numericScore) || numericScore < 1 || numericScore > 5) {
    return { ok: false, error: 'Rating must be an integer between 1 and 5.' };
  }

  const updatedBooking = {
    ...booking,
    rating: numericScore,
    ratedAt: now,
  };

  let updatedOffer = null;
  const nextOffers = state.offers.map((offer) => {
    if (offer.id !== booking.offerId) return offer;
    updatedOffer = {
      ...offer,
      ratings: [...(offer.ratings || []), numericScore],
    };
    return updatedOffer;
  });

  const nextState = {
    ...state,
    offers: nextOffers,
    bookings: state.bookings.map((b) => (b.id === bookingId ? updatedBooking : b)),
  };

  return {
    ok: true,
    state: nextState,
    booking: updatedBooking,
    averageRating: updatedOffer ? getOfferAverageRating(updatedOffer) : null,
  };
}

/**
 * Mentor creates a new skill offer with validation and field-level errors.
 */
export function createOffer(
  state,
  { mentorId, title, category, level, duration, creditCost, description = '', slotTimes = [] },
  now = Date.now()
) {
  const mentor = getMemberById(state, mentorId);
  if (!mentor) {
    return { ok: false, error: 'Mentor member was not found.', fieldErrors: {} };
  }

  const fieldErrors = {};
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (!trimmedTitle) {
    fieldErrors.title = 'Offer title is required.';
  } else if (trimmedTitle.length < 3) {
    fieldErrors.title = 'Title must be at least 3 characters.';
  } else if (trimmedTitle.length > 80) {
    fieldErrors.title = 'Title must be 80 characters or fewer.';
  }

  if (!CATEGORIES.includes(category)) {
    fieldErrors.category = 'Please choose a valid skill category.';
  }

  if (!LEVELS.includes(level)) {
    fieldErrors.level = 'Please select Beginner, Intermediate, or Advanced.';
  }

  const parsedDuration = Number(duration);
  if (!DURATIONS.includes(parsedDuration)) {
    fieldErrors.duration = 'Duration must be 30 or 60 minutes.';
  }

  const parsedCost = Number(creditCost);
  if (!Number.isInteger(parsedCost) || parsedCost < 1 || parsedCost > 5) {
    fieldErrors.creditCost = 'Credit cost must be a whole number from 1 to 5.';
  }

  const rawSlots = Array.isArray(slotTimes) ? slotTimes : [];
  if (rawSlots.length === 0) {
    fieldErrors.slots = 'Add at least one future time slot.';
  } else {
    const parsedTimes = rawSlots.map((t) =>
      typeof t === 'number' ? t : new Date(t).getTime()
    );
    if (parsedTimes.some((ms) => !Number.isFinite(ms))) {
      fieldErrors.slots = 'One or more time slots have an invalid date/time.';
    } else if (parsedTimes.some((ms) => ms <= now)) {
      fieldErrors.slots = 'All time slots must be strictly in the future.';
    } else if (new Set(parsedTimes).size !== parsedTimes.length) {
      fieldErrors.slots = 'Duplicate time slots are not allowed.';
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    const firstError = Object.values(fieldErrors)[0];
    return { ok: false, error: firstError, fieldErrors };
  }

  const sortedSlotTimes = rawSlots
    .map((t) => (typeof t === 'number' ? t : new Date(t).getTime()))
    .sort((a, b) => a - b);

  const offerId = `off-${state.nextOfferSeq}`;
  let slotSeq = state.nextSlotSeq;
  const slots = sortedSlotTimes.map((startTime) => {
    const slot = {
      id: `slot-${offerId}-${slotSeq}`,
      startTime,
      bookedByBookingId: null,
    };
    slotSeq += 1;
    return slot;
  });

  const offer = {
    id: offerId,
    title: trimmedTitle,
    mentorId: mentor.id,
    mentorName: mentor.name,
    category,
    level,
    duration: parsedDuration,
    creditCost: parsedCost,
    description:
      typeof description === 'string' && description.trim()
        ? description.trim()
        : `Peer-led ${parsedDuration}-minute ${level.toLowerCase()} session on ${trimmedTitle}.`,
    ratings: [],
    slots,
  };

  const nextState = {
    ...state,
    offers: [offer, ...state.offers],
    nextOfferSeq: state.nextOfferSeq + 1,
    nextSlotSeq: slotSeq,
  };

  return { ok: true, state: nextState, offer };
}

export function switchActiveMember(state, memberId) {
  const member = getMemberById(state, memberId);
  if (!member) {
    return { ok: false, error: 'Member does not exist.' };
  }
  return {
    ok: true,
    state: { ...state, activeMemberId: memberId },
    member,
  };
}

/**
 * Generates a CSV string of a member's ledger transactions.
 */
export function exportLedgerCsv(state, memberId) {
  const entries = getMemberLedger(state, memberId);
  const header = ['Entry ID', 'Date', 'Type', 'Amount', 'Booking ID', 'Skill', 'Counterparty', 'Note'];
  const escape = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const rows = entries.map((e) => [
    e.id,
    new Date(e.timestamp).toISOString(),
    e.type,
    e.amount > 0 ? `+${e.amount}` : String(e.amount),
    e.bookingId,
    e.offerTitle,
    e.counterpartyName,
    e.note,
  ]);
  return [header, ...rows].map((row) => row.map(escape).join(',')).join('\n');
}

/**
 * Computes mentor leaderboard based on completed sessions & credits earned.
 */
export function getMentorLeaderboard(state) {
  return state.members
    .map((member) => {
      const mentorOffers = state.offers.filter((o) => o.mentorId === member.id);
      const allRatings = mentorOffers.flatMap((o) => o.ratings || []);
      const avgRating = allRatings.length
        ? Math.round((allRatings.reduce((s, r) => s + r, 0) / allRatings.length) * 10) / 10
        : 0;
      const completedCount = state.bookings.filter(
        (b) => b.mentorId === member.id && b.status === 'Completed'
      ).length;
      const earnedCredits = state.ledger
        .filter((l) => l.memberId === member.id && l.type === 'earning')
        .reduce((s, l) => s + l.amount, 0);
      return {
        member,
        offerCount: mentorOffers.length,
        avgRating,
        reviewCount: allRatings.length,
        completedCount,
        earnedCredits,
      };
    })
    .sort((a, b) => b.earnedCredits - a.earnedCredits || b.avgRating - a.avgRating);
}
