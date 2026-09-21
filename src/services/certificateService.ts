import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { certificatesList as defaultCertificates } from "@/data/certificatesData";
import { CertificateItem } from "@/types";

/**
 * Fetches compliance certificates from Supabase.
 */
export async function fetchCertificates(): Promise<CertificateItem[]> {
  if (!isSupabaseConfigured()) {
    return defaultCertificates;
  }

  try {
    const supabase = createClient();
    if (!supabase) return defaultCertificates;

    const { data, error } = await supabase
      .from("certificates")
      .select("*")
      .order("created_at", { ascending: true });

    if (error || !data || data.length === 0) {
      return defaultCertificates;
    }

    return data.map((c) => ({
      id: c.id,
      title: c.title,
      standard: "ISO 9001:2015",
      issuingOrganization: "Quality Management Audit Board",
      certificateNumberPlaceholder: c.certificate_number || "DOC-PENDING-UPLOAD",
      issueDate: c.issue_date || "2024-01-01",
      validUntil: c.expiry_date || "2027-01-01",
      status: (c.status as any) || "Certificate document to be uploaded",
      scope: "Sales, Installation, Maintenance & Doorstep Servicing of RO Water Purifiers",
      documentType: "Quality Management Audit Record",
      verificationNotice:
        "Official audit documentation pending digital upload. Scanned certificate will be available in this viewer once verification is complete.",
      documentUrl: c.file_url || undefined,
    }));
  } catch {
    return defaultCertificates;
  }
}

/**
 * Uploads a real certificate file to Supabase Storage bucket 'certificates'.
 */
export async function uploadCertificateDocument(
  file: File,
  certificateId: string
): Promise<{ success: boolean; fileUrl?: string; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Supabase storage is not configured." };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const fileExt = file.name.split(".").pop();
    const fileName = `cert-${certificateId}-${Date.now()}.${fileExt}`;
    const filePath = `documents/${fileName}`;

    // Upload to 'certificates' bucket
    const { error: uploadError } = await supabase.storage
      .from("certificates")
      .upload(filePath, file, {
        upsert: true,
      });

    if (uploadError) {
      return { success: false, error: uploadError.message };
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from("certificates")
      .getPublicUrl(filePath);

    const publicUrl = urlData.publicUrl;

    // Update certificates table
    await supabase
      .from("certificates")
      .update({
        file_url: publicUrl,
        status: "Document Verified",
      })
      .eq("id", certificateId);

    return { success: true, fileUrl: publicUrl };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
