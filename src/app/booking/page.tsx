"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { BookingCtaSection } from "@/components/home/BookingCtaSection";
import { ServiceCategory } from "@/types";
import { ShieldCheck, Clock, CheckCircle2, Wrench, PhoneCall } from "lucide-react";
import { useApp } from "@/context/AppContext";

function BookingContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service") as ServiceCategory | null;
  const { openPhoneModal, config } = useApp();

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Clock className="w-3.5 h-3.5" />
            <span>Doorstep RO Service Booking</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Schedule an RO Service Visit
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Book professional service, filter inspection, installation, or annual maintenance in
            Delhi NCR with clear doorstep quotation.
          </p>
        </div>

        {/* Capabilities Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 flex items-center gap-3">
            <Clock className="w-5 h-5 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Direct Dispatch</div>
              <div className="text-[11px] text-slate-500">Dwarka Sector 19 Hub</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Inspected Spares</div>
              <div className="text-[11px] text-slate-500">Multi-Brand Compatible</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 flex items-center gap-3">
            <Wrench className="w-5 h-5 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Digital TDS Test</div>
              <div className="text-[11px] text-slate-500">Included With Inspection</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-slate-900 dark:text-white">Clear Quotations</div>
              <div className="text-[11px] text-slate-500">Approval Before Work</div>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto">
          <BookingCtaSection defaultService={serviceParam || undefined} />
        </div>

        {/* Emergency Call Action */}
        <div className="text-center mt-12">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
            Prefer booking over a direct phone call?
          </p>
          <button
            type="button"
            onClick={openPhoneModal}
            className="inline-flex items-center gap-2 text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call Home Spark Dispatch Desk: {config.phone.display}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-slate-500">Loading booking engine...</div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
