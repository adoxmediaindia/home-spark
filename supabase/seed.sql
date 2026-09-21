-- ==============================================================================
-- HOME SPARK — Production Seed Data
-- ==============================================================================
-- File: supabase/seed.sql
-- Strictly honest verified business records, seed products with is_demo: true,
-- and honest pending ISO 9001:2015 certification.
-- ==============================================================================

-- 1. BUSINESS SETTINGS
insert into public.business_settings (key, value)
values 
  ('brand_info', '{
    "name": "HOME SPARK",
    "legalName": "Home Spark RO Services",
    "tagline": "Pure Water. Professional Care.",
    "establishedYear": "2024",
    "businessType": "Sales, Installation, Repair & AMC Services",
    "areaOfOperation": "Dwarka & Delhi NCR"
  }'::jsonb),
  ('contact_info', '{
    "phone": {
      "primary": "",
      "display": "PHONE_NUMBER_TO_BE_CONFIGURED",
      "isConfigured": false
    },
    "whatsapp": {
      "number": "",
      "display": "PHONE_NUMBER_TO_BE_CONFIGURED",
      "isConfigured": false
    },
    "email": {
      "primary": "homesparkjee@gmail.com",
      "support": "homesparkjee@gmail.com"
    },
    "address": {
      "street": "Dwarka Sector 19",
      "landmark": "Near Bihar Sadan",
      "city": "Delhi",
      "state": "Delhi",
      "pincode": "110075",
      "country": "India",
      "fullAddress": "Dwarka Sector 19, Near Bihar Sadan, Delhi 110075",
      "directionsUrl": "https://maps.google.com/?q=Dwarka+Sector+19+Delhi"
    },
    "operatingHours": {
      "days": "Monday – Sunday",
      "hours": "08:30 AM – 08:30 PM",
      "notice": "Operating hours may vary during public holidays."
    }
  }'::jsonb)
on conflict (key) do update set value = excluded.value;

-- 2. CERTIFICATES (Honest ISO 9001:2015 record with document pending upload)
insert into public.certificates (title, certificate_type, certificate_number, issue_date, expiry_date, file_url, status)
values (
  'ISO 9001:2015 Quality Management System',
  'Quality Management',
  'DOC-PENDING-UPLOAD',
  '2024-01-01',
  '2027-01-01',
  null,
  'Certificate document to be uploaded'
)
on conflict do nothing;

-- 3. PRODUCTS (Seed evaluation products tagged is_demo: true)
insert into public.products (name, slug, category, description, specifications, price, availability, image_url, is_demo)
values
  (
    'AquaPrime Multi-Stage RO+UV System',
    'aquaprime-multi-stage-ro-uv',
    'RO + UV',
    'Flagship multi-stage domestic purification system engineered for high-TDS Delhi NCR groundwater. Features 80 GPD high-rejection membrane and dual mineral balance.',
    '{
      "purificationTechnology": "RO + UV + Mineralizer",
      "storageCapacity": "10 Litres Food-Grade Tank",
      "purificationRate": "15 L/hr",
      "suitableForTds": "Up to 2000 ppm",
      "dimensions": "410 x 260 x 520 mm",
      "membraneType": "Thin Film Composite (TFC) 80 GPD",
      "bodyMaterial": "ABS Engineered Plastic",
      "powerConsumption": "36 Watts",
      "filterCartridges": ["Spun Sediment 5-Micron", "Pre-Carbon Block", "RO Membrane", "Post Carbon with Minerals"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/aquaprime.svg',
    true
  ),
  (
    'Under-Sink Hydrostatic RO Unit',
    'undersink-hydrostatic-ro-unit',
    'Under Sink RO',
    'Space-saving under-counter RO purifier with an external 12-litre pressurized hydrostatic tank and lead-free brushed steel goose-neck faucet.',
    '{
      "purificationTechnology": "RO + Active Carbon Polisher",
      "storageCapacity": "12 Litres Hydrostatic Tank",
      "purificationRate": "15 L/hr",
      "suitableForTds": "Up to 1800 ppm",
      "dimensions": "380 x 200 x 450 mm",
      "membraneType": "75 GPD High Rejection TFC",
      "bodyMaterial": "Steel Frame & High-Impact Polymers",
      "powerConsumption": "32 Watts",
      "filterCartridges": ["Spun Polypropylene", "Granular Carbon", "RO Membrane", "Polishing Carbon"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/undersink.svg',
    true
  ),
  (
    'Domestic Countertop RO Purifier',
    'domestic-countertop-ro-purifier',
    'Domestic RO',
    'Compact wall-mount or countertop RO unit designed for compact apartments in Dwarka and urban residences. Transparent 8L storage with auto-cutoff.',
    '{
      "purificationTechnology": "RO + Sediment + Carbon",
      "storageCapacity": "8 Litres Tank",
      "purificationRate": "12 L/hr",
      "suitableForTds": "Up to 1500 ppm",
      "dimensions": "360 x 240 x 480 mm",
      "membraneType": "75 GPD RO Membrane",
      "bodyMaterial": "Food Grade ABS",
      "powerConsumption": "30 Watts",
      "filterCartridges": ["Sediment 5-Micron", "Carbon Block", "RO Membrane"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/domestic.svg',
    true
  ),
  (
    'Commercial RO Skid Plant 50 LPH',
    'commercial-ro-skid-plant-50-lph',
    'Commercial RO',
    'Heavy-duty semi-commercial RO plant for offices, small clinics, cafeterias, and commercial establishments in Delhi NCR. Dual 4040/2540 membranes with digital gauges.',
    '{
      "purificationTechnology": "Industrial Grade Multi-Stage RO",
      "storageCapacity": "Direct Flow (External Tank Compatible)",
      "purificationRate": "50 Litres / Hour",
      "suitableForTds": "Up to 2500 ppm",
      "dimensions": "600 x 450 x 1100 mm",
      "membraneType": "Dual High Flow Commercial Membranes",
      "bodyMaterial": "Powder Coated MS Skid Structure",
      "powerConsumption": "150 Watts",
      "filterCartridges": ["Jumbo 20-inch Sediment", "Jumbo 20-inch Carbon", "Twin RO Membranes"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/commercial.svg',
    true
  ),
  (
    'Online UV + Ultrafiltration Sterilizer',
    'online-uv-ultrafiltration-sterilizer',
    'UV Purifiers',
    'Non-RO water purifier for low-TDS municipal and piped water supply. Effectively eliminates bacteria and cysts without wastewater generation.',
    '{
      "purificationTechnology": "UV Chamber + 0.01µ Ultrafiltration",
      "storageCapacity": "Direct Flow",
      "purificationRate": "60 L/hr",
      "suitableForTds": "Suitable for TDS under 250 ppm",
      "dimensions": "320 x 140 x 390 mm",
      "membraneType": "0.01 Micron Hollow Fiber UF",
      "bodyMaterial": "Food Grade Polycarbonate & ABS",
      "powerConsumption": "16 Watts",
      "filterCartridges": ["Sediment Pre-Filter", "Carbon Block", "UF Membrane", "UV Chamber"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/uv-uf.svg',
    true
  ),
  (
    'Universal Multi-Brand Filter Cartridge Kit',
    'universal-filter-cartridge-kit',
    'Filters & Membranes',
    'Complete 4-piece replacement bundle compatible with major domestic RO brands (Kent, Aquaguard, Livpure, Pureit). Includes sediment, carbon, and inline polishers.',
    '{
      "purificationTechnology": "Replacement Filtration Media",
      "storageCapacity": "N/A (Replacement Cartridges)",
      "purificationRate": "Standard Flow Rate",
      "suitableForTds": "Universal Compatibility",
      "dimensions": "Universal 10-inch Standard Size",
      "membraneType": "Compatible with standard 75/80/100 GPD housings",
      "bodyMaterial": "Food Grade Polypropylene Housing",
      "powerConsumption": "0 Watts",
      "filterCartridges": ["Spun Sediment 10 inch", "Pre-Carbon Block 10 inch", "Post-Carbon Inline", "Connecting Elbows"]
    }'::jsonb,
    0,
    'Available on Order',
    '/images/products/cartridge-kit.svg',
    true
  )
on conflict (slug) do nothing;
