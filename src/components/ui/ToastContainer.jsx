import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const STYLES = {
  success: {
    wrap: 'border-[#34D399]/40 bg-white/95 dark:bg-[#0F1A2E]/95 text-slate-900 dark:text-slate-100',
    icon: <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0" />,
    bar: 'bg-[#34D399]',
  },
  error: {
    wrap: 'border-[#FB7185]/45 bg-white/95 dark:bg-[#1E1224]/95 text-slate-900 dark:text-slate-100',
    icon: <AlertCircle className="w-5 h-5 text-[#FB7185] shrink-0" />,
    bar: 'bg-[#FB7185]',
  },
  info: {
    wrap: 'border-[#22D3EE]/40 bg-white/95 dark:bg-[#0F172A]/95 text-slate-900 dark:text-slate-100',
    icon: <Info className="w-5 h-5 text-[#22D3EE] shrink-0" />,
    bar: 'bg-[#22D3EE]',
  },
};

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 sm:bottom-5 right-4 z-50 flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const style = STYLES[toast.type] || STYLES.info;
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 30, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              role="status"
              className={`pointer-events-auto relative overflow-hidden rounded-xl border backdrop-blur-xl shadow-2xl px-4 py-3 flex items-start gap-3 ${style.wrap}`}
            >
              <span className={`absolute left-0 top-0 bottom-0 w-1 ${style.bar}`} />
              {style.icon}
              <div className="flex-1 min-w-0">
                {toast.title && (
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-75 mb-0.5">
                    {toast.title}
                  </p>
                )}
                <p className="text-sm font-medium leading-snug break-words">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                aria-label="Dismiss notification"
                className="p-1 rounded-lg opacity-60 hover:opacity-100 hover:bg-slate-500/10 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
