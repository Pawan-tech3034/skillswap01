import React, { useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Calendar,
  Trophy,
  Star,
  AlertCircle,
  BookOpen,
} from 'lucide-react';
import {
  CATEGORIES,
  DURATIONS,
  LEVELS,
  getMentorBookings,
  getMentorLeaderboard,
  getMentorOffers,
  getOpenSlots,
} from '../lib/engine.js';
import {
  CATEGORY_STYLES,
  formatDateTime,
  formatRelativeTime,
  toLocalDateTimeInputValue,
} from '../lib/format.js';
import CreditChip from './ui/CreditChip.jsx';

export default function MentorDeskView({ state, onCreateOffer, onCompleteBooking }) {
  const member =
    state.members.find((m) => m.id === state.activeMemberId) || state.members[0];

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [duration, setDuration] = useState(60);
  const [creditCost, setCreditCost] = useState(2);
  const [description, setDescription] = useState('');
  const [slotInput, setSlotInput] = useState(() =>
    toLocalDateTimeInputValue(Date.now() + 24 * 60 * 60 * 1000)
  );
  const [slotTimes, setSlotTimes] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});

  const now = Date.now();
  const mentorBookings = useMemo(
    () => getMentorBookings(state, member.id),
    [state, member.id]
  );
  const mentorOffers = useMemo(
    () => getMentorOffers(state, member.id),
    [state, member.id]
  );
  const leaderboard = useMemo(() => getMentorLeaderboard(state), [state]);

  const handleAddSlot = () => {
    if (!slotInput) {
      setFieldErrors((prev) => ({ ...prev, slots: 'Pick a date and time before adding.' }));
      return;
    }
    const ms = new Date(slotInput).getTime();
    if (!Number.isFinite(ms)) {
      setFieldErrors((prev) => ({ ...prev, slots: 'Invalid date/time selected.' }));
      return;
    }
    if (ms <= Date.now()) {
      setFieldErrors((prev) => ({ ...prev, slots: 'Time slot must be in the future.' }));
      return;
    }
    if (slotTimes.includes(ms)) {
      setFieldErrors((prev) => ({ ...prev, slots: 'That exact time slot is already added.' }));
      return;
    }
    setSlotTimes((prev) => [...prev, ms].sort((a, b) => a - b));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.slots;
      return next;
    });
  };

  const handleAddQuickSlot = (hoursAhead) => {
    const ms = Math.ceil((Date.now() + hoursAhead * 3600 * 1000) / 1800_000) * 1800_000;
    if (!slotTimes.includes(ms)) {
      setSlotTimes((prev) => [...prev, ms].sort((a, b) => a - b));
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next.slots;
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onCreateOffer({
      title,
      category,
      level,
      duration,
      creditCost,
      description,
      slotTimes,
    });
    if (!res.ok) {
      setFieldErrors(res.fieldErrors || {});
      return;
    }
    setTitle('');
    setDescription('');
    setSlotTimes([]);
    setFieldErrors({});
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Create Offer Form */}
        <section className="xl:col-span-5 glass-panel rounded-2xl p-5 sm:p-6">
          <div className="mb-4">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Create Skill Offer
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Publishing as <strong>{member.name}</strong>. Credits arrive when you complete a
              session.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="offer-title"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Skill Title *
              </label>
              <input
                id="offer-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (fieldErrors.title) setFieldErrors((p) => ({ ...p, title: undefined }));
                }}
                placeholder="e.g., TypeScript Generics Workshop"
                data-testid="offer-title-input"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white/90 dark:bg-[#0B1020]/70 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]/50 ${
                  fieldErrors.title
                    ? 'border-[#FB7185]'
                    : 'border-slate-200 dark:border-white/10'
                }`}
              />
              {fieldErrors.title && (
                <p
                  data-testid="error-title"
                  className="mt-1 text-xs font-medium text-[#FB7185] flex items-center gap-1"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  {fieldErrors.title}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="offer-category"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  Category
                </label>
                <select
                  id="offer-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-900 dark:text-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="offer-level"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  Level
                </label>
                <select
                  id="offer-level"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-900 dark:text-white"
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="offer-duration"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  Duration
                </label>
                <select
                  id="offer-duration"
                  value={duration}
                  onChange={(e) => setDuration(Number(e.target.value))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-900 dark:text-white"
                >
                  {DURATIONS.map((d) => (
                    <option key={d} value={d}>
                      {d} minutes
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="offer-cost"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                >
                  Credit Cost (1–5)
                </label>
                <input
                  id="offer-cost"
                  type="number"
                  min={1}
                  max={5}
                  value={creditCost}
                  onChange={(e) => {
                    setCreditCost(e.target.value === '' ? '' : Number(e.target.value));
                    if (fieldErrors.creditCost) {
                      setFieldErrors((p) => ({ ...p, creditCost: undefined }));
                    }
                  }}
                  data-testid="offer-cost-input"
                  className={`w-full px-3 py-2.5 rounded-xl border text-sm bg-white/90 dark:bg-[#0B1020]/70 text-slate-900 dark:text-white ${
                    fieldErrors.creditCost
                      ? 'border-[#FB7185]'
                      : 'border-slate-200 dark:border-white/10'
                  }`}
                />
                {fieldErrors.creditCost && (
                  <p className="mt-1 text-xs font-medium text-[#FB7185]">
                    {fieldErrors.creditCost}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="offer-desc"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Description (optional)
              </label>
              <textarea
                id="offer-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will learners build or practice during this session?"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]/50"
              />
            </div>

            {/* Future Time Slots Builder */}
            <div className="space-y-2">
              <label
                htmlFor="slot-datetime"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Future Time Slots *
              </label>
              <div className="flex gap-2">
                <input
                  id="slot-datetime"
                  type="datetime-local"
                  value={slotInput}
                  onChange={(e) => setSlotInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-xs sm:text-sm text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAddSlot}
                  data-testid="add-slot-btn"
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#22D3EE]/15 border border-[#22D3EE]/40 text-cyan-700 dark:text-[#22D3EE] hover:bg-[#22D3EE]/25 inline-flex items-center gap-1 transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-500 dark:text-slate-400">Quick add:</span>
                {[
                  { label: '+24h', hrs: 24 },
                  { label: '+48h', hrs: 48 },
                  { label: '+72h', hrs: 72 },
                ].map((q) => (
                  <button
                    key={q.hrs}
                    type="button"
                    onClick={() => handleAddQuickSlot(q.hrs)}
                    className="px-2 py-0.5 rounded-lg border border-slate-200 dark:border-white/10 hover:border-[#7C5CFF]/50 text-slate-600 dark:text-slate-300 transition"
                  >
                    {q.label}
                  </button>
                ))}
              </div>

              {slotTimes.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {slotTimes.map((ms) => (
                    <span
                      key={ms}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#7C5CFF]/15 border border-[#7C5CFF]/35 text-xs text-slate-800 dark:text-slate-100"
                    >
                      <span>{formatDateTime(ms)}</span>
                      <button
                        type="button"
                        onClick={() => setSlotTimes((p) => p.filter((t) => t !== ms))}
                        aria-label="Remove time slot"
                        className="text-slate-400 hover:text-[#FB7185]"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {fieldErrors.slots && (
                <p
                  data-testid="error-slots"
                  className="text-xs font-medium text-[#FB7185] flex items-center gap-1"
                >
                  <AlertCircle className="w-3.5 h-3.5" />
                  {fieldErrors.slots}
                </p>
              )}
            </div>

            <button
              type="submit"
              data-testid="publish-offer-btn"
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#6344F5] hover:brightness-110 shadow-glow-violet transition"
            >
              Publish Skill Offer
            </button>
          </form>
        </section>

        {/* Mentor Bookings & Published Offers */}
        <div className="xl:col-span-7 space-y-6">
          {/* Bookings on Mentor's Offers */}
          <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  Bookings on Your Offers
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Sorted by start time. Mark Completed after start time to earn credits.
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
                {mentorBookings.length} total
              </span>
            </div>

            {mentorBookings.length === 0 ? (
              <div className="py-8 text-center space-y-2" data-testid="mentor-bookings-empty">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  No bookings on your offers yet
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  When peers book one of your slots, their session appears here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {mentorBookings.map((booking) => {
                  const hasStarted = now >= booking.startTime;
                  return (
                    <div
                      key={booking.id}
                      data-testid={`mentor-booking-${booking.id}`}
                      className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                            {booking.id}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              booking.status === 'Completed'
                                ? 'bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399]'
                                : booking.status === 'Cancelled'
                                ? 'bg-[#FB7185]/15 text-[#FB7185]'
                                : 'bg-[#7C5CFF]/15 text-[#7C5CFF] dark:text-[#C4B5FD]'
                            }`}
                          >
                            {booking.status}
                          </span>
                          <CreditChip amount={booking.credits} size="sm" />
                        </div>
                        <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                          {booking.offerTitle}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                          <span>
                            Learner:{' '}
                            <strong className="text-slate-700 dark:text-slate-200">
                              {booking.learnerName}
                            </strong>
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                            {formatDateTime(booking.startTime)} ({formatRelativeTime(booking.startTime, now)})
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-1 shrink-0">
                        {booking.status === 'Booked' && (
                          <>
                            <button
                              type="button"
                              onClick={() => onCompleteBooking(booking.id)}
                              data-testid={`complete-booking-${booking.id}`}
                              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                                hasStarted
                                  ? 'bg-[#34D399] text-[#0B1020] hover:brightness-110 shadow-sm'
                                  : 'border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:border-[#FB7185]/50'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mark Completed</span>
                            </button>
                            <span className="text-[11px] text-slate-500 dark:text-slate-400">
                              {hasStarted ? 'Ready to complete' : 'Available after start time'}
                            </span>
                          </>
                        )}
                        {booking.status === 'Completed' && (
                          <span className="text-xs font-semibold text-[#34D399]">
                            +{booking.credits} cr earned
                          </span>
                        )}
                        {booking.status === 'Cancelled' && (
                          <span className="text-xs font-medium text-[#FB7185]">
                            Cancelled by learner
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Published Offers by Current Mentor */}
          <section className="glass-panel rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
              Your Published Offers ({mentorOffers.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {mentorOffers.map((offer) => {
                const openCount = getOpenSlots(offer, now).length;
                const catStyle = CATEGORY_STYLES[offer.category] || CATEGORY_STYLES.Coding;
                return (
                  <div
                    key={offer.id}
                    className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${catStyle.badge}`}
                      >
                        {offer.category}
                      </span>
                      <CreditChip amount={offer.creditCost} size="sm" />
                    </div>
                    <p className="font-heading font-semibold text-sm text-slate-900 dark:text-white">
                      {offer.title}
                    </p>
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {offer.duration}m &bull; {offer.level}
                      </span>
                      <span>{openCount} open slots</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Mentor Leaderboard (Optional Bonus) */}
      <section className="glass-panel rounded-2xl p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-[#FBBF24]" />
          <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
            Campus Mentor Leaderboard
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {leaderboard.map((row, idx) => (
            <div
              key={row.member.id}
              className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-bold w-5 text-slate-400">#{idx + 1}</span>
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: row.member.color }}
                >
                  {row.member.avatar}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {row.member.name}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {row.completedCount} completed &bull; {row.offerCount} offers
                  </p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-[#34D399]">+{row.earnedCredits} cr</p>
                <p className="inline-flex items-center gap-1 text-[11px] text-[#FBBF24]">
                  <Star className="w-3 h-3 fill-[#FBBF24]" />
                  {row.avgRating > 0 ? row.avgRating.toFixed(1) : 'New'}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
