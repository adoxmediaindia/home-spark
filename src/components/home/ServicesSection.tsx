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
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { servicesList } from "@/data/servicesData";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";
import { LiquidBackground } from "@/components/water/LiquidBackground";
import { WaterDroplets } from "@/components/water/WaterDroplets";
import { WaterWave } from "@/components/water/WaterWave";

export const ServicesSection: React.FC = () => {
  const { config } = useApp();

  const iconMap: Record<string, React.ElementType> = {
    Wrench,
    ShieldCheck,
    Maximize2,
    Layers,
    Award,
    Droplets,
  };

  return (
    <section id="services" className="relative py-24 bg-slate-50/80 dark:bg-navy-950/60 overflow-hidden">
      {/* Subtle Liquid Caustics & Micro-droplets */}
      <LiquidBackground variant="deep" />
      <WaterDroplets
        droplets={[
          { top: "10%", left: "8%", size: 8, delay: "0.5s", duration: "7s", opacity: 0.65 },
          { top: "30%", left: "92%", size: 12, delay: "2.1s", duration: "8s", opacity: 0.7, hideOnMobile: true },
          { top: "75%", left: "5%", size: 10, delay: "1.4s", duration: "6.5s", opacity: 0.6, hideOnMobile: true },
        ]}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aqua-100/90 dark:bg-navy-800/90 text-aqua-900 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3.5 border border-aqua-200/80 dark:border-navy-700 shadow-xs">
            <Droplets className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
            <span>Water Purification Services</span>
          </div>
          <h2 className="text-3.5xl sm:text-4xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Comprehensive RO Services & Maintenance
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3.5 leading-relaxed max-w-2xl mx-auto">
            From motor troubleshooting to scheduled membrane servicing, our technicians support
            water purification systems across Delhi NCR.
          </p>
        </div>

        {/* Floating Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service) => {
            const Icon = iconMap[service.iconName] || Wrench;
            const whatsappMsg = `Hello Home Spark, I would like to book or enquire about "${service.title}" at my address.`;

            return (
              <div
                key={service.id}
                className="group relative rounded-3xl water-glass-card p-6 sm:p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(14,165,233,0.22)] dark:hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.25)] flex flex-col justify-between"
              >
                {/* Expanding Concentric Water Ripple beneath hovered card */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-48 h-10 bg-cyan-400/20 dark:bg-cyan-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 group-hover:scale-125 transition-all duration-500 pointer-events-none" />

                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-tr from-aqua-500/20 via-cyan-500/15 to-transparent text-aqua-600 dark:text-cyan-400 flex items-center justify-center ring-1 ring-aqua-500/30 group-hover:scale-110 group-hover:ring-aqua-500/50 transition-all duration-300 shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        Pricing
                      </span>
                      <span className="text-xs font-extrabold text-aqua-600 dark:text-cyan-400">
                        {service.estimatedPrice}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white group-hover:text-aqua-600 dark:group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-navy-800">
                    {service.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Action Controls */}
                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-navy-800 flex items-center gap-2.5">
                  <Link
                    href={`/booking?service=${encodeURIComponent(service.title)}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-aqua-600/20 text-center transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={getWhatsAppLink(whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 text-xs font-bold transition-all flex items-center gap-1 shadow-2xs"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#25D366] flex-shrink-0" />
                    <span className="hidden xs:inline">Inquire</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Undulating Wave leading smoothly into the RO Products section */}
      <WaterWave
        position="bottom"
        height={60}
        showCrestHighlight={true}
        className="text-white dark:text-navy-900 mt-16"
      />
    </section>
  );
};
