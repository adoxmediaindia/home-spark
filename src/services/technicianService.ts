import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { JobStatus, ServiceRequest, SparePartUsed, Technician } from "@/types";

export interface TechnicianJobItem {
  id: string; // Job UUID
  serviceRequestId: string;
  requestId: string; // e.g. HS-2026-XXXX
  customerName: string;
  phone: string;
  address: string;
  serviceType: string;
  preferredDate: string;
  preferredTime: string;
  problemDescription?: string;
  status: JobStatus;
  scheduledAt?: string;
  assignedAt?: string;
  tdsBefore?: number;
  tdsAfter?: number;
  partsUsed: SparePartUsed[];
  notes?: string;
}

/**
 * Fetches all jobs assigned to a specific technician.
 */
export async function fetchTechnicianJobs(
  technicianUserId: string
): Promise<{ success: boolean; jobs: TechnicianJobItem[]; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true, jobs: [] };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, jobs: [], error: "No client." };

    const { data: jobsData, error } = await supabase
      .from("jobs")
      .select(`
        id,
        status,
        scheduled_at,
        assigned_at,
        notes,
        service_requests (
          id,
          request_id,
          name,
          phone,
          address,
          service_type,
          preferred_date,
          preferred_time,
          message
        ),
        tds_readings (
          raw_tds,
          purified_tds
        ),
        job_parts (
          id,
          part_name,
          quantity
        )
      `)
      .eq("technician_id", technicianUserId)
      .order("assigned_at", { ascending: false });

    if (error) {
      console.error("fetchTechnicianJobs error:", error);
      return { success: false, jobs: [], error: error.message };
    }

    const mapped: TechnicianJobItem[] = (jobsData || []).map((j: any) => {
      const req = j.service_requests;
      const tds = j.tds_readings?.[0];
      const parts: SparePartUsed[] = (j.job_parts || []).map((p: any) => ({
        id: p.id,
        name: p.part_name,
        quantity: p.quantity,
        cost: 0,
      }));

      return {
        id: j.id,
        serviceRequestId: req?.id || "",
        requestId: req?.request_id || "HS-2026-XXXX",
        customerName: req?.name || "Customer",
        phone: req?.phone || "",
        address: req?.address || "",
        serviceType: req?.service_type || "RO Service",
        preferredDate: req?.preferred_date || "Today",
        preferredTime: req?.preferred_time || "Standard Slot",
        problemDescription: req?.message || undefined,
        status: (j.status as JobStatus) || "Assigned",
        scheduledAt: j.scheduled_at || undefined,
        assignedAt: j.assigned_at || undefined,
        tdsBefore: tds ? Number(tds.raw_tds) : undefined,
        tdsAfter: tds ? Number(tds.purified_tds) : undefined,
        partsUsed: parts,
        notes: j.notes || undefined,
      };
    });

    return { success: true, jobs: mapped };
  } catch (err: any) {
    console.error("fetchTechnicianJobs catch:", err);
    return { success: false, jobs: [], error: err.message };
  }
}

/**
 * Updates technician availability status.
 */
export async function updateTechnicianStatus(
  userId: string,
  status: "Available" | "Busy" | "Offline"
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const { error } = await supabase
      .from("technician_profiles")
      .update({ status })
      .eq("user_id", userId);

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
