"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquare, PlusCircle, CheckCircle2, Info } from "lucide-react";
import { customerReviewsList } from "@/data/reviewsData";
import { useApp } from "@/context/AppContext";
import { submitCustomerReview, fetchApprovedReviews } from "@/services/reviewService";
import { CustomerReview } from "@/types";

export const CustomerReviews: React.FC = () => {
  const { addToast } = useApp();
  const [reviewsList, setReviewsList] = useState<CustomerReview[]>(customerReviewsList);
  const [showAddModal, setShowAddModal] = useState(false);
  const [authorName, setAuthorName] = useState("");
  const [authorLocation, setAuthorLocation] = useState("");
  const [reviewService, setReviewService] = useState("RO Servicing");
  const [reviewBody, setReviewBody] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchApprovedReviews().then((approved) => {
      if (approved && approved.length > 0) {
        setReviewsList(approved);
      }
    });
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewBody.trim()) {
      addToast({
        type: "warning",
        title: "Fields Required",
        message: "Please enter your name and feedback.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await submitCustomerReview({
        name: authorName,
        rating: reviewRating,
        review: reviewBody,
        service: reviewService,
        location: authorLocation,
      });

      setShowAddModal(false);
      addToast({
        type: "success",
        title: "Feedback Queued for Moderation",
        message: "Thank you! Your feedback has been received and queued for admin review before publication.",
      });
      setAuthorName("");
      setAuthorLocation("");
      setReviewBody("");
    } catch {
      addToast({
        type: "error",
        title: "Submission Error",
        message: "Unable to submit feedback. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-white dark:bg-navy-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Customer Feedback</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
              Customer Reviews
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
              Verified feedback from homeowners and commercial clients.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl border border-aqua-200 dark:border-navy-700 bg-aqua-50/70 dark:bg-navy-800 hover:bg-aqua-100 text-aqua-800 dark:text-cyan-300 text-xs font-bold transition-all self-start md:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Leave Service Feedback</span>
          </button>
        </div>

        {/* Honest Neutral Empty State */}
        {reviewsList.length === 0 ? (
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 text-center max-w-2xl mx-auto space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-aqua-50 dark:bg-navy-800 text-aqua-600 dark:text-cyan-400 flex items-center justify-center">
              <MessageSquare className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Feedback Collection in Progress
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto leading-relaxed">
                Customer reviews will appear here once verified feedback is collected from completed
                doorstep service visits. Have you recently availed Home Spark service? Share your
                experience below.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="py-2.5 px-5 rounded-xl bg-aqua-600 hover:bg-aqua-500 text-white text-xs font-bold shadow-sm transition-all"
              >
                Submit Your Review
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="rounded-3xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200/80 dark:border-navy-800 p-6 flex flex-col justify-between"
              >
                <p className="text-xs text-slate-700 dark:text-slate-300 italic mb-4">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
                <div className="pt-3 border-t border-slate-200/60 dark:border-navy-800 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">{rev.customerName}</div>
                  <div className="text-slate-400 text-[11px]">{rev.location}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal: Write Review */}
        {showAddModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setShowAddModal(false)}
          >
            <div
              className="w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl p-6 shadow-2xl border border-aqua-100 dark:border-navy-800 animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                Share Your Service Feedback
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Your feedback will be reviewed and recorded in our service records.
              </p>

              <form onSubmit={handleReviewSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Locality / Sector *
                  </label>
                  <input
                    type="text"
                    required
                    value={authorLocation}
                    onChange={(e) => setAuthorLocation(e.target.value)}
                    placeholder="e.g. Dwarka Sector 19, Delhi"
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Service Availed
                  </label>
                  <select
                    value={reviewService}
                    onChange={(e) => setReviewService(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  >
                    <option>RO Repair</option>
                    <option>RO Servicing</option>
                    <option>RO Installation</option>
                    <option>Filter Replacement</option>
                    <option>AMC Plans</option>
                    <option>Water Quality Testing</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Your Comments *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={reviewBody}
                    onChange={(e) => setReviewBody(e.target.value)}
                    placeholder="Describe the service, technician conduct, and water quality results..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white font-bold shadow-sm"
                  >
                    Submit Feedback
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
