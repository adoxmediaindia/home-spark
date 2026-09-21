"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Wrench,
  ShieldCheck,
  Gauge,
  PhoneCall,
  FileText,
  Layers,
  CheckCircle2,
  Droplets,
  CalendarCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WaterFlow } from "@/components/water/WaterFlow";
import { WaterDroplets } from "@/components/water/WaterDroplets";
import { WaterWave } from "@/components/water/WaterWave";
import { LiquidBackground } from "@/components/water/LiquidBackground";
import { useApp } from "@/context/AppContext";

export const WhyChooseUs: React.FC = () => {
  const { openPhoneModal } = useApp();

  const capabilities = [
    {
      title: "Doorstep Inspection & Diagnosis",
      description:
        "Technicians inspect the physical and electrical status of your purifier at your premises before recommending service.",
      attribute: "On-site assessment",
      icon: Wrench,
    },
    {
      title: "Digital Water TDS Measurement",
      description:
        "We measure input raw water and output purified water using calibrated digital TDS meters to assess filtration effectiveness.",
      attribute: "Empirical test report",
      icon: Gauge,
    },
    {
      title: "Multi-Brand Service Familiarity",
      description:
        "Experience across domestic and commercial water purifiers including wall-mounted, under-sink, and commercial RO plants.",
      attribute: "Broad system capability",
      icon: Layers,
    },
    {
      title: "Transparent Quotations",
      description:
        "Service scope and any necessary component replacements are explained to the customer prior to commencing work.",
      attribute: "Clear communication",
      icon: FileText,
    },
    {
      title: "Direct Support Communication",
      description:
        "Direct communication with our Dwarka service desk via email and WhatsApp for scheduling and inquiries.",
      attribute: "Responsive desk support",
      icon: PhoneCall,
    },
    {
      title: "Standardized Quality Process",
      description:
        "Service procedures aligned with ISO 9001:2015 quality management standards for consistent doorstep care.",
      attribute: "Standardized service discipline",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="relative py-28 bg-slate-50 dark:bg-[#060e1a] overflow-hidden">
      {/* Background Caustic Glow */}
      <LiquidBackground variant="deep" />

      {/* Floating Micro-Droplets */}
      <WaterDroplets
        droplets={[
          { top: "12%", left: "6%", size: 10, delay: "0.4s", duration: "7.5s", opacity: 0.7 },
          { top: "25%", left: "93%", size: 14, delay: "1.8s", duration: "8s", opacity: 0.65, hideOnMobile: true },
          { top: "60%", left: "4%", size: 9, delay: "2.8s", duration: "6.5s", opacity: 0.75, hideOnMobile: true },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Signature Reference Style: Elevated Pristine Content Island Surrounded by Flowing Water */}
        <div className="relative rounded-[2.5rem] sm:rounded-[3rem] bg-white/95 dark:bg-navy-900/95 border border-slate-200/90 dark:border-cyan-500/25 p-6 sm:p-10 lg:p-14 shadow-[0_25px_60px_-15px_rgba(14,165,233,0.18)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl overflow-hidden">
          
          {/* Subtle water stream accents wrapping into the card border */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-cyan-400/10 via-aqua-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-sky-400/10 via-blue-500/5 to-transparent rounded-full blur-2xl pointer-events-none" />

          {/* Section Heading */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aqua-100/90 dark:bg-navy-800 text-aqua-900 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3.5 border border-aqua-200/80 dark:border-navy-700 shadow-xs">
              <Droplets className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
              <span>Service Discipline & Transparency</span>
            </div>

            <h2 className="text-3.5xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              Water Care, Made Simple.
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3.5 leading-relaxed max-w-2xl mx-auto">
              Our water service approach emphasizes empirical testing, clear customer communication,
              and procedural consistency at your doorstep in Delhi NCR.
            </p>
          </div>

          {/* Two-Column Showcase Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left 7 Cols: 6 Structured Capability Cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {capabilities.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50/80 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 hover:border-aqua-300 dark:hover:border-cyan-500/40 hover:bg-white dark:hover:bg-navy-900 transition-all duration-300 shadow-2xs group flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-aqua-500/20 to-cyan-500/10 text-aqua-600 dark:text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-display font-bold text-slate-900 dark:text-white group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/50 dark:border-navy-800/80 flex items-center gap-1.5 text-[10px] font-semibold text-aqua-700 dark:text-cyan-400">
                      <CheckCircle2 className="w-3 h-3 text-aqua-500" />
                      <span>{item.attribute}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right 5 Cols: Purifier Visual Sculpture & Action Hub */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-b from-sky-100/70 via-cyan-50/50 to-white dark:from-navy-950 dark:via-navy-950/80 dark:to-navy-900 border border-sky-200 dark:border-cyan-800/60 p-6 shadow-inner flex flex-col items-center justify-center text-center">
                
                {/* Background water wave inside the display */}
                <div className="absolute inset-x-0 bottom-0 h-24 opacity-30 pointer-events-none">
                  <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="w-full h-full text-cyan-400 fill-current">
                    <path d="M0,40 C100,10 200,60 300,25 C360,5 380,30 400,20 L400,100 L0,100 Z" />
                  </svg>
                </div>

                <div className="relative z-10 w-44 h-44 mb-4 flex items-center justify-center">
                  <Image
                    src="/images/products/aquaprime.svg"
                    alt="Home Spark Purifier Technology"
                    width={200}
                    height={200}
                    className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(14,165,233,0.25)]"
                  />
                </div>

                <div className="relative z-10 space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-navy-800/90 border border-aqua-200 dark:border-navy-700 text-[11px] font-bold text-aqua-900 dark:text-cyan-300">
                    <Sparkles className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                    <span>Pure Water Guarantee Process</span>
                  </div>
                  <h4 className="text-base font-display font-extrabold text-slate-900 dark:text-white">
                    Verified Doorstep Protocols
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto leading-relaxed">
                    Digital calibration, genuine filter replacements, and post-service TDS verification
                    performed before job sign-off.
                  </p>
                </div>
              </div>

              {/* Action Hub inside Island */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-navy-950/80 border border-slate-200 dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    Ready for a Doorstep Visit?
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Book online or speak with our Dwarka desk.
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Link
                    href="/booking"
                    className="flex-1 sm:flex-initial py-2.5 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>Book Service</span>
                  </Link>

                  <button
                    type="button"
                    onClick={openPhoneModal}
                    className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-50 dark:hover:bg-navy-700 transition-all"
                  >
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Realistic Flowing Water Wrapping the Lower Section as per Reference Screenshot */}
      <WaterFlow trajectory="wrap-bottom" tone="azure" />

      {/* Undulating transition into How It Works */}
      <WaterWave
        position="bottom"
        height={65}
        showCrestHighlight={true}
        className="text-white dark:text-navy-900 mt-20"
      />
    </section>
  );
};
