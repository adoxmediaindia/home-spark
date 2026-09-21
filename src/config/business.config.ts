export interface BusinessConfig {
  brandName: string;
  legalEntity: string;
  tagline: string;
  slogan: string;
  businessCategory: string;
  phone: {
    isConfigured: boolean;
    primary: string;
    display: string;
    placeholderNotice: string;
  };
  whatsapp: {
    isConfigured: boolean;
    number: string;
    display: string;
    defaultMessage: string;
    serviceMessage: string;
    productMessage: string;
    amcMessage: string;
  };
  email: {
    primary: string;
    support: string;
  };
  address: {
    street: string;
    landmark: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    fullAddress: string;
    directionsUrl: string;
    isMapConfigured: boolean;
  };
  operatingHours: {
    days: string;
    timing: string;
    notice: string;
  };
  serviceAreaDescription: string;
  metricsNotice: string;
}

export const businessConfig: BusinessConfig = {
  brandName: "HOME SPARK",
  legalEntity: "Home Spark",
  tagline: "Pure Water. Professional Care.",
  slogan: "RO sales, installation, repair and maintenance — delivered by water purification experts.",
  businessCategory: "RO Water Purifier Sales & Services",
  phone: {
    isConfigured: false,
    primary: "",
    display: "PHONE_NUMBER_TO_BE_CONFIGURED",
    placeholderNotice: "Official phone number will be updated once active. Please email homesparkjee@gmail.com for inquiries.",
  },
  whatsapp: {
    isConfigured: false,
    number: "",
    display: "WHATSAPP_TO_BE_CONFIGURED",
    defaultMessage: "Hello Home Spark, I would like to enquire about your RO water purifier services.",
    serviceMessage: "Hello Home Spark, I need an RO technician visit for service/repair at my address.",
    productMessage: "Hello Home Spark, I am interested in purchasing an RO water purifier.",
    amcMessage: "Hello Home Spark, I want to enquire about your annual maintenance contract (AMC) plans.",
  },
  email: {
    primary: "homesparkjee@gmail.com",
    support: "homesparkjee@gmail.com",
  },
  address: {
    street: "Dwarka Sector 19",
    landmark: "Near Bihar Sadan",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    pincode: "110075",
    fullAddress: "Dwarka Sector 19, Near Bihar Sadan, Delhi",
    directionsUrl: "https://maps.google.com/?q=Dwarka+Sector+19+Near+Bihar+Sadan+Delhi",
    isMapConfigured: false,
  },
  operatingHours: {
    days: "Monday - Sunday",
    timing: "8:00 AM - 8:00 PM",
    notice: "Standard operating hours for service requests and consultations.",
  },
  serviceAreaDescription: "Doorstep RO service available across Delhi NCR upon request from our Dwarka Sector 19 base.",
  metricsNotice: "Metrics represent interactive demonstration data. Live analytics will be populated once connected to backend database.",
};

export const getWhatsAppLink = (customText?: string) => {
  const text = customText || businessConfig.whatsapp.defaultMessage;
  if (!businessConfig.whatsapp.isConfigured || !businessConfig.whatsapp.number) {
    // When WhatsApp is not yet configured with a real number, link to email or web inquiry
    return `mailto:${businessConfig.email.primary}?subject=Home%20Spark%20Inquiry&body=${encodeURIComponent(text)}`;
  }
  return `https://wa.me/${businessConfig.whatsapp.number}?text=${encodeURIComponent(text)}`;
};

export const getPhoneCallLink = () => {
  if (!businessConfig.phone.isConfigured || !businessConfig.phone.primary) {
    return `mailto:${businessConfig.email.primary}?subject=Service%20Call%20Request`;
  }
  return `tel:${businessConfig.phone.primary}`;
};
