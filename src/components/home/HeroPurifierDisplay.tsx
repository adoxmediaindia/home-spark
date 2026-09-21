"use client";

import React from "react";
import { Droplets } from "lucide-react";
import { WaterSplash } from "@/components/water/WaterSplash";
import { WaterDroplets } from "@/components/water/WaterDroplets";

export const HeroPurifierDisplay: React.FC = () => {
  return (
    <div className="relative w-full max-w-[460px] lg:max-w-[500px] mx-auto flex items-center justify-center select-none py-4">
      {/* 1. Ambient Fluid Caustic Glow radiating behind the purifier */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[420px] h-[400px] sm:h-[480px] bg-gradient-to-tr from-cyan-500/20 via-sky-400/20 to-blue-600/10 rounded-full blur-3xl pointer-events-none animate-pulse-ring"
        aria-hidden="true"
      />

      {/* 2. Dynamic Liquid Ribbon wrapping from behind to front around the purifier */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-visible" aria-hidden="true">
        <svg
          viewBox="0 0 520 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Primary Fluid Depth Gradient */}
            <linearGradient id="heroStreamGrad" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="35%" stopColor="#0ea5e9" stopOpacity="0.75" />
              <stop offset="70%" stopColor="#0284c7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0369a1" stopOpacity="0.3" />
            </linearGradient>

            {/* Specular White Surface Crest Highlight */}
            <linearGradient id="heroCrestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#bae6fd" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
            </linearGradient>

            {/* Swirling Droplet Radial Glint */}
            <radialGradient id="heroDropletShine" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.5" />
            </radialGradient>
          </defs>

          {/* Sweeping Water Ribbon behind and around the right flank */}
          <path
            d="M 60 120 C 140 40, 360 30, 430 110 C 500 190, 510 320, 440 420 C 390 490, 310 520, 240 550 C 180 580, 110 570, 70 590"
            stroke="url(#heroStreamGrad)"
            strokeWidth="32"
            strokeLinecap="round"
            className="animate-water-undulate opacity-85 dark:opacity-75"
            style={{ filter: "drop-shadow(0 10px 20px rgba(14, 165, 233, 0.35))" }}
          />

          {/* Liquid Crest Specular Surface Stream */}
          <path
            d="M 90 105 C 160 45, 350 40, 415 115 C 475 185, 485 300, 425 395 C 380 460, 310 490, 250 525"
            stroke="url(#heroCrestGrad)"
            strokeWidth="6"
            strokeLinecap="round"
            className="opacity-90"
          />

          {/* Secondary Whispering Ribbon looping at the bottom left */}
          <path
            d="M 120 480 C 70 470, 40 510, 60 550 C 80 580, 150 590, 220 590"
            stroke="url(#heroStreamGrad)"
            strokeWidth="16"
            strokeLinecap="round"
            className="opacity-60 dark:opacity-50"
          />

          {/* Radiating Swirl Droplets */}
          <circle cx="455" cy="140" r="6" fill="url(#heroDropletShine)" className="animate-droplet-float-1" />
          <circle cx="485" cy="240" r="8" fill="url(#heroDropletShine)" className="animate-droplet-float-2" />
          <circle cx="460" cy="360" r="5" fill="url(#heroDropletShine)" className="animate-droplet-float-3" />
          <circle cx="70" cy="180" r="7" fill="url(#heroDropletShine)" className="animate-droplet-float-2" />
          <circle cx="45" cy="500" r="5.5" fill="url(#heroDropletShine)" className="animate-droplet-float-1" />
        </svg>
      </div>

      {/* 3. Floating Ambient Specular Water Droplets */}
      <WaterDroplets
        droplets={[
          { top: "6%", left: "4%", size: 9, delay: "0.2s", duration: "7s", opacity: 0.8 },
          { top: "18%", left: "92%", size: 13, delay: "1.5s", duration: "8.5s", opacity: 0.85 },
          { top: "68%", left: "-2%", size: 11, delay: "2.1s", duration: "6.5s", opacity: 0.75, hideOnMobile: true },
          { top: "78%", left: "96%", size: 14, delay: "0.9s", duration: "9s", opacity: 0.7, hideOnMobile: true },
        ]}
      />

      {/* 4. The Realistic RO Water Purifier Hardware Unit (Levitating softly) */}
      <div className="relative z-10 w-full max-w-[340px] sm:max-w-[370px] animate-purifier-float">
        {/* Deep Aquatic Ground Elevation Shadow */}
        <div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-8 bg-sky-950/30 dark:bg-black/60 rounded-[100%] blur-xl pointer-events-none"
          aria-hidden="true"
        />

        {/* Purifier Outer Enclosure (Sculpted White Body with Metallic Bezel) */}
        <div className="relative rounded-[2.75rem] p-[2.5px] bg-gradient-to-b from-white via-sky-100/80 to-slate-300 dark:from-cyan-400/40 dark:via-navy-800/80 dark:to-cyan-900/50 shadow-[0_25px_60px_-15px_rgba(2,132,199,0.3)] dark:shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)]">
          <div className="relative rounded-[2.6rem] overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100 dark:from-navy-900 dark:via-[#091528] dark:to-navy-950 border border-slate-200/90 dark:border-navy-800/80">
            {/* Cylindrical studio light reflection on the outer chassis */}
            <div
              className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white/60 to-transparent dark:from-white/10 dark:to-transparent pointer-events-none z-20"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-300/40 to-transparent dark:from-black/30 dark:to-transparent pointer-events-none z-20"
              aria-hidden="true"
            />

            {/* UPPER FASCIA: Obsidian Crystal Glass Canopy */}
            <div className="relative h-44 sm:h-48 bg-gradient-to-b from-slate-950 via-[#061324] to-slate-900 border-b border-cyan-500/20 p-5 flex flex-col justify-between overflow-hidden">
              {/* Internal Glass Caustic Glow */}
              <div
                className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-32 bg-cyan-400/20 rounded-full blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Moving Specular Light Sheen across glass */}
              <div
                className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-20 animate-glass-sheen"
                aria-hidden="true"
              />

              {/* Top Header: Brand Identity & Active Pure Indicator */}
              <div className="relative z-10 flex items-center justify-between">
                {/* Brand Wordmark & Water Emblem */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-aqua-500 via-cyan-500 to-sky-600 flex items-center justify-center text-white shadow-md shadow-aqua-500/30 ring-1 ring-white/30">
                    <Droplets className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-black tracking-widest uppercase text-white font-display leading-tight">
                      HOME SPARK
                    </div>
                    <div className="text-[8px] font-bold text-cyan-300/90 tracking-widest uppercase">
                      PURE WATER SYSTEMS
                    </div>
                  </div>
                </div>

                {/* Minimalist Purity Status Halo */}
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                  <span className="text-[9px] font-extrabold text-emerald-300 uppercase tracking-wider">
                    ACTIVE
                  </span>
                </div>
              </div>

              {/* Center Decorative Ambient Indicator (Capacitive Touch Halo Ring) */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto">
                <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-b from-slate-900 to-slate-950 border border-cyan-500/40 shadow-inner">
                  {/* Glowing Pure Halo Ring */}
                  <div className="absolute inset-0.5 rounded-full border border-cyan-400/60 animate-pulse" />
                  <Droplets className="w-5 h-5 text-cyan-300 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                </div>
                <div className="text-[9px] font-bold tracking-widest uppercase text-cyan-300/80 mt-1.5">
                  PURITY SYSTEM
                </div>
              </div>
            </div>

            {/* POLISHED CHROME ACCENT STRIP */}
            <div className="relative h-2 w-full bg-gradient-to-r from-slate-300 via-white to-slate-400 dark:from-slate-700 dark:via-cyan-100 dark:to-slate-800 shadow-xs z-10" />

            {/* CENTER SECTION: Crystal-Clear Pure Water Reservoir Chamber */}
            <div className="relative h-56 sm:h-60 p-4 bg-gradient-to-b from-sky-50 via-cyan-50/50 to-sky-100/80 dark:from-[#071322] dark:via-[#091b30] dark:to-[#050f1c] flex flex-col justify-end overflow-hidden">
              {/* Backlit Illumination Effect */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-cyan-500/15 via-aqua-400/10 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Inner Chamber Glass Window Bevel */}
              <div className="absolute inset-2.5 rounded-2xl border border-sky-200/90 dark:border-cyan-500/20 pointer-events-none z-10" />

              {/* The Pure Water Reservoir with Fluid Animated Surface */}
              <div className="relative w-full h-[78%] rounded-xl overflow-hidden bg-gradient-to-b from-cyan-400/25 via-sky-500/35 to-blue-600/45 dark:from-cyan-500/30 dark:via-sky-600/40 dark:to-blue-900/60 border-t border-cyan-300/60 shadow-inner flex flex-col justify-between p-3">
                {/* Continuous Water Wave Surface */}
                <div className="absolute inset-x-0 -top-1 h-4 w-[200%] animate-water-flow-slow opacity-80 pointer-events-none">
                  <svg viewBox="0 0 600 24" preserveAspectRatio="none" className="w-full h-full text-cyan-300 fill-current">
                    <path d="M0,8 C150,18 300,0 450,12 C520,18 570,4 600,10 L600,24 L0,24 Z" />
                  </svg>
                </div>

                {/* Sub-Surface Floating Micro-Bubbles */}
                <div className="absolute bottom-4 left-6 w-1.5 h-1.5 rounded-full bg-white/70 animate-droplet-float-1 pointer-events-none" />
                <div className="absolute bottom-10 right-8 w-2 h-2 rounded-full bg-white/60 animate-droplet-float-2 pointer-events-none" />
                <div className="absolute bottom-6 left-1/2 w-1 h-1 rounded-full bg-white/80 animate-droplet-float-3 pointer-events-none" />

                {/* Water Chamber Label */}
                <div className="relative z-10 text-center my-auto">
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-sky-900 dark:text-cyan-100 drop-shadow-xs">
                    PURE WATER CHAMBER
                  </div>
                  <div className="text-[9px] font-medium text-sky-700/80 dark:text-cyan-300/70 mt-0.5">
                    Food-Grade Sealed Enclosure
                  </div>
                </div>

                {/* Water Level Tick Indicators on Left Edge */}
                <div className="absolute left-3 top-6 bottom-6 flex flex-col justify-between text-sky-600/60 dark:text-cyan-400/40 text-[7px] font-mono pointer-events-none">
                  <span className="w-2.5 h-[1px] bg-current" />
                  <span className="w-1.5 h-[1px] bg-current" />
                  <span className="w-2.5 h-[1px] bg-current" />
                  <span className="w-1.5 h-[1px] bg-current" />
                  <span className="w-2.5 h-[1px] bg-current" />
                </div>
              </div>
            </div>

            {/* LOWER PLINTH: Ergonomic Dispenser Base & Chrome Faucet */}
            <div className="relative bg-gradient-to-b from-slate-100 to-slate-200 dark:from-navy-900 dark:to-navy-950 p-4 border-t border-slate-200 dark:border-navy-800 flex items-center justify-between">
              {/* Left Aesthetic Balance Indicator */}
              <div className="text-[9px] font-bold text-slate-500 dark:text-slate-400 tracking-wider">
                RO + UV CARE
              </div>

              {/* Center Chrome Water Dispensing Tap Nozzle */}
              <div className="relative flex flex-col items-center">
                {/* Chrome Tap Spout */}
                <div className="w-6 h-5 rounded-md bg-gradient-to-b from-slate-200 via-white to-slate-400 dark:from-slate-600 dark:via-cyan-100 dark:to-slate-700 shadow-md border border-slate-300 dark:border-slate-600 flex items-center justify-center">
                  <div className="w-2 h-1.5 rounded-xs bg-slate-800" />
                </div>
                {/* Suspended Crystal Water Droplet */}
                <div className="w-2 h-3 bg-gradient-to-b from-cyan-300 via-sky-400 to-sky-500 rounded-full shadow-xs animate-bounce-subtle mt-0.5" />
              </div>

              {/* Right Aesthetic Balance Indicator */}
              <div className="text-[9px] font-bold text-slate-500 dark:text-slate-400 tracking-wider text-right">
                DOORSTEP SERVICE
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Realistic Liquid Splash Corona & Expanding Ripples at the Base */}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 pointer-events-none">
        <WaterSplash size="md" intensity="vibrant" />
      </div>

      {/* Expanding Concentric Ripple Rings */}
      <div
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-64 h-12 pointer-events-none z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 rounded-[100%] border border-cyan-400/50 animate-ping opacity-30" />
        <div
          className="absolute inset-2 rounded-[100%] border border-sky-300/40 animate-ping opacity-25"
          style={{ animationDelay: "1.2s" }}
        />
      </div>
    </div>
  );
};
