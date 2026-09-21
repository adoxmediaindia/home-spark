import { createClient } from "@supabase/supabase-js";
import { Database } from "@/types/database.types";
import { getSupabaseServiceRoleKey, getSupabaseUrl, isSupabaseConfigured } from "./config";

/**
 * Creates a server-only administrative Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * NEVER IMPORT THIS FILE INTO CLIENT COMPONENTS.
 */
export function createAdminClient() {
  if (typeof window !== "undefined") {
    throw new Error("CRITICAL SECURITY VIOLATION: Admin client invoked on the client browser.");
  }

  if (!isSupabaseConfigured()) {
    return null;
  }

  const serviceRoleKey = getSupabaseServiceRoleKey();
  if (!serviceRoleKey || serviceRoleKey.includes("your-service-role-key")) {
    console.warn("SUPABASE_SERVICE_ROLE_KEY is not configured. Admin operations requiring service role will fail.");
    return null;
  }

  return createClient<Database>(getSupabaseUrl(), serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
