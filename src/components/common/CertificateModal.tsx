"use client";

import React, { useEffect } from "react";
import { X, Award, Info, Calendar, FileText, Upload } from "lucide-react";
import { useApp } from "@/context/AppContext";

export const CertificateModal: React.FC = () => {
  const { activeCertificateModal, closeCertificateModal, addToast } = useApp();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCertificateModal();
    };
    if (activeCertificateModal) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCertificateModal, closeCertificateModal]);

  if (!activeCertificateModal) return null;

  const cert = activeCertificateModal;

  const handleSimulateUpload = () => {
    addToast({
      type: "info",
      title: "Admin Document Upload",
      message: "Certificate document upload is accessible in Admin > Certificates Vault.",
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={closeCertificateModal}
    >
      <div
        className="relative w-full max-w-2xl bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-aqua-200/60 dark:border-navy-700 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-aqua-500 to-cyan-500" />

        <button
          type="button"
          onClick={closeCertificateModal}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
          aria-label="Close certificate preview"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Card Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center flex-shrink-0 ring-4 ring-amber-500/10">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 mb-1.5">
              <span>{cert.status}</span>
            </div>
            <h2
              id="cert-modal-title"
              className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white leading-tight"
            >
              {cert.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Standard: <strong className="text-slate-800 dark:text-slate-200">{cert.standard}</strong>
            </p>
          </div>
        </div>

        {/* Honest Placeholder Canvas */}
        <div className="relative border-2 border-dashed border-amber-300 dark:border-navy-700 bg-amber-50/20 dark:bg-navy-950/80 rounded-2xl p-6 sm:p-8 mb-6 text-center overflow-hidden">
          <div className="space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 dark:bg-navy-800 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Upload className="w-8 h-8" />
            </div>

            <div className="text-sm font-bold text-slate-900 dark:text-white">
              ISO 9001:2015 — Certificate document to be uploaded
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              The official certification document placeholder has been established. Once the scanned
              certificate PDF or high-resolution document is supplied by Home Spark administration,
              it will be displayed here for public verification.
            </p>

            <div className="p-3 bg-white dark:bg-navy-900 rounded-xl border border-slate-200 dark:border-navy-800 text-xs text-left">
              <div className="text-slate-400 text-[10px] uppercase font-bold">Registered Entity</div>
              <div className="font-bold text-slate-900 dark:text-white">HOME SPARK</div>
              <div className="text-slate-500 text-[11px]">Dwarka Sector 19, Delhi</div>
            </div>
          </div>
        </div>

        <div className="space-y-3 mb-6 text-xs text-slate-600 dark:text-slate-300">
          <div className="p-3 bg-slate-50 dark:bg-navy-800/60 rounded-xl border border-slate-200 dark:border-navy-700 flex items-start gap-2.5">
            <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-aqua-600 dark:text-cyan-400" />
            <div className="text-[11px] leading-relaxed">
              {cert.verificationNotice}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={closeCertificateModal}
            className="py-2.5 px-6 rounded-xl bg-slate-200 dark:bg-navy-800 hover:bg-slate-300 dark:hover:bg-navy-700 text-slate-800 dark:text-white text-xs font-bold transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
