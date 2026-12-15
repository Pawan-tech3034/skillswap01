import React from 'react';
import { Hourglass, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate, ledgerVerified }) {
  return (
    <footer className="mt-14 pb-20 md:pb-8 border-t border-slate-200/80 dark:border-white/10 bg-white/50 dark:bg-[#080C18]/80 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C5CFF] to-[#22D3EE] flex items-center justify-center">
            <Hourglass className="w-4 h-4 text-white" />
          </span>
          <div>
            <p className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              SkillSwap — Peer Skill Exchange
            </p>
            <p
              data-testid="footer-roll-no"
              className="text-xs font-semibold text-[#7C5CFF] dark:text-[#22D3EE]"
            >
              Roll No: 2601030085
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="hover:text-[#7C5CFF] dark:hover:text-white transition"
          >
            Marketplace
          </button>
          <button
            type="button"
            onClick={() => onNavigate('wallet')}
            className="hover:text-[#7C5CFF] dark:hover:text-white transition"
          >
            Wallet
          </button>
          <button
            type="button"
            onClick={() => onNavigate('sessions')}
            className="hover:text-[#7C5CFF] dark:hover:text-white transition"
          >
            My Sessions
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mentor')}
            className="hover:text-[#7C5CFF] dark:hover:text-white transition"
          >
            Mentor Desk
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-[#34D399]">
          <ShieldCheck className="w-4 h-4" />
          <span>
            {ledgerVerified ? 'All Member Ledgers Verified' : 'Ledger Check Active'}
          </span>
        </div>
      </div>
    </footer>
  );
}
