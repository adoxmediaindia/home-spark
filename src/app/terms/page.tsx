import React from "react";
import Link from "next/link";
import { FileText, ArrowLeft, Info } from "lucide-react";

export const metadata = {
  title: "Terms of Service | Home Spark",
  description: "Terms of service draft placeholder for Home Spark RO Water Solutions.",
};

export default function TermsPage() {
  return (
    <div className="py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-300 flex items-start gap-3 mb-8">
          <Info className="w-4 h-4 flex-shrink-0 text-amber-600 mt-0.5" />
          <div>
            <strong>Draft Legal Placeholder:</strong> This terms of service draft is prepared for
            administrative review. Specific commercial service agreements and warranties will be
            governed by official written quotes.
          </div>
        </div>

        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6">
          Terms of Service (Draft)
        </h1>

        <div className="space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              1. Service Bookings & Quotations
            </h2>
            <p>
              Service requests submitted through the website constitute an inquiry for a technician
              visit. Final service charges and component replacement prices will be quoted by the
              technician or service coordinator after on-site inspection of the water purifier.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. Replacement Parts & Workmanship
            </h2>
            <p>
              Any spare parts installed (such as sediment cartridges, carbon filters, or RO
              membranes) are subject to inspection and manufacturer warranty policies applicable to
              the specific component supplied.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              3. Operational Base & Contact
            </h2>
            <p>
              Home Spark operates out of Dwarka Sector 19, Near Bihar Sadan, Delhi. All inquiries,
              service updates, or billing verifications can be communicated directly to{" "}
              <strong>homesparkjee@gmail.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
