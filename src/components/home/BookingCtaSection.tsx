"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CalendarCheck,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  Clock,
  ShieldCheck,
  MapPin,
  Search,
  ArrowRight,
  AlertCircle,
  Mail,
  Droplets,
} from "lucide-react";
import confetti from "canvas-confetti";
import { useApp } from "@/context/AppContext";
import { ServiceCategory } from "@/types";
import { getWhatsAppLink } from "@/config/business.config";
import { LiquidBackground } from "@/components/water/LiquidBackground";
import { WaterDroplets } from "@/components/water/WaterDroplets";
import { WaterWave } from "@/components/water/WaterWave";

export const BookingCtaSection: React.FC<{ defaultService?: ServiceCategory }> = ({
  defaultService,
}) => {
  const { createServiceRequest, openPhoneModal, config, addToast } = useApp();

  // Form State
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("Dwarka");
  const [serviceType, setServiceType] = useState<ServiceCategory>(defaultService || "RO Repair");
  const [purifierBrand, setPurifierBrand] = useState("Kent");
  const [preferredDate, setPreferredDate] = useState("Earliest Available");
  const [preferredTime, setPreferredTime] = useState("Morning (09:00 AM - 12:00 PM)");
  const [message, setMessage] = useState("");

  // Validation & Submission State
  const [phoneError, setPhoneError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedRequestId, setConfirmedRequestId] = useState<string | null>(null);

  const serviceOptions: ServiceCategory[] = [
    "RO Repair",
    "RO Servicing",
    "RO Installation",
    "Filter Replacement",
    "AMC Plans",
    "General Inspection",
    "Water Quality Testing",
  ];

  const brandOptions = [
    "Kent",
    "Aquaguard / Eureka Forbes",
    "Pureit (HUL)",
    "Livpure",
    "Havells",
    "Blue Star",
    "AO Smith",
    "Other / Assembled System",
  ];

  const timeSlots = [
    "Morning (09:00 AM - 12:00 PM)",
    "Afternoon (12:00 PM - 03:00 PM)",
    "Evening (03:00 PM - 07:00 PM)",
  ];

  const validatePhone = (input: string) => {
    const digitsOnly = input.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
      setPhoneError("Please enter a valid 10-digit Indian mobile number");
      return false;
    }
    if (!["6", "7", "8", "9"].includes(digitsOnly[0])) {
      setPhoneError("Indian mobile number must start with 6, 7, 8, or 9");
      return false;
    }
    setPhoneError("");
    return true;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPhone(val);
    if (val.length > 0) {
      validatePhone(val);
    } else {
      setPhoneError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validatePhone(phone)) {
      addToast({
        type: "error",
        title: "Invalid Mobile Number",
        message: "Please enter a valid 10-digit Indian mobile number.",
      });
      return;
    }

    if (!customerName.trim() || !address.trim()) {
      addToast({
        type: "warning",
        title: "Required Fields",
        message: "Please provide your name and address.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const newId = await createServiceRequest({
        customerName: customerName.trim(),
        phone: phone.replace(/\D/g, ""),
        email: email.trim() || undefined,
        address: address.trim(),
        area: area || "Dwarka",
        serviceType,
        purifierBrand,
        preferredDate,
        preferredTime,
        problemDescription: message.trim() || "Doorstep service requested via website",
      });

      setConfirmedRequestId(newId);

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#0284c7", "#0ea5e9", "#06b6d4", "#38bdf8"],
        });
      } catch (err) {
        // Non-critical
      }
    } catch (err) {
      addToast({
        type: "error",
        title: "Booking Error",
        message: "Something went wrong logging your request. Please email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setConfirmedRequestId(null);
    setCustomerName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setMessage("");
  };

  return (
    <section id="book-service" className="relative py-24 bg-gradient-to-b from-white via-sky-50/50 to-white dark:from-navy-900 dark:via-[#071324] dark:to-navy-950 overflow-hidden">
      <LiquidBackground variant="aurora" />
      <WaterDroplets
        droplets={[
          { top: "14%", left: "7%", size: 10, delay: "0.5s", duration: "7.5s", opacity: 0.7 },
          { top: "40%", left: "93%", size: 12, delay: "1.8s", duration: "8s", opacity: 0.65, hideOnMobile: true },
          { top: "80%", left: "5%", size: 8, delay: "2.5s", duration: "6.5s", opacity: 0.7, hideOnMobile: true },
        ]}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-aqua-100/90 dark:bg-navy-800 text-aqua-900 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3.5 border border-aqua-200/80 dark:border-navy-700 shadow-xs">
            <Droplets className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
            <span>Doorstep Service Desk</span>
          </div>
          <h2 className="text-3.5xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Schedule an RO Technician Visit
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2.5 max-w-lg mx-auto leading-relaxed">
            Technician visit coordinated across Delhi NCR. Doorstep inspection and quotation prior
            to service.
          </p>
        </div>

        {/* Confirmation Screen */}
        {confirmedRequestId ? (
          <div className="rounded-3xl bg-gradient-to-b from-aqua-50/90 to-white dark:from-navy-800/90 dark:to-navy-900 border border-aqua-200 dark:border-navy-700 p-8 sm:p-12 shadow-2xl text-center animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-lg ring-8 ring-emerald-500/10">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-bold mb-3">
              <span>Service Request Received</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-2">
              Your service request has been logged
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto mb-6">
              Our service desk will review your details and contact you to confirm the schedule.
            </p>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-white dark:bg-navy-950 border border-aqua-200 dark:border-navy-800 mb-8 shadow-sm">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                Service Request Ticket ID
              </div>
              <div className="text-2xl sm:text-3xl font-mono font-black text-aqua-600 dark:text-cyan-400 mt-1">
                {confirmedRequestId}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Keep this Request ID to track status on the Track Service page
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
              <Link
                href={`/track?id=${confirmedRequestId}`}
                className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white text-xs font-bold shadow-md shadow-aqua-600/25 hover:from-aqua-500 hover:to-cyan-500 transition-all active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Track Request Live</span>
              </Link>

              <button
                type="button"
                onClick={openPhoneModal}
                className="inline-flex items-center gap-2 py-3 px-6 rounded-xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800 text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-50 dark:hover:bg-navy-700 transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-aqua-600 dark:text-cyan-400" />
                <span>Contact Desk</span>
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={handleBookAnother}
                className="text-xs text-slate-500 hover:text-aqua-600 dark:hover:text-cyan-400 underline font-medium"
              >
                Book another service request
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-[2.5rem] water-glass-card p-6 sm:p-10 shadow-[0_20px_50px_-15px_rgba(14,165,233,0.18)] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.7)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                />
              </div>

              {/* Mobile Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Mobile Number (10 Digits) *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-xs font-bold text-slate-400">
                    +91
                  </div>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={phone}
                    onChange={handlePhoneChange}
                    className={`w-full pl-12 pr-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border ${
                      phoneError
                        ? "border-rose-500 focus:ring-rose-500"
                        : "border-slate-200 dark:border-navy-700 focus:ring-aqua-500"
                    } text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all shadow-xs font-mono`}
                  />
                </div>
                {phoneError && (
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-rose-500">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{phoneError}</span>
                  </div>
                )}
              </div>

              {/* Service Type Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Required Service *
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as ServiceCategory)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                >
                  {serviceOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Purifier Brand */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Purifier Brand / Model
                </label>
                <select
                  value={purifierBrand}
                  onChange={(e) => setPurifierBrand(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                >
                  {brandOptions.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>
              </div>

              {/* Preferred Date */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Preferred Timing
                </label>
                <select
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                >
                  <option>Earliest Available</option>
                  <option>Today</option>
                  <option>Tomorrow</option>
                  <option>Weekend</option>
                </select>
              </div>

              {/* Preferred Time Slot */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Preferred Slot
                </label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              {/* Full Address */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Service Address & Landmark in Delhi *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flat number, apartment, sector/locality in Delhi"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                />
              </div>

              {/* Problem Description */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-2">
                  Describe the Issue (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe your water issue, taste change, leakage, or filter replacement requirement..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-aqua-500 transition-all shadow-xs"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-navy-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Service quote provided after technician inspection on-site.
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-8 rounded-2xl bg-gradient-to-r from-aqua-600 via-aqua-500 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-extrabold text-sm shadow-lg shadow-aqua-600/25 transition-all active:scale-95 disabled:opacity-50"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{isSubmitting ? "Logging Request..." : "Submit Service Request"}</span>
              </button>
            </div>
          </form>
        )}
      </div>

      <WaterWave
        position="bottom"
        height={60}
        showCrestHighlight={true}
        className="text-slate-50 dark:text-[#060e1a] mt-16"
      />
    </section>
  );
};
