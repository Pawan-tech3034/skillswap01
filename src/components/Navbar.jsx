import React, { useEffect, useRef, useState } from 'react';
import {
  Store,
  Wallet,
  CalendarCheck,
  GraduationCap,
  ChevronDown,
  Sun,
  Moon,
  RotateCcw,
  Hourglass,
  Check,
} from 'lucide-react';
import { getMemberBalance } from '../lib/engine.js';
import CreditChip from './ui/CreditChip.jsx';

const NAV_ITEMS = [
  { id: 'marketplace', label: 'Marketplace', icon: Store },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'sessions', label: 'My Sessions', icon: CalendarCheck },
  { id: 'mentor', label: 'Mentor Desk', icon: GraduationCap },
];

export default function Navbar({
  state,
  activeTab,
  onTabChange,
  onSwitchMember,
  onResetDemo,
  darkMode,
  onToggleDarkMode,
  activeSessionCount,
  pendingMentorCount,
}) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const activeMember =
    state.members.find((m) => m.id === state.activeMemberId) || state.members[0];
  const activeBalance = getMemberBalance(state, activeMember.id);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getBadgeCount = (id) => {
    if (id === 'sessions' && activeSessionCount > 0) return activeSessionCount;
    if (id === 'mentor' && pendingMentorCount > 0) return pendingMentorCount;
    return null;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-white/10 bg-white/80 dark:bg-[#0B1020]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onTabChange('marketplace')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#7C5CFF] to-[#22D3EE] flex items-center justify-center shadow-glow-violet group-hover:scale-105 transition-transform">
              <Hourglass className="w-5 h-5 text-white" />
            </span>
            <div>
              <span className="font-heading font-bold text-lg tracking-tight text-slate-900 dark:text-white block leading-none">
                Skill<span className="text-[#7C5CFF] dark:text-[#22D3EE]">Swap</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Time-Credit Guild
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/70 dark:border-white/10">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const badge = getBadgeCount(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange(item.id)}
                  data-testid={`nav-${item.id}`}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                    isActive
                      ? 'bg-[#7C5CFF] text-white shadow-glow-violet'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {badge !== null && (
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-bold rounded-full leading-none ${
                        isActive
                          ? 'bg-white/25 text-white'
                          : 'bg-[#7C5CFF]/20 text-[#7C5CFF] dark:text-[#C4B5FD]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Member Switcher, Theme, Reset */}
          <div className="flex items-center gap-2">
            {/* Member Switcher Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                data-testid="member-switcher-btn"
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-white/15 bg-white/90 dark:bg-[#141C36] hover:border-[#7C5CFF]/50 transition shadow-sm"
              >
                <span
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: activeMember.color }}
                >
                  {activeMember.avatar}
                </span>
                <span className="hidden sm:block text-sm font-semibold text-slate-800 dark:text-slate-100 max-w-[115px] truncate">
                  {activeMember.name}
                </span>
                <CreditChip amount={activeBalance} size="sm" />
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  role="listbox"
                  aria-label="Switch demo member"
                  className="absolute right-0 mt-2 w-72 rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-[#111830] shadow-2xl p-2 z-50"
                >
                  <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Switch Demo Member
                  </div>
                  <div className="space-y-1 max-h-80 overflow-y-auto">
                    {state.members.map((member) => {
                      const bal = getMemberBalance(state, member.id);
                      const selected = member.id === activeMember.id;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          data-testid={`switch-member-${member.id}`}
                          onClick={() => {
                            onSwitchMember(member.id);
                            setDropdownOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left transition ${
                            selected
                              ? 'bg-[#7C5CFF]/15 border border-[#7C5CFF]/40'
                              : 'hover:bg-slate-100 dark:hover:bg-white/5 border border-transparent'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                              style={{ backgroundColor: member.color }}
                            >
                              {member.avatar}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                                  {member.name}
                                </span>
                                {selected && <Check className="w-3.5 h-3.5 text-[#7C5CFF]" />}
                              </div>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                {member.major}
                              </p>
                            </div>
                          </div>
                          <CreditChip amount={bal} size="sm" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Dark/Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light mode' : 'Dark mode'}
              className="p-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-[#141C36] text-slate-600 dark:text-slate-300 hover:text-[#7C5CFF] dark:hover:text-[#22D3EE] transition"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Reset Demo */}
            <button
              type="button"
              onClick={onResetDemo}
              data-testid="reset-demo-btn"
              title="Reset Demo Data"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white/80 dark:bg-[#141C36] text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-[#FB7185]/50 hover:text-[#FB7185] transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Reset Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/90 backdrop-blur-xl px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          const badge = getBadgeCount(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition ${
                isActive
                  ? 'text-[#7C5CFF] dark:text-[#22D3EE] bg-[#7C5CFF]/10'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{item.label}</span>
              {badge !== null && (
                <span className="absolute top-1 right-3 px-1.5 py-0.2 text-[9px] font-bold rounded-full bg-[#7C5CFF] text-white">
                  {badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
