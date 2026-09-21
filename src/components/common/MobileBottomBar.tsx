"use client";

import React from "react";
import Link from "next/link";
import { PhoneCall, MessageCircle, CalendarCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getPhoneCallLink, getWhatsAppLink } from "@/config/business.config";

export const MobileBottomBar: React.FC = () => {
  const { openPhoneModal, config } = useApp();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-navy-900/95 backdrop-blur-md border-t border-slate-200/80 dark:border-navy-800 px-3 py-2 shadow-2xl safe-bottom">
      <div className="grid grid-cols-3 gap-2">
        {/* Call Button */}
        <button
          type="button"
          onClick={openPhoneModal}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-100 dark:bg-navy-800 text-slate-800 dark:text-slate-200 active:bg-slate-200 dark:active:bg-navy-700 transition-colors"
          aria-label="Call Home Spark"
        >
          <PhoneCall className="w-4 h-4 text-aqua-600 dark:text-cyan-400 mb-0.5" />
          <span className="text-[11px] font-bold">Call Now</span>
        </button>

        {/* WhatsApp Button */}
        <a
          href={getWhatsAppLink(config.whatsapp.serviceMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 active:bg-emerald-100 transition-colors"
          aria-label="Chat with Home Spark on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 fill-current text-[#25D366] mb-0.5" />
          <span className="text-[11px] font-bold">WhatsApp</span>
        </a>

        {/* Book Service CTA */}
        <Link
          href="/booking"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white active:scale-95 transition-transform shadow-md shadow-aqua-600/30"
          aria-label="Book RO Service"
        >
          <CalendarCheck className="w-4 h-4 mb-0.5" />
          <span className="text-[11px] font-extrabold tracking-tight">Book Service</span>
        </Link>
      </div>
    </div>
  );
};
