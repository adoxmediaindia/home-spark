"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Server, ServerOff, ShieldCheck, X } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const BackendStatusBanner: React.FC = () => {
  const [isConfigured, setIsConfigured] = useState<boolean>(true);
  const [dismissed, setDismissed] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    setIsConfigured(isSupabaseConfigured());
  }, []);

  if (!mounted || isConfigured || dismissed) return null;

  return (
    <aside
      aria-label="Database Configuration Status"
      className="bg-amber-500/10 border-b border-amber-500/20 text-amber-900 dark:text-amber-200 px-4 py-2 text-xs transition-all"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ServerOff className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          <span>
            <strong>Database Configuration Needed:</strong> Running in local development mode. Configure{" "}
            <code className="px-1 py-0.5 bg-amber-200/50 dark:bg-amber-900/40 rounded font-mono text-[11px]">
              .env.local
            </code>{" "}
            with Supabase credentials for real PostgreSQL persistence.
          </span>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="p-1 hover:bg-amber-500/20 rounded-md text-amber-700 dark:text-amber-300"
          title="Dismiss notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
