/**
 * SAFE LOCAL DEMO MODE UTILITIES
 * 
 * Used strictly for local client demonstrations of Admin and Technician portals.
 * Activated ONLY when NEXT_PUBLIC_DEMO_MODE === "true".
 * 
 * Never sends demo credentials to Supabase or creates production records.
 */

export const DEMO_CREDENTIALS = {
  ADMIN: {
    email: "admin-demo@homespark.local",
    password: "DemoAdmin123!",
    role: "admin" as const,
    name: "Demo Operations Administrator",
  },
  TECHNICIAN: {
    email: "technician-demo@homespark.local",
    password: "DemoTech123!",
    role: "technician" as const,
    name: "Demo Senior Field Technician",
  },
};

export const DEMO_COOKIE_NAME = "hs_demo_session";

export const isDemoModeEnabled = (): boolean => {
  return process.env.NEXT_PUBLIC_DEMO_MODE === "true";
};

export const validateDemoCredentials = (
  email: string,
  password: string
): "admin" | "technician" | null => {
  if (!isDemoModeEnabled()) return null;

  const normalizedEmail = email.trim().toLowerCase();

  if (
    normalizedEmail === DEMO_CREDENTIALS.ADMIN.email.toLowerCase() &&
    password === DEMO_CREDENTIALS.ADMIN.password
  ) {
    return "admin";
  }

  if (
    normalizedEmail === DEMO_CREDENTIALS.TECHNICIAN.email.toLowerCase() &&
    password === DEMO_CREDENTIALS.TECHNICIAN.password
  ) {
    return "technician";
  }

  return null;
};

export const setDemoCookie = (role: "admin" | "technician"): void => {
  if (typeof document === "undefined") return;
  // Expire when browser closes (session cookie), SameSite=Lax
  document.cookie = `${DEMO_COOKIE_NAME}=${role}; path=/; SameSite=Lax`;
  try {
    sessionStorage.setItem(DEMO_COOKIE_NAME, role);
  } catch {
    // Ignore storage issues in private browsing
  }
};

export const clearDemoCookie = (): void => {
  if (typeof document === "undefined") return;
  document.cookie = `${DEMO_COOKIE_NAME}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
  try {
    sessionStorage.removeItem(DEMO_COOKIE_NAME);
  } catch {
    // Ignore
  }
};

export const getDemoSessionRole = (): "admin" | "technician" | null => {
  if (typeof window === "undefined") return null;
  if (!isDemoModeEnabled()) return null;

  try {
    const sessionVal = sessionStorage.getItem(DEMO_COOKIE_NAME);
    if (sessionVal === "admin" || sessionVal === "technician") return sessionVal;
  } catch {
    // Fall back to cookie
  }

  const match = document.cookie.match(new RegExp(`(^|;\\s*)${DEMO_COOKIE_NAME}=([^;]*)`));
  const val = match ? decodeURIComponent(match[2]) : null;
  if (val === "admin" || val === "technician") return val;

  return null;
};
