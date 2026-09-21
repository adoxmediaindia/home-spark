/**
 * Supabase Environment Configuration & Validation Guard
 * Checks whether Supabase URL and Keys are set with real values.
 */

export const getSupabaseUrl = (): string => {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || "";
};

export const getSupabaseAnonKey = (): string => {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
};

export const getSupabaseServiceRoleKey = (): string => {
  if (typeof window !== "undefined") {
    return "";
  }
  return process.env.SUPABASE_SERVICE_ROLE_KEY || "";
};

/**
 * Validates whether the backend environment variables are genuinely configured
 * (i.e., not empty, not the placeholder text from .env.example).
 */
export const isSupabaseConfigured = (): boolean => {
  const url = getSupabaseUrl();
  const anonKey = getSupabaseAnonKey();

  if (!url || !anonKey) return false;
  if (url.includes("your-project.supabase.co")) return false;
  if (anonKey.includes("your-anon-key")) return false;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};
