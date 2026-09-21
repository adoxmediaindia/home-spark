import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { Database, UserRole } from "@/types/database.types";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const pathname = request.nextUrl.pathname;

  // Check if Supabase environment variables are configured
  const isConfigured =
    supabaseUrl &&
    supabaseAnonKey &&
    !supabaseUrl.includes("your-project.supabase.co") &&
    !supabaseAnonKey.includes("your-anon-key");

  // If visiting protected routes but Supabase is unconfigured, allow development access with warning header
  // or redirect to login
  const isProtectedAdmin = pathname.startsWith("/admin");
  const isProtectedTechnician = pathname.startsWith("/technician");

  // 0. Safe Local Demo Mode Check (Active strictly when NEXT_PUBLIC_DEMO_MODE === "true")
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";
  if (isDemoMode) {
    const demoCookie = request.cookies.get("hs_demo_session")?.value;

    if (pathname.startsWith("/auth/login") && demoCookie) {
      if (demoCookie === "admin") {
        return NextResponse.redirect(new URL("/admin", request.url));
      } else if (demoCookie === "technician") {
        return NextResponse.redirect(new URL("/technician", request.url));
      }
    }

    if (isProtectedAdmin) {
      if (demoCookie === "admin") {
        return response;
      }
      const redirectUrl = new URL("/auth/login", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      redirectUrl.searchParams.set("role", "admin");
      return NextResponse.redirect(redirectUrl);
    }

    if (isProtectedTechnician) {
      if (demoCookie === "technician" || demoCookie === "admin") {
        return response;
      }
      const redirectUrl = new URL("/auth/login", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      redirectUrl.searchParams.set("role", "technician");
      return NextResponse.redirect(redirectUrl);
    }
  }

  if (!isConfigured) {
    // When unconfigured and demo mode is off, allow developers to see the unconfigured state banner on portals
    return response;
  }

  // Create server client to check session and refresh cookies
  const supabase = createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return request.cookies.get(name)?.value;
      },
      set(name: string, value: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value,
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value,
          ...options,
        });
      },
      remove(name: string, options: CookieOptions) {
        request.cookies.set({
          name,
          value: "",
          ...options,
        });
        response = NextResponse.next({
          request: {
            headers: request.headers,
          },
        });
        response.cookies.set({
          name,
          value: "",
          ...options,
        });
      },
    },
  });

  // Refresh auth session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If path is an auth page (/auth/login) and user is already logged in, redirect them
  if (pathname.startsWith("/auth/login") && user) {
    // Fetch profile role
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    const role = profile?.role as UserRole | undefined;
    if (role === "admin") {
      return NextResponse.redirect(new URL("/admin", request.url));
    } else if (role === "technician") {
      return NextResponse.redirect(new URL("/technician", request.url));
    }
  }

  // 1. Guard /admin routes
  if (isProtectedAdmin) {
    if (!user) {
      const redirectUrl = new URL("/auth/login", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      redirectUrl.searchParams.set("role", "admin");
      return NextResponse.redirect(redirectUrl);
    }

    // Role check for admin
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      // Non-admin attempting to access admin portal
      const deniedUrl = new URL("/auth/login", request.url);
      deniedUrl.searchParams.set("error", "unauthorized_admin");
      return NextResponse.redirect(deniedUrl);
    }
  }

  // 2. Guard /technician routes
  if (isProtectedTechnician) {
    if (!user) {
      const redirectUrl = new URL("/auth/login", request.url);
      redirectUrl.searchParams.set("redirect", pathname);
      redirectUrl.searchParams.set("role", "technician");
      return NextResponse.redirect(redirectUrl);
    }

    // Role check for technician (admin also allowed to preview)
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "technician" && profile?.role !== "admin") {
      // Customer attempting to access technician portal
      const deniedUrl = new URL("/auth/login", request.url);
      deniedUrl.searchParams.set("error", "unauthorized_technician");
      return NextResponse.redirect(deniedUrl);
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/technician/:path*",
    "/auth/login",
  ],
};
