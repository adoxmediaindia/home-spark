"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import {
  UserCheck,
  CalendarCheck,
  PhoneCall,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Play,
  Navigation,
  PenTool,
  CreditCard,
  Layers,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Search,
  Check,
  LogOut,
  Database as DbIcon,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { JobStatus, PaymentStatus, ServiceRequest, SparePartUsed } from "@/types";
import { DemoModeBanner } from "@/components/common/DemoModeBanner";

export const dynamic = "force-dynamic";

export default function TechnicianPage() {
  const {
    requests,
    technicians,
    updateJobStatus,
    updateJobDetails,
    updateTechnicianStatus,
    addToast,
    isBackendConfigured,
    currentUser,
    signOut,
    isDemoSession,
  } = useApp();

  // Active technician selector (simulates technician auth)
  const [selectedTechId, setSelectedTechId] = useState<string>("tech-2"); // Amit Sharma by default
  const [activeTab, setActiveTab] = useState<"all" | "active" | "completed">("active");

  // Job Execution Modal State
  const [activeJobForExecution, setActiveJobForExecution] = useState<ServiceRequest | null>(null);
  const [tdsBefore, setTdsBefore] = useState<string>("");
  const [tdsAfter, setTdsAfter] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [selectedParts, setSelectedParts] = useState<SparePartUsed[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentStatus>("Paid - UPI");
  const [hasSignature, setHasSignature] = useState(false);

  // Common catalog of spares for technician quick addition
  const sparePartsCatalog = [
    { id: "sp-1", name: "Sediment 5-Micron Spun Filter", cost: 350 },
    { id: "sp-2", name: "Activated Carbon Block Cartridge", cost: 450 },
    { id: "sp-3", name: "80 GPD High Rejection RO Membrane", cost: 1450 },
    { id: "sp-4", name: "Solenoid Valve (SV) 24V DC", cost: 450 },
    { id: "sp-5", name: "Booster Pump SMPS 24V Power Adapter", cost: 750 },
    { id: "sp-6", name: "BioAlkaline & Copper Infusion Cartridge", cost: 899 },
    { id: "sp-7", name: "Food Grade 1/4 inch RO Pipe (3 meters)", cost: 120 },
  ];

  const currentTechnician = technicians.find((t) => t.id === selectedTechId) || technicians[0];

  // Filter jobs assigned to this technician or pending assignment
  const techJobs = requests.filter((r) => {
    return r.assignedTechnicianId === currentTechnician.id;
  });

  const filteredJobs = techJobs.filter((r) => {
    if (activeTab === "active") return !["Completed", "Cancelled"].includes(r.status);
    if (activeTab === "completed") return r.status === "Completed";
    return true;
  });

  const handleStartExecution = (job: ServiceRequest) => {
    setActiveJobForExecution(job);
    setTdsBefore(job.tdsReadingBefore ? String(job.tdsReadingBefore) : "650");
    setTdsAfter(job.tdsReadingAfter ? String(job.tdsReadingAfter) : "80");
    setNotes(job.technicianNotes || "");
    setSelectedParts(job.partsUsed || []);
    setPaymentMethod(job.paymentStatus || "Paid - UPI");
    setHasSignature(!!job.customerSignature);
  };

  const togglePart = (part: { id: string; name: string; cost: number }) => {
    const existing = selectedParts.find((p) => p.id === part.id);
    if (existing) {
      setSelectedParts(selectedParts.filter((p) => p.id !== part.id));
    } else {
      setSelectedParts([...selectedParts, { ...part, quantity: 1 }]);
    }
  };

  const handleFinishJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJobForExecution) return;

    const totalPartsCost = selectedParts.reduce((sum, p) => sum + p.cost * p.quantity, 0);
    const serviceFee = 249;
    const finalTotal = totalPartsCost + serviceFee;

    updateJobDetails(activeJobForExecution.id, {
      tdsReadingBefore: Number(tdsBefore) || undefined,
      tdsReadingAfter: Number(tdsAfter) || undefined,
      partsUsed: selectedParts,
      technicianNotes: notes || "Work completed and tested.",
      customerSignature: hasSignature ? "Digitally Verified by Customer" : "Customer Confirmed",
      paymentStatus: paymentMethod,
      totalCost: finalTotal,
    });

    updateJobStatus(
      activeJobForExecution.id,
      "Completed",
      `TDS restored to ${tdsAfter || 80} ppm. Payment collected via ${paymentMethod}.`
    );

    setActiveJobForExecution(null);
    addToast({
      type: "success",
      title: "Job Completed!",
      message: `Job ${activeJobForExecution.id} finished. Invoiced at ₹${finalTotal}.`,
    });
  };

  return (
    <div className="bg-slate-100 dark:bg-[#060e1b] min-h-screen">
      <DemoModeBanner currentPanel="technician" />
      <div className="py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dynamic Database Status Banner */}
          {isDemoSession ? (
            <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-xs">
              <Sparkles className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="font-bold uppercase tracking-wider block mb-0.5 text-amber-900 dark:text-amber-200">
                  DEMO MODE — Field Portal Preview
                </strong>
                Operating in safe client-side demo mode. All assigned tasks, customer locations, and job cards are local mock records for UI demonstration. Production records and Supabase tables remain untouched.
              </div>
            </div>
          ) : isBackendConfigured ? (
            <div className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs flex items-start gap-3 shadow-xs">
              <DbIcon className="w-5 h-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="font-bold uppercase tracking-wider block mb-0.5">
                  Production Field Portal Connected
                </strong>
                Connected to Supabase PostgreSQL with active technician job isolation. Status updates, TDS readings, spare parts, and customer signatures are recorded directly in persistent database tables.
              </div>
            </div>
          ) : (
            <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-xs">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="font-bold uppercase tracking-wider block mb-0.5">
                  Backend Configuration Needed
                </strong>
                Running in local development mode. Configure <code className="px-1 py-0.5 bg-amber-200/60 dark:bg-amber-900/60 rounded font-mono">.env.local</code> with Supabase credentials for cloud database persistence.
              </div>
            </div>
          )}

        {/* Top Field Tech Bar */}
        <div className="bg-white dark:bg-navy-900 rounded-3xl p-5 sm:p-6 shadow-sm border border-slate-200 dark:border-navy-800 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-aqua-600 to-cyan-500 text-white flex items-center justify-center font-bold text-xl shadow-md">
              <UserCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider text-aqua-600 dark:text-cyan-400 font-bold">
                Field Technician Portal
              </div>
              <h1 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                {currentUser?.email ? currentUser.email.split("@")[0] : currentTechnician.name}
              </h1>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                <span>Area: {currentTechnician.serviceArea}</span>
                <span>•</span>
                <span>Jobs: {currentTechnician.totalJobsCompleted} Completed</span>
                {currentUser?.email && (
                  <>
                    <span>•</span>
                    <span className="font-mono text-slate-400">{currentUser.email}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Switch Technician / Status Toggle / Sign Out */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                Active Profile:
              </span>
              <select
                value={selectedTechId}
                onChange={(e) => setSelectedTechId(e.target.value)}
                className="p-2 rounded-xl bg-slate-50 dark:bg-navy-800 border border-slate-200 dark:border-navy-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
              >
                {technicians.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({t.serviceArea})
                  </option>
                ))}
              </select>
            </div>

            <div className="text-xs">
              <span className="text-slate-400 block text-[10px] uppercase font-bold">
                Duty Status:
              </span>
              <select
                value={currentTechnician.status}
                onChange={(e) =>
                  updateTechnicianStatus(currentTechnician.id, e.target.value as any)
                }
                className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 focus:outline-none"
              >
                <option value="Available">Available (Ready)</option>
                <option value="Busy">Busy (On Job)</option>
                <option value="Offline">Offline</option>
              </select>
            </div>

            <div className="text-xs self-end">
              <button
                type="button"
                onClick={signOut}
                className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 text-xs font-bold text-rose-700 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors flex items-center gap-1.5"
                title="Sign out of technician session"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveTab("active")}
            className={`py-2 px-5 rounded-2xl text-xs font-bold transition-all ${
              activeTab === "active"
                ? "bg-aqua-600 text-white shadow-md shadow-aqua-600/25"
                : "bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-800 hover:bg-slate-50"
            }`}
          >
            <span>Active & Today&apos;s Jobs ({techJobs.filter((j) => !["Completed", "Cancelled"].includes(j.status)).length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("completed")}
            className={`py-2 px-5 rounded-2xl text-xs font-bold transition-all ${
              activeTab === "completed"
                ? "bg-aqua-600 text-white shadow-md shadow-aqua-600/25"
                : "bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-800 hover:bg-slate-50"
            }`}
          >
            <span>Completed ({techJobs.filter((j) => j.status === "Completed").length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`py-2 px-5 rounded-2xl text-xs font-bold transition-all ${
              activeTab === "all"
                ? "bg-aqua-600 text-white shadow-md shadow-aqua-600/25"
                : "bg-white dark:bg-navy-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-navy-800 hover:bg-slate-50"
            }`}
          >
            <span>All Assigned ({techJobs.length})</span>
          </button>
        </div>

        {/* Jobs List */}
        {filteredJobs.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-slate-500 dark:text-slate-400">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <div className="text-base font-bold text-slate-900 dark:text-white mb-1">
              No jobs in this view
            </div>
            <p className="text-xs max-w-sm mx-auto">
              New customer service bookings assigned by the Admin desk will appear here in real time.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white dark:bg-navy-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-navy-800 hover:border-aqua-300 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-navy-800">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-aqua-700 dark:text-cyan-400 bg-aqua-50 dark:bg-navy-800 px-3 py-1 rounded-xl">
                      {job.id}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider ${
                        job.status === "Completed"
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                          : job.status === "In Progress"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 animate-pulse"
                          : "bg-aqua-100 text-aqua-800 dark:bg-navy-800 dark:text-cyan-300"
                      }`}
                    >
                      {job.status}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      Slot: {job.scheduledSlot || job.preferredTime}
                    </span>
                  </div>

                  <div className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {job.serviceType} • {job.purifierBrand}
                  </div>
                </div>

                {/* Customer & Address Details */}
                <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white text-sm">
                      {job.customerName}
                    </div>
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 mt-1">
                      <PhoneCall className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                      <a href={`tel:${job.phone}`} className="font-mono font-bold hover:underline">
                        +91 {job.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-slate-500 dark:text-slate-400 mt-1.5">
                      <MapPin className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>
                        {job.address} ({job.area})
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-50 dark:bg-navy-950/60 p-3.5 rounded-2xl border border-slate-100 dark:border-navy-800 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                        Reported Symptoms:
                      </span>
                      <p className="text-xs text-slate-700 dark:text-slate-300">
                        {job.problemDescription || "Routine service / filter inspection required."}
                      </p>
                    </div>

                    {job.tdsReadingAfter && (
                      <div className="mt-2 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>TDS Restored: {job.tdsReadingAfter} ppm</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Status Progression Actions Bar */}
                <div className="pt-4 border-t border-slate-100 dark:border-navy-800 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <a
                      href={`https://maps.google.com/?q=${encodeURIComponent(
                        job.address + " " + job.area + " Delhi"
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5 text-aqua-600 dark:text-cyan-400" />
                      <span>GPS Directions</span>
                    </a>

                    <a
                      href={`tel:${job.phone}`}
                      className="inline-flex items-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Call Customer</span>
                    </a>
                  </div>

                  {/* Progressive Technician State Actions */}
                  <div className="flex items-center gap-2">
                    {job.status === "Assigned" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateJobStatus(
                            job.id,
                            "Accepted",
                            "Technician accepted ticket and verified tools."
                          )
                        }
                        className="py-2 px-4 rounded-xl bg-aqua-600 hover:bg-aqua-500 text-white text-xs font-bold transition-all shadow-sm"
                      >
                        Accept Job
                      </button>
                    )}

                    {job.status === "Accepted" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateJobStatus(
                            job.id,
                            "On The Way",
                            "In transit on motorcycle with required spares."
                          )
                        }
                        className="py-2 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white text-xs font-bold transition-all shadow-sm"
                      >
                        Start Journey (On The Way)
                      </button>
                    )}

                    {job.status === "On The Way" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateJobStatus(
                            job.id,
                            "Reached",
                            "At customer doorstep in " + job.area
                          )
                        }
                        className="py-2 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold transition-all shadow-sm"
                      >
                        Reached Customer Doorstep
                      </button>
                    )}

                    {job.status === "Reached" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateJobStatus(
                            job.id,
                            "In Progress",
                            "Testing raw water TDS and inspecting internal filters."
                          )
                        }
                        className="py-2 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white text-xs font-bold transition-all shadow-sm"
                      >
                        Begin Service & Testing
                      </button>
                    )}

                    {job.status === "In Progress" && (
                      <button
                        type="button"
                        onClick={() => handleStartExecution(job)}
                        className="py-2.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/30 flex items-center gap-1.5"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>Complete Service & Sign</span>
                      </button>
                    )}

                    {job.status === "Completed" && (
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Completed & Invoiced</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Execution Drawer / Modal for In Progress Job */}
        {activeJobForExecution && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setActiveJobForExecution(null)}
          >
            <div
              className="w-full max-w-2xl bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-aqua-200 dark:border-navy-700 max-h-[92vh] overflow-y-auto animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between mb-6 pb-4 border-b border-slate-100 dark:border-navy-800">
                <div>
                  <div className="text-xs font-bold uppercase text-aqua-600 dark:text-cyan-400">
                    Field Service Completion Form
                  </div>
                  <h2 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white mt-0.5">
                    Ticket #{activeJobForExecution.id}
                  </h2>
                  <div className="text-xs text-slate-500 mt-1">
                    Customer: {activeJobForExecution.customerName} ({activeJobForExecution.address})
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveJobForExecution(null)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleFinishJob} className="space-y-6 text-xs">
                {/* TDS Meter Readings */}
                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2">
                    Digital TDS Meter Readings (ppm)
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[11px] text-slate-500 block mb-1">
                        Input Raw Water TDS
                      </span>
                      <input
                        type="number"
                        placeholder="e.g. 780"
                        value={tdsBefore}
                        onChange={(e) => setTdsBefore(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white font-mono font-bold"
                      />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-500 block mb-1">
                        Purified Water Output TDS
                      </span>
                      <input
                        type="number"
                        placeholder="e.g. 80"
                        value={tdsAfter}
                        onChange={(e) => setTdsAfter(e.target.value)}
                        className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-emerald-600 dark:text-emerald-400 font-mono font-bold"
                      />
                    </div>
                  </div>
                </div>

                {/* Replacement Spares Used */}
                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2">
                    Genuine Spare Parts Used (Tap to select)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {sparePartsCatalog.map((part) => {
                      const isSelected = selectedParts.some((p) => p.id === part.id);
                      return (
                        <button
                          key={part.id}
                          type="button"
                          onClick={() => togglePart(part)}
                          className={`text-left p-2.5 rounded-xl border transition-all flex items-center justify-between ${
                            isSelected
                              ? "border-aqua-500 bg-aqua-50/70 dark:bg-navy-800 text-aqua-900 dark:text-cyan-300 font-bold"
                              : "border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <div>
                            <div className="text-[11px]">{part.name}</div>
                            <div className="text-[10px] text-slate-400 font-mono">₹{part.cost}</div>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-aqua-600" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Technician Notes */}
                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                    Technician Findings & Notes
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Cleared choked sediment filter, sterilized food grade storage tank, verified 100% flow..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  />
                </div>

                {/* Payment Collection */}
                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(["Paid - UPI", "Paid - Cash", "Paid - Card", "Covered by AMC"] as PaymentStatus[]).map(
                      (method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold text-center transition-colors ${
                            paymentMethod === method
                              ? "bg-emerald-600 text-white border-emerald-600"
                              : "bg-slate-50 dark:bg-navy-800 border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {method}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Customer Signature Verification */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950/60 border border-slate-200 dark:border-navy-800">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-slate-800 dark:text-white">
                      Customer Purity Approval & Sign-Off
                    </span>
                    <button
                      type="button"
                      onClick={() => setHasSignature(!hasSignature)}
                      className={`text-xs px-3 py-1 rounded-lg font-bold transition-colors ${
                        hasSignature
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-200 dark:bg-navy-800 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      {hasSignature ? "Signature Captured ✓" : "Capture Digital Signature"}
                    </button>
                  </div>
                  <div className="h-20 border-2 border-dashed border-slate-300 dark:border-navy-700 rounded-xl bg-white dark:bg-navy-900 flex items-center justify-center text-slate-400 italic text-[11px]">
                    {hasSignature ? (
                      <div className="text-emerald-600 dark:text-emerald-400 font-serif font-bold text-lg not-italic">
                        {activeJobForExecution.customerName} (Signed Electronically)
                      </div>
                    ) : (
                      "Customer approves water taste, TDS reading, and service resolution"
                    )}
                  </div>
                </div>

                {/* Submit button */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveJobForExecution(null)}
                    className="px-4 py-2.5 rounded-xl text-slate-500 hover:text-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow-lg shadow-emerald-600/30 transition-all"
                  >
                    Confirm Job Completion
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
