import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { ServiceCategory } from "@/types";

export interface BookingSubmissionData {
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  serviceType: ServiceCategory;
  purifierBrand: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
}

export interface BookingResponse {
  success: boolean;
  requestId?: string;
  error?: string;
}

/**
 * Creates a service request in Supabase and automatically logs a corresponding lead.
 */
export async function createServiceRequest(
  data: BookingSubmissionData
): Promise<BookingResponse> {
  const isConfigured = isSupabaseConfigured();

  // If Supabase is not configured, generate fallback format safely
  if (!isConfigured) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const fallbackId = `HS-2026-${randomNum}`;
    return {
      success: true,
      requestId: fallbackId,
    };
  }

  try {
    const supabase = createClient();
    if (!supabase) {
      throw new Error("Unable to initialize Supabase client.");
    }

    // Format a safe random ID in case DB sequence isn't used
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const candidateId = `HS-2026-${randomSuffix}`;

    // Insert into service_requests table
    const { data: requestRecord, error: requestError } = await supabase
      .from("service_requests")
      .insert({
        request_id: candidateId,
        name: data.customerName,
        phone: data.phone.trim(),
        email: data.email?.trim() || null,
        address: `${data.address} (${data.area})`,
        service_type: data.serviceType,
        preferred_date: data.preferredDate,
        preferred_time: data.preferredTime,
        message: data.message
          ? `${data.message} [Brand: ${data.purifierBrand}]`
          : `[Brand: ${data.purifierBrand}]`,
        status: "Pending",
      })
      .select("request_id")
      .single();

    if (requestError) {
      console.error("Supabase service_requests insert error:", requestError);
      return {
        success: false,
        error: requestError.message || "Failed to create service request in database.",
      };
    }

    const assignedId = requestRecord?.request_id || candidateId;

    // Auto-capture lead in the leads table
    try {
      await supabase.from("leads").insert({
        name: data.customerName,
        phone: data.phone.trim(),
        email: data.email?.trim() || null,
        source: "Service Booking",
        interest: `${data.serviceType} (${data.purifierBrand})`,
        status: "New",
        notes: `Auto-logged from booking #${assignedId}. Slot: ${data.preferredDate} (${data.preferredTime}). Address: ${data.address}, ${data.area}`,
      });
    } catch (leadErr) {
      console.warn("Notice: Lead auto-capture skipped or deferred:", leadErr);
    }

    return {
      success: true,
      requestId: assignedId,
    };
  } catch (err: any) {
    console.error("Booking service error:", err);
    return {
      success: false,
      error: err.message || "An unexpected error occurred while booking.",
    };
  }
}
