import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { customerReviewsList as defaultReviews } from "@/data/reviewsData";
import { CustomerReview } from "@/types";

export interface ReviewSubmissionInput {
  name: string;
  rating: number;
  review: string;
  service: string;
  location?: string;
}

/**
 * Submits a new customer review.
 * IMPORTANT: Reviews default to 'pending' moderation status and do NOT appear publicly
 * until an administrator approves them.
 */
export async function submitCustomerReview(
  input: ReviewSubmissionInput
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    // Graceful offline fallback
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "Supabase client not available." };

    const { error } = await supabase.from("reviews").insert({
      name: input.name.trim(),
      rating: Math.max(1, Math.min(5, input.rating)),
      review: input.review.trim(),
      service: input.service || "RO Servicing",
      status: "pending",
    });

    if (error) {
      console.error("submitCustomerReview error:", error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    console.error("submitCustomerReview catch:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Fetches only APPROVED reviews for public display on the homepage.
 */
export async function fetchApprovedReviews(): Promise<CustomerReview[]> {
  if (!isSupabaseConfigured()) {
    return defaultReviews;
  }

  try {
    const supabase = createClient();
    if (!supabase) return defaultReviews;

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (error || !data) {
      return defaultReviews;
    }

    return data.map((r) => ({
      id: r.id,
      customerName: r.name,
      location: "Delhi NCR",
      rating: r.rating,
      date: new Date(r.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      serviceUsed: r.service,
      purifierBrand: "Multi-Brand RO",
      reviewText: r.review,
      verifiedCustomer: true,
    }));
  } catch {
    return defaultReviews;
  }
}

/**
 * Fetches all reviews (pending, approved, rejected) for administrative moderation.
 */
export async function fetchAllReviewsForAdmin(): Promise<
  { id: string; name: string; rating: number; review: string; service: string; status: string; createdAt: string }[]
> {
  if (!isSupabaseConfigured()) {
    return [];
  }

  try {
    const supabase = createClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data) return [];

    return data.map((r) => ({
      id: r.id,
      name: r.name,
      rating: r.rating,
      review: r.review,
      service: r.service,
      status: r.status,
      createdAt: r.created_at,
    }));
  } catch {
    return [];
  }
}

/**
 * Moderates a review by setting status to 'approved' or 'rejected'.
 */
export async function moderateReview(
  reviewId: string,
  status: "approved" | "rejected"
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const { error } = await supabase
      .from("reviews")
      .update({ status })
      .eq("id", reviewId);

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
