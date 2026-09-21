import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { initialLeads } from "@/data/initialStateData";
import { Lead } from "@/types";

/**
 * Fetches all leads for the admin pipeline.
 */
export async function fetchLeads(): Promise<Lead[]> {
  if (!isSupabaseConfigured()) {
    return initialLeads;
  }

  try {
    const supabase = createClient();
    if (!supabase) return initialLeads;

    const { data, error } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return initialLeads;
    }

    return data.map((l) => ({
      id: l.id,
      name: l.name,
      phone: l.phone,
      email: l.email || undefined,
      source: l.source as any,
      interest: l.interest || "General RO Consultation",
      status: l.status as any,
      date: new Date(l.created_at).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      notes: l.notes || undefined,
      assignedTo: l.assigned_to || undefined,
    }));
  } catch {
    return initialLeads;
  }
}

/**
 * Creates a new lead in Supabase.
 */
export async function createLead(lead: {
  name: string;
  phone: string;
  email?: string;
  source: string;
  interest?: string;
  status?: string;
  notes?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const { error } = await supabase.from("leads").insert({
      name: lead.name,
      phone: lead.phone.trim(),
      email: lead.email?.trim() || null,
      source: lead.source,
      interest: lead.interest || null,
      status: (lead.status as any) || "New",
      notes: lead.notes || null,
    });

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Updates lead status and notes in the pipeline.
 */
export async function updateLeadStatus(
  leadId: string,
  status: Lead["status"],
  notes?: string
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const payload: any = { status };
    if (notes) payload.notes = notes;

    const { error } = await supabase
      .from("leads")
      .update(payload)
      .eq("id", leadId);

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
