import React from "react";
import Link from "next/link";
import { Shield, ArrowLeft, Info } from "lucide-react";

export const metadata = {
  title: "Privacy Policy | Home Spark",
  description: "Privacy policy draft placeholder for Home Spark RO Water Solutions.",
};

export default function PrivacyPolicyPage() {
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
            <strong>Draft Legal Placeholder:</strong> This privacy policy draft is prepared for
            administrative review. Formal legal terms will be finalized before commercial deployment.
          </div>
        </div>

        <h1 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6">
          Privacy Policy (Draft)
        </h1>

        <div className="space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              1. Information We Collect
            </h2>
            <p>
              Home Spark collects basic contact information (such as name, mobile number, email, and
              service address) submitted voluntarily through our service booking and inquiry forms to
              dispatch service technicians and respond to customer consultations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              2. Purpose of Collection
            </h2>
            <p>
              Your contact details are used solely to schedule water purifier installation, repair,
              filter replacement, or water quality testing visits at your specified address in Delhi
              NCR. We do not sell or trade customer information to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              3. Data Retention & Contact
            </h2>
            <p>
              Inquiries may be retained in our customer database to maintain service history and
              scheduled maintenance reminders. For any privacy requests, please contact{" "}
              <strong>homesparkjee@gmail.com</strong>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
