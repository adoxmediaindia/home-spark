"use client";

import React from "react";
import Link from "next/link";
import {
  CalendarCheck,
  UserCheck,
  Wrench,
  CheckCircle2,
  ArrowRight,
  Droplet,
} from "lucide-react";
import { WaterFlow } from "@/components/water/WaterFlow";
import { WaterWave } from "@/components/water/WaterWave";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Book Service Online",
      description:
        "Select your service type (Repair, Service, Installation, Filter Change), choose your preferred time window, and share your address in Delhi.",
      icon: CalendarCheck,
      badge: "Step 1",
    },
    {
      number: "02",
      title: "Technician Dispatched",
      description:
        "Our operations desk reviews your request and coordinates with an available field technician to confirm the visit schedule.",
      icon: UserCheck,
      badge: "Step 2",
    },
    {
      number: "03",
      title: "Doorstep Inspection & Test",
      description:
        "Technician visits your location, inspects the water purifier, conducts raw and purified water TDS measurements, and quotes required work.",
      icon: Wrench,
      badge: "Step 3",
    },
    {
      number: "04",
      title: "Service Completed & Verified",
      description:
        "Work is carried out according to standard procedures. Customer verifies water flow, taste, and tests before sign-off.",
      icon: CheckCircle2,
      badge: "Step 4",
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-navy-900 relative overflow-hidden">
      {/* S-Curve Water Stream Connecting the 4 Steps */}
      <WaterFlow trajectory="s-curve" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-100/90 dark:bg-navy-800 text-cyan-900 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3.5 border border-cyan-200/80 dark:border-navy-700 shadow-xs">
            <Droplet className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>Service Workflow</span>
          </div>
          <h2 className="text-3.5xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            How Home Spark Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3.5 leading-relaxed max-w-2xl mx-auto">
            Straightforward service process designed for clear communication and verified water
            testing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl water-glass-card p-6 sm:p-7 shadow-xs hover:shadow-[0_18px_36px_-10px_rgba(14,165,233,0.2)] dark:hover:shadow-[0_18px_36px_-10px_rgba(6,182,212,0.2)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-display font-black text-slate-200 dark:text-navy-800 group-hover:text-aqua-500/30 transition-colors">
                      {step.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-aqua-500/20 via-cyan-500/15 to-transparent text-aqua-600 dark:text-cyan-400 flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white mb-2 group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-navy-800/80">
                  <span className="text-[10px] font-bold text-aqua-600 dark:text-cyan-400 uppercase tracking-wider">
                    {step.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2.5 py-3.5 px-8 rounded-2xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-extrabold text-sm shadow-lg shadow-aqua-600/25 transition-all duration-200 active:scale-95"
          >
            <span>Book a Technician Visit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <WaterWave
        position="bottom"
        height={60}
        showCrestHighlight={true}
        className="text-slate-50 dark:text-navy-950 mt-16"
      />
    </section>
  );
};
