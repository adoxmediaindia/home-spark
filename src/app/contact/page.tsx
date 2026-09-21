"use client";

import React from "react";
import { ContactSection } from "@/components/home/ContactSection";
import { MapPin, PhoneCall, Mail, MessageCircle, Clock, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const { config, openPhoneModal } = useApp();

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Delhi NCR Customer Support Hub</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Home Spark
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Get in touch for immediate RO repair, filter replacements, commercial plant inquiries,
            or doorstep water quality testing.
          </p>
        </div>

        {/* Reusable Contact Section */}
        <ContactSection />
      </div>
    </div>
  );
}
