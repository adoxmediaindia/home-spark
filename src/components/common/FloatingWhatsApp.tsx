"use client";

import React, { useState } from "react";
import { MessageCircle, X, ChevronRight, Wrench, ShoppingBag, ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";

export const FloatingWhatsApp: React.FC = () => {
  const { config } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const quickPrompts = [
    {
      title: "Book RO Repair / Service",
      message: config.whatsapp.serviceMessage,
      icon: Wrench,
    },
    {
      title: "Enquire About RO Purifiers",
      message: config.whatsapp.productMessage,
      icon: ShoppingBag,
    },
    {
      title: "Annual AMC Plan Details",
      message: config.whatsapp.amcMessage,
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="hidden md:flex fixed bottom-6 right-5 z-40 flex-col items-end">
      {/* Expanded Quick Options Menu */}
      {isOpen && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] bg-white dark:bg-navy-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#25D366] text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 fill-current" />
                </div>
                <div>
                  <div className="font-bold text-sm leading-tight">Home Spark Support</div>
                  <div className="text-[11px] text-white/90">Official WhatsApp Desk</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-black/10 transition-colors"
                aria-label="Close WhatsApp menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick options list */}
          <div className="p-3 space-y-2 bg-slate-50/50 dark:bg-navy-950/40">
            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 px-2 uppercase tracking-wider">
              Select inquiry:
            </div>
            {quickPrompts.map((item, idx) => {
              const Icon = item.icon;
              return (
                <a
                  key={idx}
                  href={getWhatsAppLink(item.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white dark:bg-navy-900 hover:bg-aqua-50/70 dark:hover:bg-navy-800 border border-slate-100 dark:border-navy-800 transition-colors group shadow-sm"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-aqua-100 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {item.title}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-aqua-600 transition-colors" />
                </a>
              );
            })}
          </div>

          {/* Direct Chat Footer */}
          <div className="p-3 bg-white dark:bg-navy-900 border-t border-slate-100 dark:border-navy-800">
            <a
              href={getWhatsAppLink(config.whatsapp.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors shadow-sm"
              onClick={() => setIsOpen(false)}
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Direct WhatsApp Chat</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Circular Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp conversation"
        className="relative group flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-xl shadow-emerald-600/30 hover:shadow-emerald-600/50 transition-all duration-300 hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
      >
        {/* Pulsing ring */}
        {!isOpen && (
          <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-40 animate-ping pointer-events-none" />
        )}

        {isOpen ? (
          <X className="w-6 h-6 animate-in spin-in-90 duration-200" />
        ) : (
          <MessageCircle className="w-7 h-7 fill-current" />
        )}

        {/* Hover pill on desktop */}
        {!isOpen && (
          <span className="hidden md:block absolute right-16 px-3 py-1.5 rounded-xl bg-slate-900/90 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
            Chat on WhatsApp
          </span>
        )}
      </button>
    </div>
  );
};
