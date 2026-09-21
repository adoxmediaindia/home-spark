"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from "lucide-react";
import { useApp } from "@/context/AppContext";

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed top-20 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((t) => {
        const icons = {
          success: <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
          error: <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0" />,
          warning: <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />,
          info: <Info className="w-5 h-5 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />,
        };

        const borderStyles = {
          success: "border-emerald-500/30 bg-emerald-50/90 dark:bg-navy-900/95",
          error: "border-rose-500/30 bg-rose-50/90 dark:bg-navy-900/95",
          warning: "border-amber-500/30 bg-amber-50/90 dark:bg-navy-900/95",
          info: "border-aqua-500/30 bg-white/95 dark:bg-navy-900/95",
        };

        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl border shadow-xl backdrop-blur-md transition-all duration-300 animate-in slide-in-from-top-3 ${borderStyles[t.type]}`}
          >
            {icons[t.type]}
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                {t.title}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                {t.message}
              </div>
            </div>
            <button
              type="button"
              onClick={() => removeToast(t.id)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
