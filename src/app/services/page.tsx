"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Wrench,
  ShieldCheck,
  Maximize2,
  Layers,
  Award,
  Droplets,
  CheckCircle2,
  Clock,
  Shield,
  ArrowRight,
  MessageCircle,
  HelpCircle,
  PhoneCall,
} from "lucide-react";
import { servicesList } from "@/data/servicesData";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";

export const dynamic = "force-dynamic";

export default function ServicesPage() {
  const { openPhoneModal, config } = useApp();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const iconMap: Record<string, React.ElementType> = {
    Wrench,
    ShieldCheck,
    Maximize2,
    Layers,
    Award,
    Droplets,
  };

  const faqs = [
    {
      q: "How does Home Spark coordinate service visits across Delhi NCR?",
      a: "Our dispatch units operate directly out of our Dwarka Sector 19 hub. For emergency leakage and scheduled service visits, we coordinate prompt doorstep response across Dwarka, Janakpuri, Uttam Nagar, Palam, and nearby sectors.",
    },
    {
      q: "Do you provide service and genuine spare parts for all RO brands?",
      a: "Yes. Our technicians are multi-brand trained and carry authentic replacement spares for Kent, Aquaguard, Pureit, Livpure, Havells, Blue Star, AO Smith, and assembled RO systems.",
    },
    {
      q: "How often should I change my RO purifier filters?",
      a: "In Delhi NCR groundwater and high-TDS areas, the outer spun pre-filter should be replaced every 3 months. Internal sediment and pre-carbon cartridges should be replaced every 6 to 9 months, and the main RO membrane every 12 to 24 months depending on incoming water TDS.",
    },
    {
      q: "What is included in the Home Spark RO Annual Maintenance Contract (AMC)?",
      a: "Our comprehensive AMC covers 3 periodic preventive services, unlimited breakdown visits, complete set of replacement cartridges (Sediment, Carbon & RO Membrane), and electronic parts protection with zero additional labor fees.",
    },
  ];

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Droplets className="w-3.5 h-3.5" />
            <span>Complete Engineering Care</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            RO Purifier Services & Annual Maintenance
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            Professional doorstep service with digital TDS meter testing, quality replacement
            spares, and transparent quotes on inspection across Delhi NCR.
          </p>
        </div>

        {/* Deep Dive Service Cards */}
        <div className="space-y-12 mb-20">
          {servicesList.map((srv, idx) => {
            const Icon = iconMap[srv.iconName] || Wrench;
            const isReversed = idx % 2 !== 0;

            return (
              <div
                key={srv.id}
                id={srv.id}
                className={`rounded-3xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/80 dark:border-navy-800 p-6 sm:p-10 shadow-sm flex flex-col ${
                  isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                } gap-8 items-center`}
              >
                {/* Visual / Highlight Box */}
                <div className="w-full lg:w-5/12 space-y-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-aqua-600 to-cyan-500 text-white flex items-center justify-center shadow-lg shadow-aqua-600/25">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-aqua-600 dark:text-cyan-400">
                      Service Category
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white mt-1">
                      {srv.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {srv.tagline}
                    </p>
                  </div>

                  {/* Price & Duration Badge */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <div className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs font-mono font-bold text-slate-900 dark:text-white">
                      Pricing:{" "}
                      <span className="text-aqua-600 dark:text-cyan-400 font-extrabold text-sm">
                        {srv.estimatedPrice}
                      </span>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                      <span>{srv.duration}</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5" />
                      <span>{srv.warranty}</span>
                    </div>
                  </div>
                </div>

                {/* Details Column */}
                <div className="w-full lg:w-7/12 space-y-6">
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {srv.description}
                  </p>

                  {/* What is Included */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                      What&apos;s Included:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {srv.includes.map((inc, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 p-2.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-100 dark:border-navy-800 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Interval */}
                  <div className="text-xs text-slate-500 dark:text-slate-400 bg-aqua-50/50 dark:bg-navy-900/60 p-3 rounded-xl border border-aqua-100 dark:border-navy-800">
                    <strong className="text-slate-800 dark:text-slate-200">
                      Recommended Interval:{" "}
                    </strong>
                    {srv.recommendedInterval}
                  </div>

                  {/* Booking & WhatsApp CTAs */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      href={`/booking?service=${encodeURIComponent(srv.title)}`}
                      className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-aqua-600/25 transition-all active:scale-95"
                    >
                      <span>Book {srv.title} Visit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={getWhatsAppLink(
                        `Hello Home Spark, I would like to book "${srv.title}" at my address in Delhi NCR.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 py-3 px-5 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
                      <span>WhatsApp Inquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQs Section */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Clear answers to your water purifier service and repair queries
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left p-4 flex items-center justify-between gap-4 text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-aqua-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <span className="text-base font-light">{activeFaq === idx ? "−" : "+"}</span>
                </button>
                {activeFaq === idx && (
                  <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/40 dark:border-navy-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Helpline Banner */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-aqua-600 to-cyan-700 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-aqua-200">
              Immediate Assistance
            </div>
            <h3 className="text-2xl font-display font-bold">
              Experiencing water leakage or purifier motor breakdown?
            </h3>
            <p className="text-xs text-aqua-100 max-w-lg">
              Call our Dwarka emergency dispatch coordinator directly for priority same-day service.
            </p>
          </div>
          <button
            type="button"
            onClick={openPhoneModal}
            className="py-3 px-6 rounded-2xl bg-white hover:bg-slate-50 text-aqua-950 font-extrabold text-xs shadow-lg transition-all active:scale-95 flex items-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-aqua-600" />
            <span>Call Helpline ({config.phone.display})</span>
          </button>
        </div>
      </div>
    </div>
  );
}
