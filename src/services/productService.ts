import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { productsList as defaultProducts } from "@/data/productsData";
import { Product } from "@/types";

/**
 * Fetches products from Supabase with fallback to demo seed models.
 */
export async function fetchProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured()) {
    return defaultProducts;
  }

  try {
    const supabase = createClient();
    if (!supabase) return defaultProducts;

    const { data: dbProducts, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: true });

    if (error || !dbProducts || dbProducts.length === 0) {
      return defaultProducts;
    }

    return dbProducts.map((p) => {
      const specs = (p.specifications as any) || {};
      return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        category: p.category as any,
        tagline: specs.tagline || "Multi-Stage High TDS RO System",
        description: p.description,
        price: Number(p.price) || 0,
        priceDisplay: Number(p.price) > 0 ? `₹${p.price.toLocaleString("en-IN")}` : "Price on request",
        isDemoModel: p.is_demo,
        availability: p.availability as any,
        images: [p.image_url || "/images/products/aquaprime.svg"],
        specifications: {
          purificationTechnology: specs.purificationTechnology || "RO + UV",
          storageCapacity: specs.storageCapacity || "10 Litres",
          purificationRate: specs.purificationRate || "15 L/hr",
          suitableForTds: specs.suitableForTds || "Up to 2000 ppm",
          dimensions: specs.dimensions || "Standard",
          filterCartridges: specs.filterCartridges || ["Sediment", "Carbon", "RO"],
          membraneType: specs.membraneType || "75/80 GPD",
          bodyMaterial: specs.bodyMaterial || "Food Grade Polymer",
          powerConsumption: specs.powerConsumption || "36W",
          warrantyNotice: "Subject to inspection & installation terms.",
        },
        keyFeatures: specs.keyFeatures || [
          "High Rejection RO Membrane",
          "Food-Grade Water Storage",
          "Digital TDS Testing on Installation",
        ],
        installationInfo: "Professional doorstep installation available across Dwarka & Delhi NCR.",
        warrantyInfo: "Verified genuine spare parts and service support.",
      };
    });
  } catch (err) {
    console.warn("Notice: Falling back to seed products:", err);
    return defaultProducts;
  }
}

/**
 * Submits a product purchase enquiry and creates a lead.
 */
export async function submitProductEnquiry(enquiry: {
  productId?: string;
  productName: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}): Promise<{ success: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { success: true };
  }

  try {
    const supabase = createClient();
    if (!supabase) return { success: false, error: "No client." };

    // 1. Record in product_enquiries
    await supabase.from("product_enquiries").insert({
      product_id: enquiry.productId || null,
      name: enquiry.name,
      phone: enquiry.phone.trim(),
      email: enquiry.email?.trim() || null,
      message: enquiry.message || `Quotation requested for ${enquiry.productName}`,
      status: "new",
    });

    // 2. Auto-log in leads
    await supabase.from("leads").insert({
      name: enquiry.name,
      phone: enquiry.phone.trim(),
      email: enquiry.email?.trim() || null,
      source: "Product Enquiry",
      interest: `Purchase: ${enquiry.productName}`,
      status: "New",
      notes: enquiry.message || `Customer requested pricing & delivery details for ${enquiry.productName}`,
    });

    return { success: true };
  } catch (err: any) {
    console.error("submitProductEnquiry error:", err);
    return { success: false, error: err.message };
  }
}
