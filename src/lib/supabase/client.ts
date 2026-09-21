import { createBrowserClient } from "@supabase/ssr";
import { Database } from "@/types/database.types";
import { getSupabaseAnonKey, getSupabaseUrl, isSupabaseConfigured } from "./config";

let clientInstance: ReturnType<typeof createBrowserClient<Database>> | null = null;

/**
 * Creates or returns the singleton Supabase browser client.
 * Returns null if Supabase environment variables are not configured.
 */
export function createClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  if (!clientInstance) {
    clientInstance = createBrowserClient<Database>(
      getSupabaseUrl(),
      getSupabaseAnonKey()
    );
  }

  return clientInstance;
}

/**
 * Direct accessor that returns the browser client, throwing a descriptive error
 * only if a caller attempts an operation while unconfigured.
 */
export function getBrowserClient() {
  const client = createClient();
  if (!client) {
    throw new Error(
      "Supabase client is not configured. Please supply NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local"
    );
  }
  return client;
}
