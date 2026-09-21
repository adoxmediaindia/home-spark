"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { UserRole } from "@/types/database.types";

export interface AuthActionResult {
  success: boolean;
  error?: string;
  redirectTo?: string;
}

/**
 * Sign in with email and password
 */
export async function signInAction(
  email: string,
  password: string,
  intendedRole?: UserRole
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: "Supabase backend is not configured in .env.local. Please check .env.example for required settings.",
    };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { success: false, error: "Database client unavailable." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    return { success: false, error: error.message };
  }

  if (!data.user) {
    return { success: false, error: "Unable to retrieve authenticated user." };
  }

  // Verify role
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", data.user.id)
    .single();

  const userRole = (profile?.role as UserRole) || "customer";

  // Check role authorization if role was explicitly expected
  if (intendedRole && intendedRole !== userRole && userRole !== "admin") {
    await supabase.auth.signOut();
    return {
      success: false,
      error: `Access Denied: Your account role is "${userRole}", but you attempted to login as "${intendedRole}".`,
    };
  }

  revalidatePath("/", "layout");

  let destination = "/";
  if (userRole === "admin") {
    destination = "/admin";
  } else if (userRole === "technician") {
    destination = "/technician";
  }

  return { success: true, redirectTo: destination };
}

/**
 * Sign out action
 */
export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }

  revalidatePath("/", "layout");
  redirect("/auth/login");
}
