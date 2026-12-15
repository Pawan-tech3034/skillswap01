import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  User,
} from 'lucide-react';
import { formatDateTime, formatRelativeTime, CATEGORY_STYLES } from '../lib/format.js';
import CreditChip from './ui/CreditChip.jsx';

export default function BookingModal({
  offer,
  activeMember,
  activeBalance,
  activeBookingsCount,
  confirmation,
  onClose,
  onConfirmBook,
  onGoToSessions,
}) {
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [inlineError, setInlineError] = useState('');

  useEffect(() => {
    if (!offer) return;
    const now = Date.now();
    const firstOpen = (offer.slots || [])
      .filter((s) => !s.bookedByBookingId && s.startTime > now)
      .sort((a, b) => a.startTime - b.startTime)[0];
    setSelectedSlotId(firstOpen ? firstOpen.id : offer.slots?.[0]?.id || null);
    setInlineError('');
  }, [offer]);

  if (!offer && !confirmation) return null;

  const handleBookClick = () => {
    if (!selectedSlotId) {
      setInlineError('Please choose a time slot first.');
      return;
    }
    const res = onConfirmBook(offer.id, selectedSlotId);
    if (res && !res.ok) {
      setInlineError(res.error);
    }
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#111830] shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {confirmation ? (
            /* Confirmation State */
            <div className="p-6 sm:p-7 text-center space-y-5" data-testid="booking-confirmation">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#34D399]/15 border border-[#34D399]/40 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-[#34D399]" />
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399] mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Booking Confirmed
                </span>
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
                  You&apos;re booked!
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Credits are held in escrow and transferred to the mentor upon completion.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 p-4 text-left space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Booking ID</span>
                  <span
                    data-testid="confirmed-booking-id"
                    className="font-mono font-bold text-[#7C5CFF] dark:text-[#22D3EE]"
                  >
                    {confirmation.booking.id}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-500 dark:text-slate-400">Skill</span>
                  <span className="font-semibold text-slate-900 dark:text-white text-right">
                    {confirmation.booking.offerTitle}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Mentor</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {confirmation.booking.mentorName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 dark:text-slate-400">Time</span>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {formatDateTime(confirmation.booking.startTime)}
                  </span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-white/10">
                  <span className="text-slate-500 dark:text-slate-400">Paid / New Balance</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    -{confirmation.booking.credits} cr &bull; {confirmation.newBalance} cr left
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={onGoToSessions}
                  className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#7C5CFF] to-[#6344F5] hover:brightness-110 transition"
                >
                  View in My Sessions
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="py-2.5 px-4 rounded-xl font-semibold text-sm border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            /* Slot Selection State */
            <div className="p-6 space-y-5">
              <div className="pr-8">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border mb-2 ${
                    (CATEGORY_STYLES[offer.category] || CATEGORY_STYLES.Coding).badge
                  }`}
                >
                  {offer.category} &bull; {offer.level}
                </span>
                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                  {offer.title}
                </h3>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {offer.mentorName}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {offer.duration} min
                  </span>
                  <CreditChip amount={offer.creditCost} size="sm" />
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 dark:bg-white/5 px-3.5 py-2.5 flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-300">
                  Booking as <strong>{activeMember.name}</strong> ({activeBookingsCount}/3 active)
                </span>
                <span className="font-semibold text-slate-900 dark:text-white">
                  Balance: {activeBalance} cr
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                  Select a Time Slot
                </p>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {offer.slots
                    .slice()
                    .sort((a, b) => a.startTime - b.startTime)
                    .map((slot) => {
                      const now = Date.now();
                      const isTaken = Boolean(slot.bookedByBookingId);
                      const isPast = slot.startTime <= now;
                      const isSelected = selectedSlotId === slot.id;
                      return (
                        <button
                          key={slot.id}
                          type="button"
                          onClick={() => {
                            setSelectedSlotId(slot.id);
                            setInlineError('');
                          }}
                          data-testid={`slot-option-${slot.id}`}
                          className={`w-full flex items-center justify-between gap-3 px-3.5 py-3 rounded-xl border text-left transition ${
                            isSelected
                              ? 'border-[#7C5CFF] bg-[#7C5CFF]/12 ring-2 ring-[#7C5CFF]/25'
                              : 'border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 bg-white/50 dark:bg-white/[0.03]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Calendar className="w-4 h-4 text-[#22D3EE] shrink-0" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                {formatDateTime(slot.startTime)}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                {formatRelativeTime(slot.startTime)}
                              </p>
                            </div>
                          </div>
                          {isTaken ? (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#FB7185]/15 text-[#FB7185]">
                              Taken
                            </span>
                          ) : isPast ? (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/15 text-slate-400">
                              Past
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399]">
                              Open
                            </span>
                          )}
                        </button>
                      );
                    })}
                </div>
              </div>

              {inlineError && (
                <div
                  role="alert"
                  data-testid="booking-modal-error"
                  className="rounded-xl border border-[#FB7185]/45 bg-[#FB7185]/12 px-3.5 py-2.5 flex items-start gap-2.5 text-sm text-rose-700 dark:text-[#FDA4AF]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#FB7185]" />
                  <span>{inlineError}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleBookClick}
                  data-testid="confirm-booking-btn"
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7C5CFF] to-[#6344F5] hover:brightness-110 shadow-glow-violet transition"
                >
                  Confirm &amp; Pay {offer.creditCost} cr
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
