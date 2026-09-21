"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  CheckCircle2,
  Clock,
  UserCheck,
  PhoneCall,
  MapPin,
  ShieldCheck,
  Activity,
  AlertCircle,
  FileCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { JobStatus, ServiceRequest } from "@/types";
import { trackServiceRequest } from "@/services/trackingService";

export const dynamic = "force-dynamic";

function TrackContent() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id");

  const { getRequestById, requests } = useApp();
  const [searchInput, setSearchInput] = useState(idParam || "");
  const [searchedRequest, setSearchedRequest] = useState<ServiceRequest | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (idParam) {
      const match = getRequestById(idParam);
      if (match) {
        setSearchedRequest(match);
        setHasSearched(true);
      } else {
        // Asynchronously query database
        setIsSearching(true);
        trackServiceRequest(idParam).then((res) => {
          setIsSearching(false);
          setHasSearched(true);
          if (res.found && res.request) {
            setSearchedRequest(res.request);
          }
        });
      }
    }
  }, [idParam, getRequestById]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;

    setHasSearched(true);
    setIsSearching(true);

    try {
      // 1. First try real database lookup
      const dbResult = await trackServiceRequest(searchInput);
      if (dbResult.found && dbResult.request) {
        setSearchedRequest(dbResult.request);
        setIsSearching(false);
        return;
      }

      // 2. Fallback to active memory/context
      const cleaned = searchInput.trim().toLowerCase();
      const match = requests.find(
        (r) =>
          r.id.toLowerCase() === cleaned ||
          r.phone.replace(/\D/g, "") === cleaned.replace(/\D/g, "")
      );
      setSearchedRequest(match || null);
    } catch {
      const cleaned = searchInput.trim().toLowerCase();
      const match = requests.find(
        (r) =>
          r.id.toLowerCase() === cleaned ||
          r.phone.replace(/\D/g, "") === cleaned.replace(/\D/g, "")
      );
      setSearchedRequest(match || null);
    } finally {
      setIsSearching(false);
    }
  };

  const statusProgressSteps: { status: JobStatus; label: string; desc: string }[] = [
    { status: "Pending", label: "Request Received", desc: "Logged in dispatch system" },
    { status: "Assigned", label: "Technician Assigned", desc: "Matched with field unit" },
    { status: "On The Way", label: "On The Way", desc: "Technician traveling to address" },
    { status: "In Progress", label: "Service In Progress", desc: "Testing TDS & replacing parts" },
    { status: "Completed", label: "Completed", desc: "Verified pure & certified" },
  ];

  const getStatusIndex = (currentStatus: JobStatus) => {
    switch (currentStatus) {
      case "Pending":
        return 0;
      case "Assigned":
      case "Accepted":
        return 1;
      case "On The Way":
      case "Reached":
        return 2;
      case "In Progress":
        return 3;
      case "Completed":
        return 4;
      default:
        return 0;
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-white dark:bg-navy-900 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aqua-100 dark:bg-navy-800 text-aqua-800 dark:text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5" />
            <span>Live Dispatch Tracking</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
            Track Your RO Service Request
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
            Enter your unique Service Request ID (e.g., HS-2026-8921) or registered mobile number to
            view live technician status.
          </p>
        </div>

        {/* Search Input Box */}
        <form
          onSubmit={handleSearch}
          className="mb-8 p-3 sm:p-4 rounded-3xl bg-slate-50 dark:bg-navy-950/70 border border-slate-200 dark:border-navy-800 shadow-lg flex flex-col sm:flex-row items-center gap-3"
        >
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              required
              placeholder="Enter Request ID (e.g. HS-2026-8921) or Mobile Number"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-aqua-500 font-mono"
            />
          </div>

          <button
            type="submit"
            disabled={isSearching}
            className="w-full sm:w-auto py-3.5 px-8 rounded-2xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white font-bold text-sm shadow-md transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSearching ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Searching...</span>
              </>
            ) : (
              <span>Track Status</span>
            )}
          </button>
        </form>

        {/* Quick Demo ID pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-xs">
          <span className="text-slate-500 dark:text-slate-400">Try demo ticket:</span>
          <button
            type="button"
            onClick={() => {
              const demoId = requests[0]?.id || "HS-DEMO-1001";
              setSearchInput(demoId);
              const m = getRequestById(demoId) || requests[0];
              if (m) setSearchedRequest(m);
              setHasSearched(true);
            }}
            className="px-2.5 py-1 rounded-lg bg-aqua-50 dark:bg-navy-800 border border-aqua-200 dark:border-navy-700 text-aqua-700 dark:text-cyan-400 font-mono font-bold hover:bg-aqua-100 transition-colors"
          >
            {requests[0]?.id || "HS-DEMO-1001"} ({requests[0]?.status || "In Progress"})
          </button>
        </div>

        {/* Search Results Area */}
        {hasSearched && (
          <div>
            {!searchedRequest ? (
              <div className="p-8 text-center rounded-3xl bg-slate-50 dark:bg-navy-950/40 border border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400">
                <AlertCircle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
                <div className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  No Request Found for &quot;{searchInput}&quot;
                </div>
                <p className="text-xs max-w-md mx-auto">
                  Please verify your Request ID format (e.g. HS-2026-XXXX) or the 10-digit mobile
                  number used during booking.
                </p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in duration-300">
                {/* Status Overview Card */}
                <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white dark:from-navy-950 dark:to-navy-900 border border-aqua-200/80 dark:border-navy-800 p-6 sm:p-8 shadow-xl">
                  {/* Top Bar: Request ID & Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-navy-800">
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                        Service Ticket
                      </div>
                      <div className="text-2xl sm:text-3xl font-mono font-black text-slate-900 dark:text-white">
                        {searchedRequest.id}
                      </div>
                      <div className="text-xs text-slate-500 mt-1">
                        Booked by <strong>{searchedRequest.customerName}</strong> ({searchedRequest.phone})
                      </div>
                    </div>

                    <div className="text-right">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase ${
                          searchedRequest.status === "Completed"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                            : searchedRequest.status === "In Progress"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 animate-pulse"
                            : "bg-aqua-100 text-aqua-800 dark:bg-navy-800 dark:text-cyan-300"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full bg-current" />
                        <span>{searchedRequest.status}</span>
                      </span>
                      <div className="text-[11px] text-slate-500 mt-1 font-medium">
                        Slot: {searchedRequest.scheduledSlot || searchedRequest.preferredTime}
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Visual Step Progress */}
                  <div className="py-8">
                    <div className="grid grid-cols-5 gap-2 relative">
                      {statusProgressSteps.map((step, idx) => {
                        const currentIdx = getStatusIndex(searchedRequest.status);
                        const isDone = idx <= currentIdx;
                        const isCurrent = idx === currentIdx;

                        return (
                          <div key={idx} className="flex flex-col items-center text-center">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs mb-2 transition-all ${
                                isDone
                                  ? "bg-aqua-600 text-white shadow-md shadow-aqua-600/30"
                                  : "bg-slate-200 dark:bg-navy-800 text-slate-400"
                              } ${isCurrent ? "ring-4 ring-aqua-500/20 scale-110" : ""}`}
                            >
                              {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                            </div>
                            <span
                              className={`text-[11px] font-bold leading-tight ${
                                isDone
                                  ? "text-slate-900 dark:text-white"
                                  : "text-slate-400 dark:text-slate-500"
                              }`}
                            >
                              {step.label}
                            </span>
                            <span className="hidden md:block text-[9px] text-slate-400 mt-0.5">
                              {step.desc}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Technician Card if assigned */}
                  {searchedRequest.assignedTechnicianName && (
                    <div className="p-4 rounded-2xl bg-white dark:bg-navy-800/80 border border-slate-200/80 dark:border-navy-700 flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-aqua-500 to-cyan-400 text-white flex items-center justify-center font-bold text-lg">
                          <UserCheck className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="text-[11px] uppercase tracking-wider text-aqua-600 dark:text-cyan-400 font-bold">
                            Assigned Certified Specialist
                          </div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white">
                            {searchedRequest.assignedTechnicianName}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Equipped with certified multi-brand spares & digital meter
                          </div>
                        </div>
                      </div>

                      {searchedRequest.assignedTechnicianPhone && (
                        <a
                          href={`tel:${searchedRequest.assignedTechnicianPhone}`}
                          className="inline-flex items-center gap-2 py-2 px-4 rounded-xl bg-slate-100 dark:bg-navy-700 hover:bg-aqua-50 text-slate-800 dark:text-white text-xs font-bold transition-colors"
                        >
                          <PhoneCall className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                          <span>Call Technician</span>
                        </a>
                      )}
                    </div>
                  )}

                  {/* Technical Readings Banner (TDS Before/After) */}
                  {(searchedRequest.tdsReadingBefore !== undefined ||
                    searchedRequest.tdsReadingAfter !== undefined) && (
                    <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-aqua-50/60 dark:bg-navy-800/50 border border-aqua-100 dark:border-navy-700 mb-6">
                      <div className="p-3 bg-white dark:bg-navy-900 rounded-xl">
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          Raw Tap TDS Reading
                        </div>
                        <div className="text-xl font-mono font-bold text-slate-800 dark:text-white mt-0.5">
                          {searchedRequest.tdsReadingBefore ? `${searchedRequest.tdsReadingBefore} ppm` : "Pending Measurement"}
                        </div>
                      </div>

                      <div className="p-3 bg-white dark:bg-navy-900 rounded-xl">
                        <div className="text-[10px] uppercase font-bold text-slate-400">
                          Purified Drinking TDS Reading
                        </div>
                        <div className="text-xl font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {searchedRequest.tdsReadingAfter ? `${searchedRequest.tdsReadingAfter} ppm (Optimal)` : "Pending Service Completion"}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Timeline Events Log */}
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
                      Detailed Activity Timeline
                    </h3>
                    <div className="space-y-3 relative pl-6 border-l-2 border-aqua-200 dark:border-navy-700">
                      {searchedRequest.timeline.map((event, idx) => (
                        <div key={idx} className="relative group">
                          <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-aqua-600 ring-4 ring-white dark:ring-navy-900" />
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {event.title}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              {event.timestamp}
                            </span>
                          </div>
                          {event.note && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {event.note}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function TrackPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-slate-500">Loading tracking engine...</div>
      }
    >
      <TrackContent />
    </Suspense>
  );
}
