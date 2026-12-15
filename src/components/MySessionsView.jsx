import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Clock,
  Star,
  XCircle,
  CheckCircle2,
  CalendarClock,
  Sparkles,
} from 'lucide-react';
import { TWO_HOURS_MS, getLearnerSessions } from '../lib/engine.js';
import {
  CATEGORY_STYLES,
  formatDateTime,
  formatDayHeader,
  formatRelativeTime,
} from '../lib/format.js';
import CreditChip from './ui/CreditChip.jsx';

const STATUS_BADGES = {
  Booked: 'bg-[#7C5CFF]/15 text-[#7C5CFF] dark:text-[#C4B5FD] border-[#7C5CFF]/35',
  Completed: 'bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399] border-[#34D399]/35',
  Cancelled: 'bg-[#FB7185]/15 text-[#FB7185] border-[#FB7185]/35',
};

export default function MySessionsView({
  state,
  onCancelBooking,
  onRateBooking,
  onExploreMarketplace,
}) {
  const [draftRatings, setDraftRatings] = useState({});
  const now = Date.now();

  const sessions = useMemo(
    () => getLearnerSessions(state, state.activeMemberId),
    [state]
  );

  const bookedCount = sessions.filter((s) => s.status === 'Booked').length;
  const completedCount = sessions.filter((s) => s.status === 'Completed').length;
  const cancelledCount = sessions.filter((s) => s.status === 'Cancelled').length;

  // Upcoming calendar strip grouped by day
  const upcomingBooked = useMemo(() => {
    const groups = new Map();
    sessions
      .filter((s) => s.status === 'Booked' && s.startTime > now)
      .sort((a, b) => a.startTime - b.startTime)
      .forEach((s) => {
        const key = formatDayHeader(s.startTime);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(s);
      });
    return Array.from(groups.entries());
  }, [sessions, now]);

  const handleSetDraft = (bookingId, score) => {
    setDraftRatings((prev) => ({ ...prev, [bookingId]: score }));
  };

  return (
    <div className="space-y-6">
      {/* Header & Status Counters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
            My Learning Sessions
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Cancel 2h+ ahead for a 100% refund, or under 2h for 50% rounded down.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-xl border border-[#7C5CFF]/35 bg-[#7C5CFF]/12 text-[#7C5CFF] dark:text-[#C4B5FD]">
            Active: {bookedCount} / 3
          </span>
          <span className="px-3 py-1.5 rounded-xl border border-[#34D399]/35 bg-[#34D399]/12 text-emerald-700 dark:text-[#34D399]">
            Completed: {completedCount}
          </span>
          <span className="px-3 py-1.5 rounded-xl border border-[#FB7185]/35 bg-[#FB7185]/12 text-[#FB7185]">
            Cancelled: {cancelledCount}
          </span>
        </div>
      </div>

      {/* Upcoming Calendar Strip */}
      {upcomingBooked.length > 0 && (
        <section className="glass-panel rounded-2xl p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-[#22D3EE]" />
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Upcoming Schedule
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {upcomingBooked.map(([day, items]) => (
              <div
                key={day}
                className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-3 space-y-2"
              >
                <p className="text-xs font-bold text-[#7C5CFF] dark:text-[#22D3EE]">{day}</p>
                {items.map((item) => (
                  <div key={item.id} className="text-xs flex items-center justify-between gap-2">
                    <span className="font-medium text-slate-800 dark:text-slate-200 truncate">
                      {item.offerTitle}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 shrink-0">
                      {formatRelativeTime(item.startTime, now)}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sessions List or Friendly Empty State */}
      {sessions.length === 0 ? (
        <div
          data-testid="sessions-empty"
          className="glass-panel rounded-2xl p-10 text-center space-y-3"
        >
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#22D3EE]/15 flex items-center justify-center">
            <CalendarClock className="w-6 h-6 text-[#22D3EE]" />
          </div>
          <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
            No sessions booked yet
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Browse the Skill Marketplace to reserve a 30 or 60-minute peer mentoring slot using
            your time credits.
          </p>
          <button
            type="button"
            onClick={onExploreMarketplace}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#7C5CFF] hover:brightness-110 transition"
          >
            Explore Marketplace
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map((session) => {
            const msUntilStart = session.startTime - now;
            const isFullRefund = msUntilStart >= TWO_HOURS_MS;
            const previewRefund = isFullRefund
              ? session.credits
              : Math.floor(session.credits * 0.5);
            const selectedScore = draftRatings[session.id] ?? 5;
            const catStyle = CATEGORY_STYLES[session.category] || CATEGORY_STYLES.Coding;

            return (
              <div
                key={session.id}
                data-testid={`session-card-${session.id}`}
                className="glass-panel rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200">
                      {session.id}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_BADGES[session.status]
                      }`}
                      data-testid={`session-status-${session.id}`}
                    >
                      {session.status}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${catStyle.badge}`}
                    >
                      {session.category}
                    </span>
                    <CreditChip amount={session.credits} size="sm" />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                    {session.offerTitle}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Mentor:{' '}
                      <strong className="text-slate-700 dark:text-slate-200">
                        {session.mentorName}
                      </strong>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#22D3EE]" />
                      {formatDateTime(session.startTime)} ({formatRelativeTime(session.startTime, now)})
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#7C5CFF]" />
                      {session.duration} min
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                  {session.status === 'Booked' && (
                    <>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {msUntilStart > 0 ? (
                          <span>
                            Cancel refund:{' '}
                            <strong className="text-slate-800 dark:text-white">
                              {previewRefund} cr ({isFullRefund ? '100%' : '50% floor'})
                            </strong>
                          </span>
                        ) : (
                          <span className="text-amber-500 font-medium">
                            Session time started — awaiting mentor completion
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onCancelBooking(session.id)}
                        data-testid={`cancel-booking-${session.id}`}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-[#FB7185]/45 bg-[#FB7185]/10 text-[#FB7185] hover:bg-[#FB7185]/20 transition"
                      >
                        <XCircle className="w-4 h-4" />
                        <span>Cancel Booking</span>
                      </button>
                    </>
                  )}

                  {session.status === 'Cancelled' && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
                      <span>
                        Refunded:{' '}
                        <strong className="text-[#22D3EE]">
                          {session.refundAmount ?? 0} cr
                        </strong>
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-white/5 text-[11px]">
                        Slot Reopened
                      </span>
                    </div>
                  )}

                  {session.status === 'Completed' && (
                    <div className="flex flex-col sm:items-end gap-2">
                      {session.rating !== null && session.rating !== undefined ? (
                        <div className="flex items-center gap-2">
                          <span
                            data-testid={`rated-badge-${session.id}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FBBF24]/15 border border-[#FBBF24]/40 text-xs font-bold text-amber-700 dark:text-[#FBBF24]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />
                            Rated {session.rating}/5
                          </span>
                          <button
                            type="button"
                            onClick={() => onRateBooking(session.id, 5)}
                            data-testid={`rate-again-${session.id}`}
                            className="px-2.5 py-1.5 rounded-xl text-[11px] font-medium border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-800 dark:hover:text-white transition"
                          >
                            Rate Again
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-xl border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => handleSetDraft(session.id, star)}
                                aria-label={`Select ${star} stars`}
                                data-testid={`star-${session.id}-${star}`}
                                className="p-0.5 hover:scale-110 transition-transform"
                              >
                                <Star
                                  className={`w-4 h-4 ${
                                    star <= selectedScore
                                      ? 'fill-[#FBBF24] text-[#FBBF24]'
                                      : 'text-slate-400'
                                  }`}
                                />
                              </button>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRateBooking(session.id, selectedScore)}
                            data-testid={`submit-rating-${session.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#22D3EE] hover:brightness-110 transition"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Submit Rating</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
