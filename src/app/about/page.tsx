"use client";

import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Droplets,
  Award,
  Users,
  MapPin,
  Clock,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";

export const dynamic = "force-dynamic";

export default function AboutPage() {
  const { config, openPhoneModal } = useApp();

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Droplets className="w-3.5 h-3.5" />
            <span>Pioneering Pure Water in Delhi NCR</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            About HOME SPARK
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            Founded on engineering discipline, scientific water testing, and ethical doorstep
            service. We safeguard families against groundwater contamination, high TDS, and
            counterfeit filter components.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              Why We Started Home Spark
            </h2>
            <p>
              In many sectors of Delhi NCR — from Dwarka to Janakpuri and beyond — tap and borewell
              water contains fluctuating Total Dissolved Solids (TDS) ranging from 400 ppm to over
              2,000 ppm, often coupled with excessive hardness, industrial runoff, and microbial
              threats.
            </p>
            <p>
              Unfortunately, the residential water service market has long been plagued by untrained
              local plumbers selling unbranded counterfeit filter cartridges that degrade after a few
              weeks, or quoting inflated motor replacement costs when a simple valve was clogged.
            </p>
            <p>
              <strong>Home Spark</strong> was established to set a new benchmark in transparency:
              trained technicians, standardized digital TDS auditing before and after service,
              quality replacement spares, and documented service transparency on every visit.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800 space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-aqua-600 dark:text-cyan-400" />
              <span>Our Operating Pillars</span>
            </h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-aqua-100 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Scientific Testing</div>
                  <div className="text-slate-500 dark:text-slate-400">
                    We never diagnose by smell or taste alone. Calibrated digital TDS meters and pH
                    indicators provide empirical proof.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-aqua-100 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Zero Hidden Charges</div>
                  <div className="text-slate-500 dark:text-slate-400">
                    Quotes are provided on inspection before any work begins. If parts need replacement,
                    the worn component is shown with replacement specifications explained.
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-aqua-100 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Dwarka Hub Dispatch</div>
                  <div className="text-slate-500 dark:text-slate-400">
                    Our Dwarka Sector 19 operations base coordinates technician scheduling across
                    major Delhi NCR residential clusters.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Location & Hub Info */}
        <div className="p-8 rounded-3xl bg-aqua-50/60 dark:bg-navy-950/60 border border-aqua-100 dark:border-navy-800 flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-aqua-600 dark:text-cyan-400">
              Operations Center
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">
              {config.address.street}, {config.address.landmark}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              New Delhi, Delhi 110075 • {config.operatingHours.days}: {config.operatingHours.timing}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openPhoneModal}
              className="py-2.5 px-5 rounded-xl bg-aqua-600 hover:bg-aqua-500 text-white font-bold text-xs shadow-sm transition-all"
            >
              Call Hub: {config.phone.display}
            </button>
            <Link
              href="/contact"
              className="py-2.5 px-5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-800 dark:text-white font-bold text-xs hover:bg-slate-50"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
