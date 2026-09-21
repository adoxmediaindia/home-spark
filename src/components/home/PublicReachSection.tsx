"use client";

import React from "react";
import {
  Activity,
  Layers,
  MapPin,
  ShieldCheck,
  Info,
  CalendarCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export const PublicReachSection: React.FC = () => {
  const { metricsSummary, config } = useApp();

  const metrics = [
    {
      id: "active-queue",
      label: "Demo System Requests",
      value: String(metricsSummary.totalRequests),
      suffix: " in Demo State",
      description: "Service requests logged in local demonstration storage.",
      icon: CalendarCheck,
    },
    {
      id: "service-coverage",
      label: "Service Categories",
      value: "7",
      suffix: " Offerings",
      description: "Repair, servicing, installation, filter change, AMC, inspection, testing.",
      icon: Layers,
    },
    {
      id: "hub-base",
      label: "Operations Base",
      value: "Dwarka",
      suffix: " Sector 19",
      description: "Centralized location near Bihar Sadan for Delhi NCR dispatch.",
      icon: MapPin,
    },
    {
      id: "quality-system",
      label: "Quality Framework",
      value: "ISO",
      suffix: " 9001:2015",
      description: "Quality management procedures applicable to servicing.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-20 bg-slate-900 dark:bg-navy-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>Operational Structure</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Service Capabilities & Coverage
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Structured operational framework supporting residential and commercial water
            purification.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                className="p-6 rounded-3xl bg-slate-800/80 dark:bg-navy-900/80 border border-slate-700/80 dark:border-navy-800 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-aqua-500/20 text-cyan-400 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-display font-black text-white font-mono tracking-tight flex items-baseline gap-1">
                    <span>{m.value}</span>
                    <span className="text-xs font-sans font-bold text-cyan-400">{m.suffix}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-200 mt-1">{m.label}</div>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">{m.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Data Architecture Transparency Notice */}
        <div className="mt-10 max-w-xl mx-auto p-3.5 rounded-2xl bg-slate-800/50 border border-slate-700/60 text-center flex items-center justify-center gap-2 text-xs text-slate-400">
          <Info className="w-4 h-4 text-aqua-400 flex-shrink-0" />
          <span>
            {config.metricsNotice}
          </span>
        </div>
      </div>
    </section>
  );
};
