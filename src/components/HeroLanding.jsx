import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Clock, Coins, GraduationCap } from 'lucide-react';
import Hero3DWrapper from './three/Hero3DWrapper.jsx';

export default function HeroLanding({
  totalOffers,
  totalBookings,
  activeMemberName,
  activeBalance,
  onExploreMarketplace,
  onOpenMentorDesk,
}) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/60 dark:border-white/10">
      {/* Ambient background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#7C5CFF]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-80 h-80 rounded-full bg-[#22D3EE]/15 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border border-[#7C5CFF]/40 bg-[#7C5CFF]/15 text-[#7C5CFF] dark:text-[#C4B5FD]">
              <Sparkles className="w-3.5 h-3.5" />
              Peer Time-Credit Exchange
            </span>
            <span
              data-testid="hero-roll-no"
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold tracking-wide border border-[#22D3EE]/45 bg-[#22D3EE]/15 text-cyan-800 dark:text-[#22D3EE] shadow-glow-cyan"
            >
              Roll No: 2601030085
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
            Trade Skills With <span className="text-gradient">Time Credits</span>, Not Money.
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Every student starts with <strong>10 time credits</strong>. Teach what you know on the
            Mentor Desk to earn credits on session completion, and spend them to learn React,
            Figma, Python, music, or interview prep from peers.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onExploreMarketplace}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#7C5CFF] to-[#6344F5] hover:brightness-110 shadow-glow-violet transition"
            >
              <span>Browse {totalOffers} Skill Offers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenMentorDesk}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 text-slate-800 dark:text-white hover:border-[#22D3EE]/60 transition"
            >
              <GraduationCap className="w-4 h-4 text-[#22D3EE]" />
              <span>Teach &amp; Earn Credits</span>
            </button>
          </div>

          {/* Quick Trust / Live Snapshot Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="glass-panel rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
              <Coins className="w-4 h-4 text-[#FBBF24] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  {activeMemberName}
                </p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {activeBalance} Credits
                </p>
              </div>
            </div>
            <div className="glass-panel rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#22D3EE] shrink-0" />
              <div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Live Sessions</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {totalBookings} Tracked
                </p>
              </div>
            </div>
            <div className="col-span-2 sm:col-span-1 glass-panel rounded-xl px-3.5 py-2.5 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#34D399] shrink-0" />
              <div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Ledger Rule</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">100% Verified</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right 3D Interactive Scene */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5 relative"
        >
          <div className="rounded-3xl border border-slate-200/70 dark:border-white/10 bg-gradient-to-br from-[#7C5CFF]/15 via-transparent to-[#22D3EE]/15 backdrop-blur-sm p-2">
            <Hero3DWrapper />
          </div>
          <p className="text-center text-[11px] text-slate-500 dark:text-slate-400 mt-2">
            Move cursor to tilt • Time-credit hourglass &amp; gold tokens
          </p>
        </motion.div>
      </div>
    </section>
  );
}
