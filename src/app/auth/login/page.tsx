"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  UserCheck,
  LayoutDashboard,
  Users,
  Lock,
  Mail,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Info,
  ServerOff,
  Sparkles,
} from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { signInAction } from "@/app/auth/actions";
import { UserRole } from "@/types/database.types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { useApp } from "@/context/AppContext";
import {
  isDemoModeEnabled,
  validateDemoCredentials,
  DEMO_CREDENTIALS,
} from "@/lib/demo/demoConfig";

function LoginContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { startDemoSession } = useApp();

  const roleParam = searchParams.get("role") as UserRole | null;
  const redirectParam = searchParams.get("redirect") || "";
  const errorParam = searchParams.get("error");

  const [selectedRole, setSelectedRole] = useState<UserRole>(
    roleParam === "admin" ? "admin" : roleParam === "technician" ? "technician" : "technician"
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isBackendReady, setIsBackendReady] = useState(true);

  useEffect(() => {
    setIsBackendReady(isSupabaseConfigured());

    if (errorParam === "unauthorized_admin") {
      setErrorMessage("Access Denied: You must be an administrator to access the Operations Desk.");
      setSelectedRole("admin");
    } else if (errorParam === "unauthorized_technician") {
      setErrorMessage("Access Denied: You must be an authorized technician to access the Field Desk.");
      setSelectedRole("technician");
    }
  }, [errorParam]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      // 0. Safe Demo Mode Interception (Never contacts Supabase, client-side only)
      if (isDemoModeEnabled()) {
        const demoRole = validateDemoCredentials(email, password);
        if (demoRole) {
          startDemoSession(demoRole);
          const destination = redirectParam || (demoRole === "admin" ? "/admin" : "/technician");
          router.push(destination);
          return;
        }
      }

      if (!isBackendReady) {
        // In unconfigured development mode, provide helpful guidance
        setErrorMessage(
          "Supabase backend is not yet connected. Please copy .env.example to .env.local and enter your Supabase project keys."
        );
        setLoading(false);
        return;
      }

      const res = await signInAction(email, password, selectedRole);
      if (!res.success) {
        setErrorMessage(res.error || "Authentication failed. Please check your credentials.");
        setLoading(false);
        return;
      }

      // Success redirect
      const destination = redirectParam || res.redirectTo || "/";
      router.push(destination);
    } catch (err: any) {
      setErrorMessage(err.message || "An unexpected login error occurred.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050b14] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-cyan-500/10 via-aqua-500/5 to-transparent blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">
        {/* Brand Header */}
        <div className="flex justify-center mb-4">
          <BrandLogo size="lg" />
        </div>

        <h2 className="text-center text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-white tracking-tight">
          Portal Authentication
        </h2>
        <p className="mt-1 text-center text-xs text-slate-600 dark:text-slate-400">
          Secure Role-Based Access for Home Spark Operations
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4">
        <div className="bg-white dark:bg-navy-900/90 py-8 px-5 sm:px-10 shadow-2xl rounded-3xl border border-slate-200/80 dark:border-navy-800 backdrop-blur-xl">
          {/* Backend Status Warning if Unconfigured */}
          {!isBackendReady && (
            <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
              <div className="flex items-start gap-3">
                <ServerOff className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <div className="text-xs">
                  <div className="font-bold text-amber-900 dark:text-amber-300">
                    Supabase Not Configured
                  </div>
                  <div className="text-amber-700 dark:text-amber-400/90 mt-1 leading-relaxed">
                    Set up <code className="px-1 py-0.5 bg-amber-100 dark:bg-amber-900/60 rounded text-[11px] font-mono">.env.local</code> with your Supabase credentials to enable persistent auth and database storage.
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                    See <span className="font-mono underline">.env.example</span> for template instructions.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Safe Demo Mode Options (Visible ONLY when NEXT_PUBLIC_DEMO_MODE === "true") */}
          {isDemoModeEnabled() && (
            <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 via-cyan-500/10 to-sky-500/10 border-2 border-dashed border-cyan-400 dark:border-cyan-500/60 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-900 dark:text-white font-display">
                  <Sparkles className="w-4 h-4 text-amber-500 flex-shrink-0 animate-pulse" />
                  <span>DEMO MODE — Local Preview</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-100 dark:bg-cyan-900/80 font-bold text-cyan-800 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-700">
                  Safe In-Memory
                </span>
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                Client demonstration mode is active. Click a demo role below to launch a temporary local preview without sending any requests to Supabase:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {/* Admin Demo Button */}
                <button
                  type="button"
                  onClick={() => {
                    startDemoSession("admin");
                    router.push("/admin");
                  }}
                  className="p-3 rounded-xl border border-cyan-300 dark:border-cyan-700 bg-white/95 dark:bg-navy-800/90 hover:bg-cyan-50 dark:hover:bg-cyan-950/60 text-left transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-white">
                    <span className="flex items-center gap-1.5">
                      <LayoutDashboard className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                      ADMIN DEMO
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-400 font-mono mt-1 truncate">
                    {DEMO_CREDENTIALS.ADMIN.email}
                  </div>
                  <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    Pass: {DEMO_CREDENTIALS.ADMIN.password}
                  </div>
                  <div className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold mt-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span>Redirects to /admin</span>
                  </div>
                </button>

                {/* Technician Demo Button */}
                <button
                  type="button"
                  onClick={() => {
                    startDemoSession("technician");
                    router.push("/technician");
                  }}
                  className="p-3 rounded-xl border border-cyan-300 dark:border-cyan-700 bg-white/95 dark:bg-navy-800/90 hover:bg-cyan-50 dark:hover:bg-cyan-950/60 text-left transition-all shadow-xs group"
                >
                  <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-white">
                    <span className="flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-aqua-600 dark:text-aqua-400" />
                      TECHNICIAN DEMO
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-400 font-mono mt-1 truncate">
                    {DEMO_CREDENTIALS.TECHNICIAN.email}
                  </div>
                  <div className="text-[9px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                    Pass: {DEMO_CREDENTIALS.TECHNICIAN.password}
                  </div>
                  <div className="text-[9px] text-cyan-600 dark:text-cyan-400 font-bold mt-1.5 flex items-center gap-1">
                    <CheckCircle2 className="w-2.5 h-2.5" />
                    <span>Redirects to /technician</span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Role Switcher Tabs */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-navy-950/80 border border-slate-200 dark:border-navy-800 mb-6">
            <button
              type="button"
              onClick={() => setSelectedRole("technician")}
              className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-bold transition-all ${
                selectedRole === "technician"
                  ? "bg-white dark:bg-navy-800 text-aqua-700 dark:text-cyan-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <UserCheck className="w-4 h-4 mb-1" />
              <span>Technician</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("admin")}
              className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-bold transition-all ${
                selectedRole === "admin"
                  ? "bg-white dark:bg-navy-800 text-cyan-600 dark:text-cyan-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4 mb-1" />
              <span>Admin</span>
            </button>

            <button
              type="button"
              onClick={() => setSelectedRole("customer")}
              className={`flex flex-col items-center py-2 px-1 rounded-xl text-xs font-bold transition-all ${
                selectedRole === "customer"
                  ? "bg-white dark:bg-navy-800 text-aqua-700 dark:text-cyan-300 shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Users className="w-4 h-4 mb-1" />
              <span>Customer</span>
            </button>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/60 flex items-start gap-2.5 text-xs text-rose-800 dark:text-rose-300">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>{errorMessage}</div>
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Official Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@domain.com"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 font-sans"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-aqua-500 font-sans"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-aqua-600 to-cyan-600 hover:from-aqua-500 hover:to-cyan-500 text-white text-xs font-bold shadow-md shadow-aqua-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to {selectedRole.toUpperCase()} Desk</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Return to Public Website */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-aqua-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
          >
            <span>← Return to Home Spark Public Website</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#050b14] text-sm text-slate-500">
          Loading Authentication Gateway...
        </div>
      }
    >
      <LoginContent />
    </Suspense>
  );
}
