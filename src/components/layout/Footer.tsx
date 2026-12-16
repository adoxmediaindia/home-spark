"use client";

import React from "react";
import Link from "next/link";
import {
  PhoneCall,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { useApp } from "@/context/AppContext";
import { getWhatsAppLink } from "@/config/business.config";
import { isDemoModeEnabled } from "@/lib/demo/demoConfig";

export const Footer: React.FC = () => {
  const { config, openPhoneModal } = useApp();
  const isDemo = isDemoModeEnabled();


  return (
    <footer className="bg-slate-900 dark:bg-navy-950 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      {/* Background aquatic light glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-aqua-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo size="md" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Home Spark delivers professional RO water purifier sales, installation, repair, and
              maintenance services based out of Dwarka Sector 19, Delhi.
            </p>

            {/* Direct Contact Cards */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <MapPin className="w-4 h-4 text-aqua-400 flex-shrink-0 mt-0.5" />
                <span>
                  {config.address.street}, {config.address.landmark}, {config.address.city},{" "}
                  {config.address.pincode}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Mail className="w-4 h-4 text-aqua-400 flex-shrink-0" />
                <a
                  href={`mailto:${config.email.primary}`}
                  className="hover:text-cyan-400 transition-colors"
                >
                  {config.email.primary}
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-aqua-400 flex-shrink-0" />
                <span>{config.operatingHours.days} • {config.operatingHours.timing}</span>
              </div>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={openPhoneModal}
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold border border-slate-700 transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5 text-aqua-400" />
                <span>
                  {config.phone.isConfigured ? config.phone.display : "Helpline Status"}
                </span>
              </button>

              <a
                href={getWhatsAppLink(config.whatsapp.defaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 text-xs font-semibold border border-emerald-800/80 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-current text-[#25D366]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          {/* Column 2: Water Purifier Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              RO Services
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/services#ro-repair" className="hover:text-cyan-400 transition-colors">
                  RO Repair & Diagnostics
                </Link>
              </li>
              <li>
                <Link href="/services#ro-servicing" className="hover:text-cyan-400 transition-colors">
                  RO Servicing & Tune-up
                </Link>
              </li>
              <li>
                <Link href="/services#ro-installation" className="hover:text-cyan-400 transition-colors">
                  RO Installation & Uninstallation
                </Link>
              </li>
              <li>
                <Link href="/services#filter-replacement" className="hover:text-cyan-400 transition-colors">
                  Filter & Membrane Replacement
                </Link>
              </li>
              <li>
                <Link href="/services#amc-plans" className="hover:text-cyan-400 transition-colors">
                  Annual Maintenance (AMC) Plans
                </Link>
              </li>
              <li>
                <Link href="/services#water-quality-testing" className="hover:text-cyan-400 transition-colors">
                  Doorstep Water TDS Testing
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: RO Marketplace */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              RO Marketplace
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/products?category=ro-uv-uf" className="hover:text-cyan-400 transition-colors">
                  RO + UV + UF Systems
                </Link>
              </li>
              <li>
                <Link href="/products?category=under-sink-ro" className="hover:text-cyan-400 transition-colors">
                  Under-Sink RO Systems
                </Link>
              </li>
              <li>
                <Link href="/products?category=commercial-ro" className="hover:text-cyan-400 transition-colors">
                  Commercial RO Plants
                </Link>
              </li>
              <li>
                <Link href="/products?category=uv-purifiers" className="hover:text-cyan-400 transition-colors">
                  UV Disinfection Purifiers
                </Link>
              </li>
              <li>
                <Link href="/products?category=filters-membranes" className="hover:text-cyan-400 transition-colors">
                  Filters & Membranes
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Portals & Trust */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Portals & Trust
            </h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="/track" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
                  <span>Track Service Request</span>
                </Link>
              </li>
              <li>
                <Link href="/certificates" className="hover:text-cyan-400 transition-colors">
                  ISO 9001:2015 Information
                </Link>
              </li>
              <li>
                <Link href="/technician" className="hover:text-cyan-400 transition-colors">
                  Technician Panel{isDemo ? " [Demo]" : ""}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-cyan-400 transition-colors">
                  Admin Operations{isDemo ? " [Demo]" : ""}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">
                  About Home Spark
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Delhi NCR Coverage Banner */}
        <div className="mt-12 pt-6 pb-6 border-t border-slate-800 text-xs text-slate-400">
          <div className="font-semibold text-slate-300 mb-1">
            Service Coverage:
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            {config.serviceAreaDescription}
          </p>
        </div>

        {/* Bottom Trust, Legal & Copyright Row */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2 gap-y-1 text-center lg:text-left">
            <span>© {new Date().getFullYear()} HOME SPARK. All rights reserved.</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400">Pure Water. Professional Care.</span>
          </div>

          <p className="text-center text-slate-400">
            Built with ❤️ by{" "}
            <a
              href="https://omivian.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-300 hover:text-cyan-400 transition-colors"
            >
              Omivian Technologies
            </a>
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
