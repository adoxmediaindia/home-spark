"use client";

import React from "react";
import Link from "next/link";
import {
  PhoneCall,
  MessageCircle,
  CalendarCheck,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { WaterHeroCanvas } from "@/components/common/WaterHeroCanvas";
import { HeroPurifierDisplay } from "@/components/home/HeroPurifierDisplay";
import { WaterFlow } from "@/components/water/WaterFlow";
import { WaterDroplets } from "@/components/water/WaterDroplets";
import { LiquidBackground } from "@/components/water/LiquidBackground";
import { WaterWave } from "@/components/water/WaterWave";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";

export const HeroSection: React.FC = () => {
  const { openPhoneModal, config } = useApp();

  return (
    <section className="relative min-h-[620px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden pt-6 sm:pt-10 lg:pt-14 pb-0 bg-gradient-to-b from-white via-sky-50/40 to-white dark:from-[#050b14] dark:via-[#071322] dark:to-[#050b14]">
      {/* 1. Interactive Ripple Canvas (low-overhead user feedback) */}
      <WaterHeroCanvas />

      {/* 2. Ambient Aquatic Caustic Underglow */}
      <LiquidBackground variant="aurora" />

      {/* 3. Signature Multi-Layer Flowing Water Stream wrapping behind and around the purifier */}
      <WaterFlow trajectory="curve-around-right" tone="azure" showDroplets={true} />

      {/* 4. Ambient Floating Water Droplets */}
      <WaterDroplets
        droplets={[
          { top: "14%", left: "10%", size: 10, delay: "0s", duration: "7.5s", opacity: 0.75 },
          { top: "22%", left: "44%", size: 8, delay: "1.2s", duration: "6.5s", opacity: 0.65, hideOnMobile: true },
          { top: "52%", left: "6%", size: 12, delay: "2.5s", duration: "8s", opacity: 0.8 },
          { top: "75%", left: "38%", size: 9, delay: "0.8s", duration: "7s", opacity: 0.7, hideOnMobile: true },
        ]}
      />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Premium Brand Positioning & Action Hub */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-center lg:text-left">
            {/* Geographic & Purity Discipline Badge */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-navy-900/90 border border-aqua-200 dark:border-cyan-500/30 backdrop-blur-md shadow-sm shadow-aqua-500/10 max-w-full">
              <span className="flex h-2 w-2 relative flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-aqua-600" />
              </span>
              <span className="text-[11px] sm:text-xs font-bold text-aqua-950 dark:text-cyan-300">
                Water Purification & RO Services
              </span>
              <span className="hidden xs:inline text-slate-300 dark:text-slate-600">|</span>
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium">
                Dwarka Sector 19, Delhi
              </span>
            </div>

            {/* Cinematic Headline with Fluid Aqua Gradient */}
            <h1 className="text-3.5xl sm:text-5xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.12]">
              <span className="block">Pure Water.</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-aqua-600 via-cyan-500 to-sky-600 dark:from-cyan-400 dark:via-aqua-300 dark:to-sky-200">
                Professional Care.
              </span>
            </h1>

            {/* Factual, Grounded Description */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              RO sales, installation, repair and maintenance — delivered by water purification
              specialists at your doorstep in Delhi.
            </p>

            {/* Factual Core Service Capabilities */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white/70 dark:bg-navy-900/60 backdrop-blur-xs p-2 rounded-xl border border-slate-200/70 dark:border-navy-800">
                <CheckCircle2 className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                <span>Doorstep Service</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white/70 dark:bg-navy-900/60 backdrop-blur-xs p-2 rounded-xl border border-slate-200/70 dark:border-navy-800">
                <CheckCircle2 className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                <span>Water Quality Testing</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 bg-white/70 dark:bg-navy-900/60 backdrop-blur-xs p-2 rounded-xl border border-slate-200/70 dark:border-navy-800">
                <CheckCircle2 className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                <span>Transparent Diagnosis</span>
              </div>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl bg-gradient-to-r from-aqua-600 via-aqua-500 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-aqua-600/30 transition-all duration-200 active:scale-[0.98] btn-water-ripple"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book RO Service</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>

              <Link
                href="/products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-7 rounded-2xl border border-slate-200 dark:border-navy-700 bg-white/90 dark:bg-navy-900/80 hover:bg-slate-50 dark:hover:bg-navy-800 text-slate-800 dark:text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4 text-aqua-600 dark:text-cyan-400" />
                <span>Explore RO Products</span>
              </Link>
            </div>

            {/* Separate Quick Call & WhatsApp Inquiry Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-2.5 sm:gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium text-center lg:text-left">
                Need service assistance?
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto justify-center">
                <button
                  type="button"
                  onClick={openPhoneModal}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl border border-aqua-200 dark:border-navy-700 bg-white/95 dark:bg-navy-800/95 text-slate-800 dark:text-slate-200 hover:text-aqua-600 dark:hover:text-cyan-300 hover:border-aqua-400 text-xs font-bold transition-all shadow-xs"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                  <span>Contact Desk</span>
                </button>

                <a
                  href={getWhatsAppLink(config.whatsapp.serviceMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800/70 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 text-xs font-bold transition-all shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366] flex-shrink-0" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Purifier Display with Surrounding Water Stream */}
          <div className="lg:col-span-5 relative flex items-center justify-center mt-6 lg:mt-0">
            <HeroPurifierDisplay />
          </div>
        </div>
      </div>

      {/* Downward Wave Connector Leading Gracefully into QuickServiceBar */}
      <WaterWave
        position="bottom"
        height={64}
        showCrestHighlight={true}
        className="text-slate-50 dark:text-navy-950"
      />
    </section>
  );
};
