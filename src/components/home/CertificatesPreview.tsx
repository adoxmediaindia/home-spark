"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  ArrowRight,
  Eye,
  Upload,
} from "lucide-react";
import { certificatesList } from "@/data/certificatesData";
import { useApp } from "@/context/AppContext";

export const CertificatesPreview: React.FC = () => {
  const { openCertificateModal } = useApp();
  const primaryCert = certificatesList[0]; // ISO 9001:2015

  return (
    <section className="py-20 bg-slate-50 dark:bg-navy-950/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: ISO Spotlight Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Quality Management Standard</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
              ISO 9001:2015 Quality Standards
            </h2>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Home Spark aligns service procedures with ISO 9001:2015 quality management principles
              for domestic and commercial water purification servicing.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Standardized Service Checklist:</strong> Systematic diagnostic and service
                  steps followed on every visit.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Clean Assembly Protocols:</strong> Sanitized handling of water contact
                  chambers and filter housings.
                </span>
              </div>
              <div className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Document Archival:</strong> Certificate document placeholder established
                  for direct public verification once uploaded.
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => openCertificateModal(primaryCert)}
                className="inline-flex items-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-white font-bold text-xs shadow-md shadow-amber-600/20 transition-all active:scale-95"
              >
                <Eye className="w-4 h-4" />
                <span>Inspect Certificate Details</span>
              </button>

              <Link
                href="/certificates"
                className="inline-flex items-center gap-2 py-3 px-5 rounded-2xl border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 hover:bg-slate-50 dark:hover:bg-navy-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
              >
                <span>Certificates & Trust Page</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: Certificate Placeholder Component */}
          <div className="lg:col-span-6">
            <div
              onClick={() => openCertificateModal(primaryCert)}
              className="relative rounded-3xl bg-white dark:bg-navy-900 border-2 border-dashed border-amber-300 dark:border-amber-900/60 p-6 sm:p-8 shadow-xl hover:shadow-2xl hover:border-amber-400 transition-all duration-300 cursor-pointer group"
            >
              <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/80 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-[10px] font-bold uppercase tracking-wider shadow-sm flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-amber-600" />
                <span>Certification Status</span>
              </div>

              <div className="border border-slate-100 dark:border-navy-800 bg-gradient-to-b from-amber-50/20 via-white to-amber-50/20 dark:from-navy-950/80 dark:via-navy-900 dark:to-navy-950/80 rounded-2xl p-6 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-amber-100 dark:bg-navy-800 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                  <Upload className="w-7 h-7" />
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Registration Standard
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-900 dark:text-white mt-0.5">
                    ISO 9001:2015
                  </h3>
                  <div className="text-xs text-amber-700 dark:text-amber-300 font-semibold mt-1">
                    Certificate document to be uploaded
                  </div>
                </div>

                <div className="p-3 bg-white/90 dark:bg-navy-800/90 rounded-xl border border-slate-200 dark:border-navy-700 text-left text-xs text-slate-600 dark:text-slate-300">
                  <div className="font-bold text-slate-900 dark:text-white mb-1">
                    Audited Enterprise:
                  </div>
                  <div className="text-xs font-semibold text-aqua-600 dark:text-cyan-400">
                    HOME SPARK
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Dwarka Sector 19, Delhi
                  </div>
                </div>
              </div>

              <div className="mt-4 text-center">
                <span className="text-xs font-bold text-amber-700 dark:text-amber-400 group-hover:underline flex items-center justify-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Click to view certificate document status</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
