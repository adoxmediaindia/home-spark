"use client";

import React, { useEffect } from "react";
import { X, PhoneCall, MessageCircle, Clock, MapPin, Mail, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getPhoneCallLink, getWhatsAppLink } from "@/config/business.config";

export const PhoneModal: React.FC = () => {
  const { isPhoneModalOpen, closePhoneModal, config } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhoneModal();
    };
    if (isPhoneModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPhoneModalOpen, closePhoneModal]);

  if (!isPhoneModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="phone-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={closePhoneModal}
    >
      <div
        className="relative w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-aqua-100 dark:border-navy-800 animate-in zoom-in-95 duration-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-aqua-600 via-cyan-400 to-sky-500" />

        <button
          type="button"
          onClick={closePhoneModal}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-tr from-aqua-500/20 to-cyan-500/20 flex items-center justify-center text-aqua-600 dark:text-cyan-400 ring-4 ring-aqua-500/10">
            <PhoneCall className="w-7 h-7" />
          </div>
          <h2
            id="phone-modal-title"
            className="text-2xl font-display font-extrabold text-slate-900 dark:text-white"
          >
            Connect with Home Spark
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dwarka Sector 19, Delhi • RO Sales & Services
          </p>
        </div>

        {/* Configuration Status Notice */}
        {!config.phone.isConfigured ? (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-2xl p-4 mb-6">
            <div className="flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-300">
              <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold">Official Phone Line Setup in Progress</div>
                <div className="text-[11px] text-amber-800 dark:text-amber-400 mt-0.5 leading-relaxed">
                  The primary telephone number is marked as{" "}
                  <code className="bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded font-mono">
                    PHONE_NUMBER_TO_BE_CONFIGURED
                  </code>
                  . Please email us directly or request a callback through the service booking form.
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-aqua-50/70 dark:bg-navy-800/80 border border-aqua-200/80 dark:border-navy-700 rounded-2xl p-4 mb-6 text-center">
            <div className="text-xs font-semibold text-aqua-700 dark:text-cyan-400 uppercase tracking-wider">
              Direct Helpline
            </div>
            <div className="text-2xl font-mono font-bold text-slate-900 dark:text-white mt-0.5">
              {config.phone.display}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <a
            href={`mailto:${config.email.primary}?subject=Home%20Spark%20Service%20Inquiry`}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-semibold shadow-lg shadow-aqua-600/25 transition-all duration-200 active:scale-[0.98]"
          >
            <Mail className="w-5 h-5" />
            <span>Email Us ({config.email.primary})</span>
          </a>

          {config.whatsapp.isConfigured ? (
            <a
              href={getWhatsAppLink(config.whatsapp.serviceMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold shadow-lg transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Chat on WhatsApp</span>
            </a>
          ) : (
            <div className="text-center text-[11px] text-slate-400 italic">
              WhatsApp line will activate once official number is configured
            </div>
          )}
        </div>

        {/* Operating Hours & Address Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-navy-800 space-y-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
            <span>{config.operatingHours.days} • {config.operatingHours.timing}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
            <span>{config.address.street}, {config.address.landmark}, {config.address.city}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
