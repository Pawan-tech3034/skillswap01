import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Coins,
  ArrowUpRight,
  ArrowDownLeft,
  RotateCcw,
  ShieldCheck,
  Download,
  Wallet as WalletIcon,
} from 'lucide-react';
import {
  exportLedgerCsv,
  getMemberLedger,
  verifyMemberInvariant,
} from '../lib/engine.js';
import { formatDateTime } from '../lib/format.js';
import AnimatedCounter from './ui/AnimatedCounter.jsx';

const TYPE_META = {
  booking: {
    label: 'Booking',
    badge: 'bg-[#FB7185]/15 text-[#FB7185] border-[#FB7185]/35',
    icon: ArrowUpRight,
    amountColor: 'text-[#FB7185]',
  },
  refund: {
    label: 'Refund',
    badge: 'bg-[#22D3EE]/15 text-cyan-700 dark:text-[#22D3EE] border-[#22D3EE]/35',
    icon: RotateCcw,
    amountColor: 'text-[#22D3EE]',
  },
  earning: {
    label: 'Earning',
    badge: 'bg-[#34D399]/15 text-emerald-700 dark:text-[#34D399] border-[#34D399]/35',
    icon: ArrowDownLeft,
    amountColor: 'text-[#34D399]',
  },
};

export default function WalletView({ state, onNotify }) {
  const [coinFlipped, setCoinFlipped] = useState(false);

  const member =
    state.members.find((m) => m.id === state.activeMemberId) || state.members[0];
  const entries = useMemo(
    () => getMemberLedger(state, member.id),
    [state, member.id]
  );
  const invariant = useMemo(
    () => verifyMemberInvariant(state, member.id),
    [state, member.id]
  );

  const totalEarned = entries
    .filter((e) => e.type === 'earning')
    .reduce((s, e) => s + e.amount, 0);
  const totalSpent = entries
    .filter((e) => e.type === 'booking')
    .reduce((s, e) => s + Math.abs(e.amount), 0);
  const totalRefunded = entries
    .filter((e) => e.type === 'refund')
    .reduce((s, e) => s + e.amount, 0);

  const handleExportCsv = () => {
    const csv = exportLedgerCsv(state, member.id);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skillswap-ledger-${member.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('success', `Exported ${entries.length} ledger transactions as CSV.`);
  };

  return (
    <div className="space-y-6">
      {/* Balance Hero Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#FBBF24]/15 blur-2xl"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              {/* 3D Rotating / Flippable Gold Coin */}
              <button
                type="button"
                onClick={() => setCoinFlipped((f) => !f)}
                title="Click to flip time-credit coin"
                className="relative w-20 h-20 shrink-0 focus:outline-none group"
                style={{ perspective: '800px' }}
              >
                <motion.div
                  animate={{ rotateY: coinFlipped ? 540 : 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full rounded-full animate-coin-3d shadow-glow-gold bg-gradient-to-br from-[#FEF08A] via-[#FBBF24] to-[#D97706] p-1 flex items-center justify-center border-2 border-[#FEF3C7]/60"
                >
                  <div className="w-full h-full rounded-full border-2 border-dashed border-[#78350F]/40 flex flex-col items-center justify-center text-[#0B1020]">
                    <Coins className="w-7 h-7 stroke-[2.2]" />
                    <span className="text-[9px] font-extrabold uppercase tracking-wider">
                      TIME
                    </span>
                  </div>
                </motion.div>
              </button>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {member.name}&apos;s Time-Credit Balance
                </p>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <AnimatedCounter
                    value={invariant.balance}
                    className="font-heading text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white"
                  />
                  <span
                    data-testid="wallet-balance-value"
                    className="text-lg font-semibold text-[#FBBF24]"
                  >
                    credits
                  </span>
                </div>
                <div
                  data-testid="wallet-invariant-badge"
                  className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#34D399]/12 border border-[#34D399]/30 text-xs font-medium text-emerald-700 dark:text-[#34D399]"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>
                    Invariant: {invariant.startingCredits} starting + (
                    {invariant.ledgerSum >= 0 ? `+${invariant.ledgerSum}` : invariant.ledgerSum}{' '}
                    ledger) = {invariant.balance}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="self-start sm:self-center inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-slate-200 hover:border-[#22D3EE]/50 transition"
            >
              <Download className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Summary Breakdown */}
        <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Wallet Breakdown
          </p>
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Starting Bonus</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                +{invariant.startingCredits} cr
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Mentor Earnings</span>
              <span className="font-semibold text-[#34D399]">+{totalEarned} cr</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Session Refunds</span>
              <span className="font-semibold text-[#22D3EE]">+{totalRefunded} cr</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-slate-400">Session Bookings</span>
              <span className="font-semibold text-[#FB7185]">-{totalSpent} cr</span>
            </div>
          </div>
        </div>
      </div>

      {/* Ledger Table */}
      <section className="glass-panel rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200/70 dark:border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
              Transaction Ledger
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Every booking debit, cancellation refund, and mentor completion earning
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300">
            {entries.length} {entries.length === 1 ? 'entry' : 'entries'}
          </span>
        </div>

        {entries.length === 0 ? (
          <div className="p-10 text-center space-y-2" data-testid="wallet-empty">
            <div className="mx-auto w-11 h-11 rounded-2xl bg-[#7C5CFF]/15 flex items-center justify-center">
              <WalletIcon className="w-5 h-5 text-[#7C5CFF]" />
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              No ledger transactions yet
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              {member.name} has the full 10 starting credits. Book a session in the Marketplace or
              complete a mentored session to see entries here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm" data-testid="wallet-ledger-table">
              <thead>
                <tr className="border-b border-slate-200/70 dark:border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-5">Date</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Related Session</th>
                  <th className="py-3 px-4">Counterparty</th>
                  <th className="py-3 px-5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-white/5">
                {entries.map((entry) => {
                  const meta = TYPE_META[entry.type] || TYPE_META.booking;
                  const Icon = meta.icon;
                  return (
                    <tr
                      key={entry.id}
                      data-testid={`ledger-row-${entry.id}`}
                      className="hover:bg-slate-50/70 dark:hover:bg-white/[0.02] transition"
                    >
                      <td className="py-3.5 px-5 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                        {formatDateTime(entry.timestamp)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${meta.badge}`}
                        >
                          <Icon className="w-3 h-3" />
                          {meta.label}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-900 dark:text-white">
                          {entry.offerTitle}
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          {entry.bookingId}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                        {entry.counterpartyName}
                      </td>
                      <td
                        className={`py-3.5 px-5 text-right font-heading font-bold whitespace-nowrap ${meta.amountColor}`}
                      >
                        {entry.amount > 0 ? `+${entry.amount}` : entry.amount} cr
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
