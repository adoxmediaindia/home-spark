"use client";

import React from "react";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  FileText,
  Eye,
  Info,
  Building,
} from "lucide-react";
import { certificatesList } from "@/data/certificatesData";
import { useApp } from "@/context/AppContext";

export const dynamic = "force-dynamic";

export default function CertificatesPage() {
  const { openCertificateModal } = useApp();

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Compliance, Standards & Verification</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Certificates & Trust Architecture
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-3 max-w-xl mx-auto">
            Home Spark adheres to verified quality management systems, food-grade virgin polymers,
            and strict potable drinking water standards across all installations in Delhi NCR.
          </p>
        </div>

        {/* Notice of Transparency */}
        <div className="max-w-3xl mx-auto mb-12 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-300 flex items-start gap-3">
          <Info className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
          <div className="leading-relaxed">
            <strong>Certification Disclosure:</strong> ISO 9001:2015 is the sole registered quality management certification on record for Home Spark. The certificate document is pending file upload and will appear directly in this viewer once configured.
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="max-w-2xl mx-auto mb-16">
          {certificatesList.map((cert) => (
            <div
              key={cert.id}
              className="rounded-3xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200/80 dark:border-navy-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-water-md hover:border-amber-400/80 transition-all duration-300 group"
            >
              <div>
                {/* Header: Seal & Status */}
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center ring-4 ring-amber-500/10 group-hover:scale-105 transition-transform">
                    <Award className="w-8 h-8" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{cert.status}</span>
                  </span>
                </div>

                <div className="text-xs uppercase tracking-wider font-bold text-slate-400">
                  {cert.standard}
                </div>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-1 mb-3">
                  {cert.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {cert.scope}
                </p>

                {/* Metadata Grid */}
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-white dark:bg-navy-900 border border-slate-100 dark:border-navy-800 text-xs mb-6">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Certificate No.
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white mt-0.5 block truncate">
                      {cert.certificateNumberPlaceholder}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Audited Entity
                    </span>
                    <span className="font-semibold text-slate-900 dark:text-white mt-0.5 block truncate">
                      Home Spark Water Solutions
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Issue Date
                    </span>
                    <span className="font-medium text-slate-700 dark:text-slate-300 mt-0.5 block">
                      {cert.issueDate}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">
                      Valid Until
                    </span>
                    <span className="font-medium text-slate-700 dark:text-slate-300 mt-0.5 block">
                      {cert.validUntil}
                    </span>
                  </div>
                </div>
              </div>

              {/* View Certificate Action */}
              <div className="pt-4 border-t border-slate-200/60 dark:border-navy-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  Authority: {cert.issuingOrganization}
                </span>

                <button
                  type="button"
                  onClick={() => openCertificateModal(cert)}
                  className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold shadow-sm transition-all active:scale-95"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
