import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { businessConfig as defaultBusinessConfig, BusinessConfig } from "@/config/business.config";

/**
 * Loads centralized business settings from Supabase business_settings table.
 */
export async function fetchBusinessSettings(): Promise<BusinessConfig> {
  if (!isSupabaseConfigured()) {
    return defaultBusinessConfig;
  }

  try {
    const supabase = createClient();
    if (!supabase) return defaultBusinessConfig;

    const { data, error } = await supabase
      .from("business_settings")
      .select("key, value");

    if (error || !data || data.length === 0) {
      return defaultBusinessConfig;
    }

    const settingsMap = new Map(data.map((item) => [item.key, item.value]));
    const contactInfo = (settingsMap.get("contact_info") as any) || {};

    return {
      ...defaultBusinessConfig,
      phone: {
        ...defaultBusinessConfig.phone,
        ...(contactInfo.phone || {}),
      },
      whatsapp: {
        ...defaultBusinessConfig.whatsapp,
        ...(contactInfo.whatsapp || {}),
      },
      email: {
        ...defaultBusinessConfig.email,
        ...(contactInfo.email || {}),
      },
      address: {
        ...defaultBusinessConfig.address,
        ...(contactInfo.address || {}),
      },
      operatingHours: {
        ...defaultBusinessConfig.operatingHours,
        ...(contactInfo.operatingHours || {}),
      },
    };
  } catch (err) {
    console.warn("Notice: Falling back to static business configuration:", err);
    return defaultBusinessConfig;
  }
}

/**
 * Saves updated business settings into Supabase business_settings table.
 */
export async function saveBusinessSettings(
  updates: Partial<BusinessConfig>
): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    const payload = {
      phone: updates.phone,
      whatsapp: updates.whatsapp,
      email: updates.email,
      address: updates.address,
      operatingHours: updates.operatingHours,
    };

    const { error } = await supabase
      .from("business_settings")
      .upsert({
        key: "contact_info",
        value: payload as any,
        updated_at: new Date().toISOString(),
      });

    if (error) return { success: false, error: error.message };
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
