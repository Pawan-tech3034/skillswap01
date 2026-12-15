export function formatDateTime(ms) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

export function formatShortDate(ms) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(ms));
}

export function formatDayHeader(ms) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date(ms));
}

export function formatRelativeTime(targetMs, now = Date.now()) {
  const diff = targetMs - now;
  const absMins = Math.round(Math.abs(diff) / 60_000);
  if (absMins < 1) return diff >= 0 ? 'starting now' : 'just started';
  if (absMins < 60) {
    return diff >= 0 ? `in ${absMins}m` : `${absMins}m ago`;
  }
  const hours = Math.floor(absMins / 60);
  const mins = absMins % 60;
  if (hours < 24) {
    const label = mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    return diff >= 0 ? `in ${label}` : `${label} ago`;
  }
  const days = Math.floor(hours / 24);
  return diff >= 0 ? `in ${days}d` : `${days}d ago`;
}

export function toLocalDateTimeInputValue(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export const CATEGORY_STYLES = {
  Coding: {
    badge:
      'bg-[#7C5CFF]/15 text-[#9B82FF] border-[#7C5CFF]/35 dark:bg-[#7C5CFF]/20 dark:text-[#C4B5FD]',
    dot: 'bg-[#7C5CFF]',
  },
  Design: {
    badge:
      'bg-[#22D3EE]/15 text-cyan-700 border-[#22D3EE]/35 dark:bg-[#22D3EE]/15 dark:text-[#22D3EE]',
    dot: 'bg-[#22D3EE]',
  },
  Music: {
    badge:
      'bg-[#FBBF24]/15 text-amber-700 border-[#FBBF24]/40 dark:bg-[#FBBF24]/15 dark:text-[#FBBF24]',
    dot: 'bg-[#FBBF24]',
  },
  Languages: {
    badge:
      'bg-[#34D399]/15 text-emerald-700 border-[#34D399]/35 dark:bg-[#34D399]/15 dark:text-[#34D399]',
    dot: 'bg-[#34D399]',
  },
  Academics: {
    badge:
      'bg-sky-500/15 text-sky-700 border-sky-500/35 dark:bg-sky-400/15 dark:text-sky-300',
    dot: 'bg-sky-400',
  },
  Career: {
    badge:
      'bg-[#FB7185]/15 text-rose-700 border-[#FB7185]/35 dark:bg-[#FB7185]/15 dark:text-[#FB7185]',
    dot: 'bg-[#FB7185]',
  },
};

export const LEVEL_STYLES = {
  Beginner: 'bg-emerald-500/10 text-emerald-600 dark:text-[#34D399] border-emerald-500/25',
  Intermediate: 'bg-violet-500/10 text-violet-600 dark:text-[#A78BFA] border-violet-500/25',
  Advanced: 'bg-rose-500/10 text-rose-600 dark:text-[#FB7185] border-rose-500/25',
};
