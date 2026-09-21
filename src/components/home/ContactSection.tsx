"use client";

import React, { useState } from "react";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  Info,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { getPhoneCallLink, getWhatsAppLink } from "@/config/business.config";

export const ContactSection: React.FC = () => {
  const { config, openPhoneModal, addLead, addToast } = useApp();

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactPhone || contactPhone.length < 10) {
      addToast({
        type: "warning",
        title: "Valid Phone Required",
        message: "Please enter a valid 10-digit phone number.",
      });
      return;
    }

    addLead({
      name: contactName || "Web Visitor",
      phone: contactPhone,
      interest: "General Contact / Consultation Inquiry",
      source: "Contact Form",
      status: "New",
      notes: contactMessage || "Inquired via Contact section.",
    });

    setSubmitted(true);
    addToast({
      type: "success",
      title: "Message Sent",
      message: "Thank you. Our team will contact you shortly.",
    });
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 dark:bg-navy-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Operational Base</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Contact Home Spark
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
            Located in Dwarka Sector 19, Delhi. Reach out for service scheduling, filter replacement
            inquiries, or water purification consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Address Card */}
              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-navy-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center mb-3">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Office / Service Address
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                    {config.address.street}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {config.address.landmark}, {config.address.city}, {config.address.pincode}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800">
                  <a
                    href={config.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>View Map Directions</span>
                  </a>
                </div>
              </div>

              {/* Contact Helpline Card */}
              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-navy-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-aqua-50 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Official Email Contact
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-1 break-all">
                    {config.email.primary}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Phone status: {config.phone.isConfigured ? config.phone.display : "Setup in progress"}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={openPhoneModal}
                    className="text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
                  >
                    Helpline Details
                  </button>
                  <span className="text-slate-300">|</span>
                  <a
                    href={`mailto:${config.email.primary}?subject=Home%20Spark%20Inquiry`}
                    className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    Email Desk
                  </a>
                </div>
              </div>
            </div>

            {/* Location Notice Box */}
            <div className="flex-1 min-h-[200px] rounded-3xl bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 p-6 flex flex-col justify-center text-center">
              <div className="max-w-sm mx-auto space-y-2">
                <div className="w-12 h-12 mx-auto rounded-full bg-aqua-500/20 text-aqua-600 dark:text-cyan-400 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">
                  Dwarka Sector 19 Operational Base
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {config.address.fullAddress}
                </p>
                <div className="pt-2">
                  <a
                    href={config.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-white dark:bg-navy-800 hover:bg-slate-50 dark:hover:bg-navy-700 border border-slate-300 dark:border-navy-700 text-xs font-bold text-slate-800 dark:text-white transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                    <span>Open in Map</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/80 dark:border-navy-800 p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Inquiry Logged
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                  Thank you for reaching out to Home Spark. A service representative will contact
                  you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs text-aqua-600 dark:text-cyan-400 underline font-bold"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <h3 className="text-lg font-display font-bold text-slate-900 dark:text-white">
                    Send Direct Inquiry
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Have questions about water testing, commercial purifiers, or service requests?
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, ""))}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Inquiry / Requirement
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your purifier brand, service requirement, or questions..."
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md shadow-aqua-600/25 transition-all active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}

            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-navy-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Clock className="w-4 h-4 text-aqua-600 dark:text-cyan-400 flex-shrink-0" />
              <span>Operating Hours: {config.operatingHours.days} ({config.operatingHours.timing})</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
