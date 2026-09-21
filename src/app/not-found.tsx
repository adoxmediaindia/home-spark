import React from "react";
import Link from "next/link";
import { Droplet, Home, ArrowLeft, PhoneCall } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 bg-white dark:bg-navy-900 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-aqua-100 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center shadow-lg ring-8 ring-aqua-500/10">
          <Droplet className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest font-mono font-bold text-aqua-600 dark:text-cyan-400">
            Error 404
          </span>
          <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mt-1">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
            The page you requested may have moved or doesn&apos;t exist. Let&apos;s get you back to pure
            water services.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 py-3 px-5 rounded-2xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-100"
          >
            <span>View RO Services</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
