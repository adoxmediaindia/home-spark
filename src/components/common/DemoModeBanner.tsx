"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Sparkles, LogOut, ShieldAlert, RefreshCw, Eye } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { isDemoModeEnabled } from "@/lib/demo/demoConfig";

interface DemoModeBannerProps {
  currentPanel: "admin" | "technician";
}

export const DemoModeBanner: React.FC<DemoModeBannerProps> = ({ currentPanel }) => {
  const { isDemoSession, demoRole, signOut, startDemoSession } = useApp();
  const router = useRouter();

  if (!isDemoModeEnabled() || !isDemoSession) {
    return null;
  }

  const handleSwitchRole = (targetRole: "admin" | "technician") => {
    startDemoSession(targetRole);
    router.push(targetRole === "admin" ? "/admin" : "/technician");
  };

  const handleExitDemo = () => {
    signOut();
    router.push("/auth/login");
  };

  return (
    <aside
      aria-label="Demo Mode Notice"
      className="sticky top-0 z-50 w-full bg-gradient-to-r from-amber-500 via-cyan-600 to-sky-600 text-white shadow-lg border-b border-amber-300/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        {/* Left: Badge and Notice */}
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/25 backdrop-blur-md border border-white/25 font-black uppercase tracking-wider text-[10px] text-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>DEMO MODE — Local Preview</span>
          </div>
          <p className="text-white/95 font-medium hidden md:inline text-[11px]">
            Previewing {currentPanel === "admin" ? "Operations Admin Desk" : "Field Technician Desk"} with mock local data.
            Supabase production auth & database are untouched.
          </p>
        </div>

        {/* Right: Quick Role Switch & Logout */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {currentPanel === "admin" ? (
            <button
              type="button"
              onClick={() => handleSwitchRole("technician")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold text-[11px] transition-colors border border-white/30"
              title="Switch to Technician Demo"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Technician Desk</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleSwitchRole("admin")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-bold text-[11px] transition-colors border border-white/30"
              title="Switch to Admin Demo"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Preview Admin Desk</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleExitDemo}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-rose-600/90 hover:bg-rose-700 text-white font-extrabold text-[11px] transition-colors shadow-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Exit Demo</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
