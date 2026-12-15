import React from 'react';
import { Coins } from 'lucide-react';

export default function CreditChip({ amount, size = 'md', signed = false, className = '' }) {
  const sizes = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-2.5 py-1 text-xs sm:text-sm gap-1.5',
    lg: 'px-3.5 py-1.5 text-sm gap-2',
  };

  const label = signed && amount > 0 ? `+${amount}` : `${amount}`;

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border border-[#FBBF24]/40 bg-[#FBBF24]/15 text-amber-700 dark:text-[#FBBF24] shadow-sm ${sizes[size]} ${className}`}
    >
      <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gradient-to-br from-[#FDE68A] via-[#FBBF24] to-amber-600 text-[#0B1020] shadow-inner">
        <Coins className="w-2.5 h-2.5 stroke-[2.5]" />
      </span>
      <span>
        {label} {Math.abs(amount) === 1 ? 'cr' : 'cr'}
      </span>
    </span>
  );
}
