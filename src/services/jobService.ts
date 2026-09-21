import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { JobStatus, ServiceRequest, SparePartUsed, Technician } from "@/types";

/**
 * Assigns a technician to a service request.
 * Creates or updates the `jobs` record and logs a timeline event in `job_updates`.
 */
export async function assignTechnicianToRequest(
  serviceRequestId: string,
  technicianId: string,
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase not configured." };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client available." };

    // Find the internal UUID of the service_request if passed a formatted ID
    let requestUuid = serviceRequestId;
    if (serviceRequestId.startsWith("HS-")) {
      const { data: req } = await supabase
        .from("service_requests")
        .select("id")
        .eq("request_id", serviceRequestId)
        .single();
      if (req) requestUuid = req.id;
    }

    // Check if a job already exists for this service request
    const { data: existingJobs } = await supabase
      .from("jobs")
      .select("id")
      .eq("service_request_id", requestUuid);

    let jobId = existingJobs?.[0]?.id;

    if (jobId) {
      // Update existing job
      await supabase
        .from("jobs")
        .update({
          technician_id: technicianId,
          status: "Assigned",
          assigned_at: new Date().toISOString(),
          notes: notes || null,
        })
        .eq("id", jobId);
    } else {
      // Create new job
      const { data: newJob, error: createError } = await supabase
        .from("jobs")
        .insert({
          service_request_id: requestUuid,
          technician_id: technicianId,
          status: "Assigned",
          assigned_at: new Date().toISOString(),
          notes: notes || null,
        })
        .select("id")
        .single();

      if (createError) {
        return { success: false, error: createError.message };
      }
      jobId = newJob.id;
    }

    // Update service_requests status
    await supabase
      .from("service_requests")
      .update({ status: "Assigned" })
      .eq("id", requestUuid);

    // Insert job update timeline entry
    await supabase.from("job_updates").insert({
      job_id: jobId,
      status: "Assigned",
      note: notes || "Technician assigned by Operations Desk.",
    });

    return { success: true };
  } catch (err: any) {
    console.error("assignTechnician error:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Updates a job's workflow status and appends a `job_updates` timeline event.
 */
export async function updateJobWorkflowStatus(
  jobId: string,
  newStatus: JobStatus,
  note?: string
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase not configured." };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client available." };

    const updatePayload: any = {
      status: newStatus,
    };

    if (newStatus === "In Progress") {
      updatePayload.started_at = new Date().toISOString();
    } else if (newStatus === "Completed") {
      updatePayload.completed_at = new Date().toISOString();
    }

    // 1. Update the job
    const { data: updatedJob, error: jobErr } = await supabase
      .from("jobs")
      .update(updatePayload)
      .eq("id", jobId)
      .select("service_request_id")
      .single();

    if (jobErr) return { success: false, error: jobErr.message };

    // 2. Update the parent service_requests status
    if (updatedJob?.service_request_id) {
      await supabase
        .from("service_requests")
        .update({ status: newStatus })
        .eq("id", updatedJob.service_request_id);
    }

    // 3. Insert job_updates timeline entry
    await supabase.from("job_updates").insert({
      job_id: jobId,
      status: newStatus,
      note: note || `Job transitioned to ${newStatus}`,
    });

    return { success: true };
  } catch (err: any) {
    console.error("updateJobWorkflowStatus error:", err);
    return { success: false, error: err.message };
  }
}

/**
 * Completes a job by recording TDS readings, parts used, customer signature,
 * notes, and setting status to 'Completed'.
 */
export async function submitJobCompletion(data: {
  jobId: string;
  rawTds: number;
  purifiedTds: number;
  parts: { part_name: string; quantity: number; notes?: string }[];
  notes?: string;
  signatureData?: string;
  paymentStatus?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase not configured." };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client available." };

    const { jobId, rawTds, purifiedTds, parts, notes, signatureData } = data;

    // 1. Insert TDS Readings
    if (rawTds !== undefined && purifiedTds !== undefined) {
      await supabase.from("tds_readings").insert({
        job_id: jobId,
        raw_tds: rawTds,
        purified_tds: purifiedTds,
        notes: `TDS Reduction: from ${rawTds} ppm down to ${purifiedTds} ppm.`,
      });
    }

    // 2. Insert Job Parts
    if (parts && parts.length > 0) {
      for (const part of parts) {
        await supabase.from("job_parts").insert({
          job_id: jobId,
          part_name: part.part_name,
          quantity: part.quantity || 1,
          notes: part.notes || null,
        });
      }
    }

    // 3. Insert Customer Signature
    if (signatureData) {
      await supabase.from("customer_signatures").insert({
        job_id: jobId,
        signature_data: signatureData,
      });
    }

    // 4. Transition Job to Completed
    return await updateJobWorkflowStatus(
      jobId,
      "Completed",
      notes || `Service completed. TDS reduced from ${rawTds} to ${purifiedTds} ppm.`
    );
  } catch (err: any) {
    console.error("submitJobCompletion error:", err);
    return { success: false, error: err.message };
  }
}
