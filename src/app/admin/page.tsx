"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  CalendarCheck,
  Users,
  ShoppingBag,
  Award,
  BarChart3,
  Settings,
  UserCheck,
  PhoneCall,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  TrendingUp,
  Search,
  Filter,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Shield,
  Save,
  RotateCcw,
  Sparkles,
  LogOut,
  MessageSquare,
  Check,
  Database as DbIcon,
  Server,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { JobStatus, Lead, ServiceRequest, Technician } from "@/types";
import { fetchAllReviewsForAdmin, moderateReview } from "@/services/reviewService";
import { DemoModeBanner } from "@/components/common/DemoModeBanner";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const {
    requests,
    technicians,
    leads,
    products,
    certificates,
    config,
    updateConfig,
    resetConfig,
    assignTechnician,
    updateJobStatus,
    updateLeadStatus,
    updateTechnicianStatus,
    toggleProductAvailability,
    metricsSummary,
    addToast,
    isBackendConfigured,
    currentUser,
    signOut,
    isDemoSession,
  } = useApp();

  // Active admin module
  const [activeModule, setActiveModule] = useState<
    | "overview"
    | "requests"
    | "technicians"
    | "leads"
    | "products"
    | "certificates"
    | "analytics"
    | "settings"
    | "reviews"
  >("overview");

  // Review moderation state
  const [adminReviews, setAdminReviews] = useState<
    { id: string; name: string; rating: number; review: string; service: string; status: string; createdAt: string }[]
  >([]);

  useEffect(() => {
    if (isBackendConfigured) {
      fetchAllReviewsForAdmin().then((revs) => {
        setAdminReviews(revs);
      });
    }
  }, [isBackendConfigured]);

  const handleModerateReview = async (id: string, status: "approved" | "rejected") => {
    await moderateReview(id, status);
    setAdminReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r))
    );
    addToast({
      type: status === "approved" ? "success" : "info",
      title: status === "approved" ? "Review Approved" : "Review Rejected",
      message: `Review #${id.slice(0, 6)} marked as ${status}.`,
    });
  };

  // Requests Table Filters & Search
  const [requestSearch, setRequestSearch] = useState("");
  const [requestStatusFilter, setRequestStatusFilter] = useState<string>("All");

  // Assignment Modal
  const [assigningJob, setAssigningJob] = useState<ServiceRequest | null>(null);
  const [selectedTechToAssign, setSelectedTechToAssign] = useState<string>(technicians[0]?.id || "");

  // Settings local state for editing centralized business config
  const [phonePrimary, setPhonePrimary] = useState(config.phone.display);
  const [phoneRaw, setPhoneRaw] = useState(config.phone.primary);
  const [whatsappNumber, setWhatsappNumber] = useState(config.whatsapp.number);
  const [emailPrimary, setEmailPrimary] = useState(config.email.primary);
  const [streetAddress, setStreetAddress] = useState(config.address.street);
  const [landmark, setLandmark] = useState(config.address.landmark);
  const [operatingNotice, setOperatingNotice] = useState(config.operatingHours.notice);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({
      phone: {
        ...config.phone,
        primary: phoneRaw,
        display: phonePrimary,
      },
      whatsapp: {
        ...config.whatsapp,
        number: whatsappNumber,
        display: phonePrimary,
      },
      email: {
        ...config.email,
        primary: emailPrimary,
        support: emailPrimary,
      },
      address: {
        ...config.address,
        street: streetAddress,
        landmark: landmark,
        fullAddress: `${streetAddress}, ${landmark}, New Delhi, Delhi 110075`,
      },
      operatingHours: {
        ...config.operatingHours,
        notice: operatingNotice,
      },
    });
  };

  const filteredRequests = requests.filter((r) => {
    const matchesSearch =
      r.id.toLowerCase().includes(requestSearch.toLowerCase()) ||
      r.customerName.toLowerCase().includes(requestSearch.toLowerCase()) ||
      r.phone.includes(requestSearch) ||
      r.area.toLowerCase().includes(requestSearch.toLowerCase());
    const matchesStatus = requestStatusFilter === "All" || r.status === requestStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleConfirmAssignment = () => {
    if (!assigningJob || !selectedTechToAssign) return;
    assignTechnician(assigningJob.id, selectedTechToAssign);
    setAssigningJob(null);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#050b14] flex flex-col">
      <DemoModeBanner currentPanel="admin" />
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Admin Sidebar Navigation */}
        <aside className="w-full md:w-64 bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 p-4 shrink-0">
        <div>
          {/* Admin Header */}
          <div className="px-3 py-4 mb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                Operations Desk
              </span>
            </div>
            <div className="text-lg font-display font-extrabold text-white mt-0.5">
              HOME SPARK
            </div>
            <div className="text-[11px] text-slate-400">Delhi NCR Administration</div>
          </div>

          {/* Module Links */}
          <nav className="space-y-1 text-xs font-semibold">
            {[
              { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
              { id: "requests", label: "Service Requests & Jobs", icon: CalendarCheck, badge: requests.filter((r) => r.status === "Pending").length },
              { id: "technicians", label: "Field Technicians", icon: UserCheck },
              { id: "leads", label: "Lead Pipeline", icon: Users, badge: leads.filter((l) => l.status === "New").length },
              { id: "reviews", label: "Review Moderation", icon: MessageSquare, badge: adminReviews.filter((r) => r.status === "pending").length },
              { id: "products", label: "Product Inventory", icon: ShoppingBag },
              { id: "certificates", label: "Certificates & Audits", icon: Award },
              { id: "analytics", label: "Engagement & Funnel", icon: BarChart3 },
              { id: "settings", label: "Business Configuration", icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveModule(item.id as any)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-colors ${
                    isActive
                      ? "bg-aqua-600 text-white font-bold shadow-md shadow-aqua-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/70"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-1.5 py-0.2 rounded-md bg-rose-500 text-white text-[10px] font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-4 border-t border-slate-800 text-[11px] space-y-2">
          <button
            type="button"
            onClick={signOut}
            className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Session</span>
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-2 text-slate-400 hover:text-cyan-300 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open Public Website</span>
          </Link>
          <div className="px-2 text-slate-500">Platform v2.4 • Delhi NCR Base</div>
        </div>
      </aside>

      {/* Main Admin Workspace Area */}
      <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
        {/* Demo Mode Notice Banner */}
        {isDemoSession ? (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-xs">
            <Sparkles className="w-5 h-5 flex-shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold uppercase tracking-wider block mb-0.5 text-amber-900 dark:text-amber-200">
                DEMO MODE — Local Preview Data Only
              </strong>
              Operating in safe client-side demo mode. All operational statistics, customer bookings, leads, and dispatches are local mock records for UI demonstration. Production database and Supabase authentication remain untouched.
            </div>
          </div>
        ) : isBackendConfigured ? (
          <div className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs flex items-start gap-3 shadow-xs">
            <DbIcon className="w-5 h-5 flex-shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold uppercase tracking-wider block mb-0.5">
                Production Database Connected
              </strong>
              Connected to Supabase PostgreSQL with active Row Level Security (RLS), real-time channel dispatch synchronization, and persistent operational records.
            </div>
          </div>
        ) : (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-3 shadow-xs">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-amber-600 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold uppercase tracking-wider block mb-0.5">
                Backend Configuration Needed
              </strong>
              Operating in local development mode. Configure <code className="px-1 py-0.5 bg-amber-200/60 dark:bg-amber-900/60 rounded font-mono">.env.local</code> with your Supabase project keys to activate real cloud database persistence.
            </div>
          </div>
        )}

        {/* Module 1: Overview */}
        {activeModule === "overview" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Top Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white">
                  Operational Dashboard
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Live snapshot of technician dispatches, customer requests, and conversion
                  metrics.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveModule("requests")}
                  className="py-2.5 px-4 rounded-xl bg-aqua-600 hover:bg-aqua-500 text-white text-xs font-bold shadow-sm transition-all"
                >
                  Manage Service Requests
                </button>
              </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Total Requests</span>
                  <CalendarCheck className="w-5 h-5 text-aqua-600" />
                </div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono">
                  {metricsSummary.totalRequests}
                </div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Active session state</span>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Active Field Jobs</span>
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono">
                  {metricsSummary.activeJobs}
                </div>
                <div className="text-[11px] text-amber-600 dark:text-amber-400 font-semibold mt-1">
                  Direct dispatch coordination
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Completed Jobs</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                </div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono">
                  {metricsSummary.completedRequests}
                </div>
                <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
                  100% customer sign-off
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="flex items-center justify-between text-slate-400 mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider">Estimated Revenue</span>
                  <span className="text-xs font-mono font-bold text-slate-400">INR</span>
                </div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono">
                  ₹
                  {requests
                    .reduce((sum, r) => sum + (r.totalCost || 249), 0)
                    .toLocaleString("en-IN")}
                </div>
                <div className="text-[11px] text-slate-400 font-medium mt-1">
                  Includes spares & AMC billing
                </div>
              </div>
            </div>

            {/* Weekly Trends Chart (Clean Pure SVG / CSS Representation) */}
            <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Simulated Dispatch Activity (Demo Trend Data)
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Representative demonstration visualizer for operations tracking
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full">
                  Demo Visualization
                </span>
              </div>

              {/* Weekly bar visualizer */}
              <div className="h-44 flex items-end justify-between gap-2 pt-4 px-2">
                {[
                  { day: "Mon", count: 7, height: "60%" },
                  { day: "Tue", count: 9, height: "78%" },
                  { day: "Wed", count: 8, height: "70%" },
                  { day: "Thu", count: 11, height: "92%" },
                  { day: "Fri", count: 12, height: "100%" },
                  { day: "Sat", count: 14, height: "115%" },
                  { day: "Sun", count: 10, height: "85%" },
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                    <span className="text-[10px] font-mono font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                      {bar.count}
                    </span>
                    <div className="w-full max-w-[38px] bg-slate-100 dark:bg-navy-950 rounded-xl h-32 flex items-end p-1">
                      <div
                        style={{ height: bar.height }}
                        className="w-full bg-gradient-to-t from-aqua-600 to-cyan-400 rounded-lg transition-all duration-500 group-hover:from-aqua-500 group-hover:to-cyan-300"
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
                      {bar.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Requests Table Preview */}
            <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                  Live Service Inbound Queue
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveModule("requests")}
                  className="text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
                >
                  View All Requests ({requests.length})
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-navy-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-3">Ticket ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Service & Brand</th>
                      <th className="pb-3">Area</th>
                      <th className="pb-3">Assigned Tech</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                    {requests.slice(0, 5).map((req) => (
                      <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                        <td className="py-3 font-mono font-bold text-aqua-700 dark:text-cyan-400">
                          {req.id}
                        </td>
                        <td className="py-3 font-bold text-slate-900 dark:text-white">
                          {req.customerName}
                          <div className="text-[10px] text-slate-400 font-normal">{req.phone}</div>
                        </td>
                        <td className="py-3 text-slate-700 dark:text-slate-300">
                          {req.serviceType}
                          <div className="text-[10px] text-slate-400">{req.purifierBrand}</div>
                        </td>
                        <td className="py-3 text-slate-600 dark:text-slate-400">{req.area}</td>
                        <td className="py-3">
                          {req.assignedTechnicianName ? (
                            <span className="font-semibold text-slate-800 dark:text-white">
                              {req.assignedTechnicianName}
                            </span>
                          ) : (
                            <span className="text-rose-500 font-bold">Unassigned</span>
                          )}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              req.status === "Completed"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300"
                                : req.status === "In Progress"
                                ? "bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300"
                                : "bg-aqua-100 text-aqua-800 dark:bg-navy-800 dark:text-cyan-300"
                            }`}
                          >
                            {req.status}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setAssigningJob(req)}
                            className="text-[11px] font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
                          >
                            Assign / Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Module 2: Service Requests & Job Management */}
        {activeModule === "requests" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  Service Requests & Job Management
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Assign field technicians, transition job stages, and track doorstep resolution.
                </p>
              </div>

              {/* Search & Filter */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search customer, ID, phone..."
                    value={requestSearch}
                    onChange={(e) => setRequestSearch(e.target.value)}
                    className="pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs text-slate-900 dark:text-white"
                  />
                </div>

                <select
                  value={requestStatusFilter}
                  onChange={(e) => setRequestStatusFilter(e.target.value)}
                  className="p-2 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 text-xs font-semibold text-slate-900 dark:text-white"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Assigned">Assigned</option>
                  <option value="On The Way">On The Way</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            {/* Full Requests Data Table */}
            <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-800 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="pb-3">Ticket ID</th>
                    <th className="pb-3">Customer Details</th>
                    <th className="pb-3">Service & Brand</th>
                    <th className="pb-3">Address & Area</th>
                    <th className="pb-3">Assigned Tech</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3">TDS (In / Out)</th>
                    <th className="pb-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                  {filteredRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                      <td className="py-3.5 font-mono font-bold text-aqua-600 dark:text-cyan-400">
                        {req.id}
                      </td>
                      <td className="py-3.5 font-bold text-slate-900 dark:text-white">
                        {req.customerName}
                        <div className="text-[10px] text-slate-400 font-mono font-normal">
                          {req.phone}
                        </div>
                      </td>
                      <td className="py-3.5 text-slate-700 dark:text-slate-300">
                        {req.serviceType}
                        <div className="text-[10px] text-slate-400">{req.purifierBrand}</div>
                      </td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-300 max-w-xs truncate">
                        {req.address}
                        <div className="text-[10px] text-aqua-600 font-semibold">{req.area}</div>
                      </td>
                      <td className="py-3.5">
                        {req.assignedTechnicianName ? (
                          <div className="font-semibold text-slate-800 dark:text-white">
                            {req.assignedTechnicianName}
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setAssigningJob(req)}
                            className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 text-[10px] font-bold"
                          >
                            + Assign Now
                          </button>
                        )}
                      </td>
                      <td className="py-3.5">
                        <select
                          value={req.status}
                          onChange={(e) => updateJobStatus(req.id, e.target.value as JobStatus)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-[11px] font-bold"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Assigned">Assigned</option>
                          <option value="Accepted">Accepted</option>
                          <option value="On The Way">On The Way</option>
                          <option value="Reached">Reached</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3.5 font-mono text-[11px]">
                        {req.tdsReadingBefore ? (
                          <span>
                            {req.tdsReadingBefore} →{" "}
                            <strong className="text-emerald-600">{req.tdsReadingAfter || "?"}</strong> ppm
                          </span>
                        ) : (
                          <span className="text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-3.5 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => setAssigningJob(req)}
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:text-aqua-600"
                          title="Assign Technician"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                        </button>
                        <Link
                          href={`/track?id=${req.id}`}
                          target="_blank"
                          className="p-1.5 rounded-lg bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 hover:text-aqua-600 inline-block"
                          title="View Live Customer Tracking"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Module 3: Technicians Management */}
        {activeModule === "technicians" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  Field Technician Roster
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Verified technicians covering Dwarka, Janakpuri, Palam, and NCR sectors.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {technicians.map((tech) => (
                <div
                  key={tech.id}
                  className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-aqua-600 to-cyan-400 text-white flex items-center justify-center font-bold text-lg">
                        {tech.name[0]}
                      </div>
                      <select
                        value={tech.status}
                        onChange={(e) => updateTechnicianStatus(tech.id, e.target.value as any)}
                        className={`text-xs font-bold px-3 py-1 rounded-full border ${
                          tech.status === "Available"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300"
                            : tech.status === "Busy"
                            ? "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-slate-100 text-slate-600 border-slate-300 dark:bg-navy-800 dark:text-slate-400"
                        }`}
                      >
                        <option value="Available">Available</option>
                        <option value="Busy">Busy</option>
                        <option value="Offline">Offline</option>
                      </select>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {tech.name}
                    </h3>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                      {tech.phone}
                    </div>

                    <div className="mt-4 space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      <div>
                        <span className="text-slate-400">Coverage: </span>
                        <strong>{tech.serviceArea}</strong>
                      </div>
                      <div>
                        <span className="text-slate-400">Experience: </span>
                        <span>{tech.experienceYears} Years in RO Engineering</span>
                      </div>
                      <div>
                        <span className="text-slate-400">Completed Jobs: </span>
                        <strong className="text-emerald-600 font-mono">{tech.totalJobsCompleted}</strong>
                      </div>
                    </div>

                    {/* Skills pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tech.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-800 text-[10px] text-slate-600 dark:text-slate-300 font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-navy-800 flex items-center justify-between text-xs">
                    <a
                      href={`tel:${tech.phone}`}
                      className="text-aqua-600 dark:text-cyan-400 font-bold hover:underline"
                    >
                      Call Technician
                    </a>
                    <span className="text-slate-400">Rating: ★ {tech.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Module 4: Leads Pipeline */}
        {activeModule === "leads" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  Lead & Inquiry Management
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Tracks customer enquiries from Website, WhatsApp, Direct Calls & Product forms.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-navy-800 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="pb-3">Lead ID</th>
                    <th className="pb-3">Contact</th>
                    <th className="pb-3">Interest / Request</th>
                    <th className="pb-3">Source</th>
                    <th className="pb-3">Date</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50 dark:hover:bg-navy-800/40">
                      <td className="py-3 font-mono font-bold text-slate-400">{lead.id}</td>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">
                        {lead.name}
                        <div className="text-[10px] text-slate-400 font-mono font-normal">
                          {lead.phone}
                        </div>
                      </td>
                      <td className="py-3 text-slate-700 dark:text-slate-300 max-w-sm">
                        {lead.interest}
                        {lead.notes && (
                          <div className="text-[10px] text-slate-400 mt-0.5 italic">
                            &quot;{lead.notes}&quot;
                          </div>
                        )}
                      </td>
                      <td className="py-3">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-aqua-50 dark:bg-navy-800 text-aqua-700 dark:text-cyan-300">
                          {lead.source}
                        </span>
                      </td>
                      <td className="py-3 text-slate-500">{lead.date}</td>
                      <td className="py-3">
                        <select
                          value={lead.status}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                          className="p-1.5 rounded-lg border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-[11px] font-bold"
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Qualified">Qualified</option>
                          <option value="Converted">Converted</option>
                          <option value="Lost">Lost</option>
                        </select>
                      </td>
                      <td className="py-3 text-right">
                        <a
                          href={`tel:${lead.phone}`}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 hover:underline"
                        >
                          <PhoneCall className="w-3 h-3" />
                          <span>Call</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Module 5: Product Inventory */}
        {activeModule === "products" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  RO Products & Spares Inventory
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Manage availability, categories, and marketplace pricing.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-bold text-aqua-600 dark:text-cyan-400">{p.category}</span>
                      <button
                        type="button"
                        onClick={() => toggleProductAvailability(p.id)}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                          p.availability === "In Stock"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {p.availability} (Click to toggle)
                      </button>
                    </div>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                      {p.name}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-xs font-bold text-aqua-700 dark:text-cyan-400 bg-aqua-50 dark:bg-navy-800 px-2 py-0.5 rounded-md">
                        {p.priceDisplay || "Price on request"}
                      </span>
                    </div>

                    <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      Cap: {p.specifications.storageCapacity} • Tech: {p.specifications.purificationTechnology}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-navy-800 text-[11px] text-slate-400 flex items-center justify-between">
                    <span>Sample Evaluation Unit</span>
                    <Link
                      href="/products"
                      className="text-aqua-600 dark:text-cyan-400 font-bold hover:underline"
                    >
                      View Live Listing
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Module 6: Certificates */}
        {activeModule === "certificates" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Compliance & Certificate Vault
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Manage registered standard documents, ISO 9001:2015 renewals, and water quality audits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      {cert.documentType}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {cert.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>

                  <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl text-xs space-y-1">
                    <div>
                      <span className="text-slate-400">Reg No: </span>
                      <strong className="font-mono">{cert.certificateNumberPlaceholder}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Auditing Registrar: </span>
                      <span>{cert.issuingOrganization}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Validity: </span>
                      <span>{cert.issueDate} to {cert.validUntil}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400 text-[11px]">Uploadable PDF / JPG Asset</span>
                    <button
                      type="button"
                      onClick={() =>
                        addToast({
                          type: "info",
                          title: "Document Upload",
                          message: "Certificate document replacement dialog ready for admin file upload.",
                        })
                      }
                      className="text-xs font-bold text-aqua-600 dark:text-cyan-400 hover:underline"
                    >
                      Update / Upload New Document
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Module 7: Analytics */}
        {activeModule === "analytics" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div>
              <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Website Analytics & Lead Funnel (Demo Simulation)
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Simulated engagement and conversion metrics across digital touchpoints.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="text-xs font-bold text-slate-400 uppercase">Simulated Visitors</div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono mt-1">
                  1,480
                </div>
                <div className="text-[11px] text-emerald-600 mt-1 font-semibold">Demo Visitor Base</div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="text-xs font-bold text-slate-400 uppercase">WhatsApp Clicks</div>
                <div className="text-3xl font-display font-black text-[#25D366] font-mono mt-1">
                  142
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Simulated click counter</div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="text-xs font-bold text-slate-400 uppercase">Direct Call Clicks</div>
                <div className="text-3xl font-display font-black text-aqua-600 font-mono mt-1">
                  89
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Simulated call triggers</div>
              </div>

              <div className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm">
                <div className="text-xs font-bold text-slate-400 uppercase">Form Conversions</div>
                <div className="text-3xl font-display font-black text-slate-900 dark:text-white font-mono mt-1">
                  {metricsSummary.totalRequests}
                </div>
                <div className="text-[11px] text-emerald-600 mt-1 font-semibold">Active Session Bookings</div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-xs text-slate-500">
              <span className="font-bold text-slate-900 dark:text-white block mb-1">
                Data Integration Architecture:
              </span>
              This analytics architecture is prepared for plug-and-play hookup with Google Analytics 4
              (GA4), PostHog, or custom database event tables. Click metrics reflect live reactive UI
              interactions.
            </div>
          </div>
        )}

        {/* Module 8: Centralized Business Configuration Editor */}
        {activeModule === "settings" && (
          <div className="space-y-6 animate-in fade-in duration-200 max-w-3xl">
            <div>
              <h1 className="text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                Centralized Business Configuration
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Update Home Spark official phone numbers, WhatsApp, email, and address. Changes
                instantly propagate across all website buttons, headers, footers, and modals.
              </p>
            </div>

            <form
              onSubmit={handleSaveSettings}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm space-y-5 text-xs"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                    Helpline Phone (Display Format)
                  </label>
                  <input
                    type="text"
                    value={phonePrimary}
                    onChange={(e) => setPhonePrimary(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                    Helpline Phone (Raw Tel Dial Link)
                  </label>
                  <input
                    type="text"
                    value={phoneRaw}
                    onChange={(e) => setPhoneRaw(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                    WhatsApp Number (International format no +)
                  </label>
                  <input
                    type="text"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                    Official Email Address
                  </label>
                  <input
                    type="email"
                    value={emailPrimary}
                    onChange={(e) => setEmailPrimary(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                  Street Address
                </label>
                <input
                  type="text"
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                  Landmark
                </label>
                <input
                  type="text"
                  value={landmark}
                  onChange={(e) => setLandmark(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-800 dark:text-white uppercase tracking-wider mb-1.5">
                  Operating Hours Notice
                </label>
                <input
                  type="text"
                  value={operatingNotice}
                  onChange={(e) => setOperatingNotice(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-navy-700 bg-slate-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-navy-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={resetConfig}
                  className="text-xs text-slate-500 hover:text-rose-500 underline font-semibold"
                >
                  Reset to Defaults
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 text-white font-bold text-xs shadow-md shadow-aqua-600/25 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Business Configuration</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Module 9: Review Moderation */}
        {activeModule === "reviews" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-display font-extrabold text-slate-900 dark:text-white">
                  Customer Review Moderation
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Submissions default to pending. Only admin-approved reviews are visible on the public website.
                </p>
              </div>
            </div>

            {adminReviews.length === 0 ? (
              <div className="p-12 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 text-center max-w-lg mx-auto">
                <MessageSquare className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Reviews in Queue</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  When customers submit doorstep feedback, it will appear here for verification and approval.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adminReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-5 rounded-3xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-800 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="font-bold text-sm text-slate-900 dark:text-white">{rev.name}</div>
                          <div className="text-[11px] text-slate-500">{rev.service} • {new Date(rev.createdAt).toLocaleDateString("en-IN")}</div>
                        </div>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            rev.status === "approved"
                              ? "bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                              : rev.status === "rejected"
                              ? "bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800"
                              : "bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                          }`}
                        >
                          {rev.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-amber-400 mb-2">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>

                      <p className="text-xs text-slate-700 dark:text-slate-300 italic bg-slate-50 dark:bg-navy-950/50 p-3 rounded-2xl border border-slate-100 dark:border-navy-800/80">
                        &ldquo;{rev.review}&rdquo;
                      </p>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-navy-800">
                      {rev.status !== "approved" && (
                        <button
                          type="button"
                          onClick={() => handleModerateReview(rev.id, "approved")}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve for Website</span>
                        </button>
                      )}
                      {rev.status !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => handleModerateReview(rev.id, "rejected")}
                          className="px-3 py-1.5 rounded-xl bg-rose-600/10 hover:bg-rose-600/20 text-rose-700 dark:text-rose-300 text-xs font-bold transition-all"
                        >
                          Reject
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Modal: Assign Technician */}
        {assigningJob && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
            onClick={() => setAssigningJob(null)}
          >
            <div
              className="w-full max-w-md bg-white dark:bg-navy-900 rounded-3xl p-6 shadow-2xl border border-aqua-200 dark:border-navy-800 animate-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                Dispatch Field Technician
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Assign ticket #{assigningJob.id} for {assigningJob.customerName} ({assigningJob.area})
              </p>

              <div className="space-y-2 mb-6">
                {technicians.map((tech) => (
                  <label
                    key={tech.id}
                    className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-colors ${
                      selectedTechToAssign === tech.id
                        ? "border-aqua-600 bg-aqua-50 dark:bg-navy-800 text-slate-900 dark:text-white"
                        : "border-slate-200 dark:border-navy-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs">
                      <input
                        type="radio"
                        name="techSelection"
                        checked={selectedTechToAssign === tech.id}
                        onChange={() => setSelectedTechToAssign(tech.id)}
                        className="text-aqua-600"
                      />
                      <div>
                        <div className="font-bold">{tech.name}</div>
                        <div className="text-[11px] text-slate-500">{tech.serviceArea}</div>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        tech.status === "Available"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {tech.status}
                    </span>
                  </label>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setAssigningJob(null)}
                  className="px-4 py-2 rounded-xl text-slate-500 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmAssignment}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 text-white font-bold shadow-sm"
                >
                  Confirm Assignment
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      </div>
    </div>
  );
}
