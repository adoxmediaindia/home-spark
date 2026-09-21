"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PhoneCall,
  MessageCircle,
  Menu,
  X,
  ShieldCheck,
  CalendarCheck,
  UserCheck,
  LayoutDashboard,
  MapPin,
  Clock,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";
import { isDemoModeEnabled } from "@/lib/demo/demoConfig";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { openPhoneModal, config } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDemo = isDemoModeEnabled();


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "RO Products", href: "/products" },
    { label: "Track Service", href: "/track" },
    { label: "Certificates", href: "/certificates" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="w-full overflow-hidden bg-slate-900 dark:bg-navy-950 text-slate-300 text-xs py-2 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          {/* Factual Information Badges */}
          <div className="flex items-center gap-3 sm:gap-6 text-[11px] sm:text-xs min-w-0">
            <span className="flex items-center gap-1.5 text-cyan-300 font-medium truncate">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              <span className="truncate">ISO 9001:2015 Certified System</span>
            </span>
            <span className="hidden sm:flex items-center gap-1.5 text-slate-300 flex-shrink-0">
              <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
              <span>Dwarka Sector 19, Delhi</span>
            </span>
          </div>

          {/* Quick Staff / Operations shortcuts (desktop only - accessible via mobile menu on mobile) */}
          <div className="hidden md:flex items-center gap-3 text-[11px] sm:text-xs flex-shrink-0">
            <Link
              href="/technician"
              className="flex items-center gap-1 text-slate-300 hover:text-cyan-300 transition-colors px-2 py-0.5 rounded-md hover:bg-slate-800"
            >
              <UserCheck className="w-3 h-3 text-cyan-400" />
              <span>Technician Panel{isDemo && <span className="text-[9px] text-slate-400 ml-1">[Demo]</span>}</span>
            </Link>
            <span className="text-slate-700">|</span>
            <Link
              href="/admin"
              className="flex items-center gap-1 text-slate-300 hover:text-cyan-300 transition-colors px-2 py-0.5 rounded-md hover:bg-slate-800"
            >
              <LayoutDashboard className="w-3 h-3 text-aqua-400" />
              <span>Admin Desk{isDemo && <span className="text-[9px] text-slate-400 ml-1">[Demo]</span>}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Frosted Navigation Bar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 dark:bg-[#050b14]/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(14,165,233,0.12)] border-b border-aqua-200/60 dark:border-cyan-500/20 py-3"
            : "bg-white/65 dark:bg-[#050b14]/65 backdrop-blur-md border-b border-white/50 dark:border-navy-800/50 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <BrandLogo size="md" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-aqua-600 dark:text-cyan-400 bg-aqua-50/80 dark:bg-navy-800 shadow-sm"
                      : "text-slate-700 dark:text-slate-300 hover:text-aqua-600 dark:hover:text-cyan-300 hover:bg-slate-100/70 dark:hover:bg-navy-800/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <ThemeToggle />

            {/* Separate Phone Call Button */}
            <button
              type="button"
              onClick={openPhoneModal}
              className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl border border-aqua-200 dark:border-navy-700 bg-aqua-50/60 dark:bg-navy-800 text-slate-800 dark:text-slate-200 hover:bg-aqua-100/70 dark:hover:bg-navy-700 transition-colors text-xs font-bold"
              aria-label="Contact Helpline"
            >
              <PhoneCall className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
              <span>Contact Us</span>
            </button>

            {/* Separate WhatsApp Button */}
            <a
              href={getWhatsAppLink(config.whatsapp.serviceMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition-colors text-xs font-bold"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
              <span>WhatsApp</span>
            </a>

            {/* Primary Book Service CTA */}
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white text-xs font-extrabold shadow-md shadow-aqua-600/25 hover:shadow-aqua-600/40 transition-all duration-200 active:scale-95"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>Book Service</span>
            </Link>
          </div>

          {/* Mobile & Tablet Actions: Theme + Hamburger (visible under lg: 1024px) */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200/80 dark:border-navy-800 bg-white/95 dark:bg-navy-900/95 backdrop-blur-xl px-4 pt-4 pb-6 shadow-2xl animate-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-1 mb-4">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-aqua-600 dark:text-cyan-400 bg-aqua-50 dark:bg-navy-800"
                        : "text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-navy-800/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-navy-800">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openPhoneModal();
                }}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-slate-100 dark:bg-navy-800 text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                <PhoneCall className="w-4 h-4 text-aqua-600 dark:text-cyan-400" />
                <span>Contact Info</span>
              </button>

              <a
                href={getWhatsAppLink(config.whatsapp.serviceMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-xs font-bold text-emerald-700 dark:text-emerald-400"
              >
                <MessageCircle className="w-4 h-4 fill-current text-[#25D366]" />
                <span>WhatsApp</span>
              </a>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 flex items-center justify-around text-xs text-slate-500">
              <Link href="/technician" className="flex items-center gap-1.5 hover:text-aqua-600 py-1">
                <UserCheck className="w-3.5 h-3.5 text-aqua-500" />
                <span>Technician Panel{isDemo ? " [Demo]" : ""}</span>
              </Link>
              <span>•</span>
              <Link href="/admin" className="flex items-center gap-1.5 hover:text-aqua-600 py-1">
                <LayoutDashboard className="w-3.5 h-3.5 text-cyan-500" />
                <span>Admin{isDemo ? " [Demo]" : ""}</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
