import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { JobStatus, ServiceRequest, SparePartUsed } from "@/types";

export interface TrackingResult {
  found: boolean;
  request?: ServiceRequest;
  error?: string;
}

/**
 * Searches for a service request by Request ID or Customer Phone.
 * Returns safe tracking timeline data without exposing sensitive technician credentials.
 */
export async function trackServiceRequest(
  searchTerm: string
): Promise<TrackingResult> {
  const cleaned = searchTerm.trim();
  if (!cleaned) {
    return { found: false, error: "Please provide a valid Request ID or Phone Number." };
  }

  if (!isSupabaseConfigured()) {
    return { found: false, error: "Backend not configured." };
  }

  try {
    const supabase = createClient();
    if (!supabase) {
      return { found: false, error: "Supabase client not available." };
    }

    // Search by request_id (exact case-insensitive) or by phone
    const digitsOnly = cleaned.replace(/\D/g, "");

    let query = supabase
      .from("service_requests")
      .select(`
        id,
        request_id,
        name,
        phone,
        email,
        address,
        service_type,
        preferred_date,
        preferred_time,
        message,
        status,
        created_at,
        updated_at,
        jobs (
          id,
          status,
          assigned_at,
          started_at,
          completed_at,
          notes,
          technician_id,
          profiles:technician_id (
            full_name,
            phone
          ),
          job_updates (
            id,
            status,
            note,
            created_at
          ),
          tds_readings (
            raw_tds,
            purified_tds,
            notes,
            created_at
          ),
          job_parts (
            id,
            part_name,
            quantity,
            notes
          ),
          customer_signatures (
            signature_data
          )
        )
      `);

    if (cleaned.toUpperCase().startsWith("HS-")) {
      query = query.ilike("request_id", cleaned);
    } else if (digitsOnly.length >= 10) {
      query = query.eq("phone", digitsOnly);
    } else {
      query = query.or(`request_id.ilike.%${cleaned}%,phone.ilike.%${cleaned}%`);
    }

    const { data: results, error } = await query.order("created_at", { ascending: false }).limit(1);

    if (error) {
      console.error("Tracking query error:", error);
      return { found: false, error: error.message };
    }

    if (!results || results.length === 0) {
      return { found: false };
    }

    const raw = results[0];
    const firstJob = raw.jobs && raw.jobs.length > 0 ? (raw.jobs[0] as any) : null;
    const techProfile = firstJob?.profiles;
    const tdsReading = firstJob?.tds_readings && firstJob.tds_readings.length > 0 ? firstJob.tds_readings[0] : null;

    // Construct clean timeline
    const timeline = [];
    timeline.push({
      title: "Service Request Booked",
      status: "Pending" as JobStatus,
      timestamp: new Date(raw.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      note: "Booking recorded online. Awaiting field technician assignment.",
      completed: true,
    });

    if (firstJob?.job_updates && firstJob.job_updates.length > 0) {
      for (const update of firstJob.job_updates) {
        timeline.push({
          title: update.status,
          status: update.status as JobStatus,
          timestamp: new Date(update.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          note: update.note || undefined,
          completed: true,
        });
      }
    } else if (firstJob) {
      timeline.push({
        title: "Technician Assigned",
        status: (firstJob.status as JobStatus) || "Assigned",
        timestamp: new Date(firstJob.assigned_at || raw.updated_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        note: techProfile?.full_name ? `Assigned to ${techProfile.full_name}` : "Assigned to field technician",
        completed: true,
      });
    }

    const partsUsed: SparePartUsed[] = (firstJob?.job_parts || []).map((p: any) => ({
      id: p.id,
      name: p.part_name,
      quantity: p.quantity,
      cost: 0,
    }));

    const mappedRequest: ServiceRequest = {
      id: raw.request_id,
      customerName: raw.name,
      phone: raw.phone,
      email: raw.email || undefined,
      address: raw.address,
      area: "Dwarka / Delhi NCR",
      serviceType: raw.service_type as any,
      purifierBrand: "Multi-Brand System",
      preferredDate: raw.preferred_date,
      preferredTime: raw.preferred_time,
      problemDescription: raw.message || undefined,
      status: (firstJob?.status || raw.status) as JobStatus,
      createdAt: raw.created_at,
      updatedAt: raw.updated_at,
      assignedTechnicianName: techProfile?.full_name || undefined,
      assignedTechnicianPhone: techProfile?.phone || undefined,
      timeline,
      tdsReadingBefore: tdsReading ? Number(tdsReading.raw_tds) : undefined,
      tdsReadingAfter: tdsReading ? Number(tdsReading.purified_tds) : undefined,
      partsUsed,
      technicianNotes: firstJob?.notes || undefined,
      customerSignature: firstJob?.customer_signatures?.[0]?.signature_data || undefined,
      paymentStatus: firstJob?.status === "Completed" ? "Paid - UPI" : "Pending",
    };

    return {
      found: true,
      request: mappedRequest,
    };
  } catch (err: any) {
    console.error("Tracking service error:", err);
    return { found: false, error: err.message };
  }
}
