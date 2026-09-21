"use client";

import React from "react";
import Link from "next/link";
import {
  Wrench,
  ShieldCheck,
  Maximize2,
  Layers,
  Award,
  Droplets,
  ChevronRight,
} from "lucide-react";
import { ServiceCategory } from "@/types";

interface QuickAction {
  title: ServiceCategory;
  price: string;
  tagline: string;
  icon: React.ElementType;
  href: string;
}

export const QuickServiceBar: React.FC = () => {
  const actions: QuickAction[] = [
    {
      title: "RO Repair",
      price: "Quote on Inspection",
      tagline: "Motor, leaks, power fix",
      icon: Wrench,
      href: "/booking?service=RO+Repair",
    },
    {
      title: "RO Servicing",
      price: "Price on Request",
      tagline: "Sanitize & system tune-up",
      icon: ShieldCheck,
      href: "/booking?service=RO+Servicing",
    },
    {
      title: "RO Installation",
      price: "Quote on Request",
      tagline: "Wall mount & plumbing",
      icon: Maximize2,
      href: "/booking?service=RO+Installation",
    },
    {
      title: "Filter Replacement",
      price: "Model Dependent",
      tagline: "Sediment, Carbon & RO",
      icon: Layers,
      href: "/booking?service=Filter+Replacement",
    },
    {
      title: "AMC Plans",
      price: "Annual Coverage",
      tagline: "Scheduled maintenance",
      icon: Award,
      href: "/booking?service=AMC+Plans",
    },
    {
      title: "Water Quality Testing",
      price: "Complimentary Test",
      tagline: "Digital TDS meter check",
      icon: Droplets,
      href: "/booking?service=Water+Quality+Testing",
    },
  ];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="water-glass-card rounded-[2rem] p-4 sm:p-6 shadow-[0_15px_35px_-10px_rgba(14,165,233,0.15)] dark:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between mb-4 px-2">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 animate-pulse" />
              <span>Service Inquiries & Booking</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select your requirement for a technician visit
            </p>
          </div>
          <Link
            href="/services"
            className="text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
          >
            <span>All Services</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {actions.map((act, idx) => {
            const Icon = act.icon;
            return (
              <Link
                key={idx}
                href={act.href}
                className="group relative p-3.5 rounded-2xl bg-slate-50/70 dark:bg-navy-950/60 hover:bg-white dark:hover:bg-navy-900 border border-slate-100 dark:border-navy-800 hover:border-aqua-300 dark:hover:border-cyan-500/40 transition-all duration-200 hover:-translate-y-1 shadow-2xs hover:shadow-water-sm flex flex-col justify-between"
              >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-aqua-500/15 to-cyan-500/10 dark:from-navy-800 dark:to-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center mb-2 shadow-xs group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors">
                    {act.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                    {act.tagline}
                  </div>
                  <div className="text-[11px] font-bold text-aqua-700 dark:text-cyan-400 mt-1.5 truncate">
                    {act.price}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
