export type ServiceCategory =
  | "RO Repair"
  | "RO Servicing"
  | "RO Installation"
  | "Filter Replacement"
  | "AMC Plans"
  | "General Inspection"
  | "Water Quality Testing";

export type JobStatus =
  | "Pending"
  | "Assigned"
  | "Accepted"
  | "On The Way"
  | "Reached"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type PaymentStatus = "Pending" | "Paid - Cash" | "Paid - UPI" | "Paid - Card" | "Covered by AMC";

export interface SparePartUsed {
  id: string;
  name: string;
  cost: number;
  quantity: number;
}

export interface JobTimelineEvent {
  title: string;
  status: JobStatus;
  timestamp: string;
  note?: string;
  completed: boolean;
}

export interface ServiceRequest {
  id: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  area: string;
  pincode?: string;
  serviceType: ServiceCategory;
  purifierBrand: string;
  preferredDate: string;
  preferredTime: string;
  problemDescription?: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  assignedTechnicianPhone?: string;
  scheduledSlot?: string;
  timeline: JobTimelineEvent[];
  tdsReadingBefore?: number;
  tdsReadingAfter?: number;
  partsUsed: SparePartUsed[];
  technicianNotes?: string;
  customerSignature?: string;
  paymentStatus: PaymentStatus;
  totalCost?: number;
}

export type ProductCategory =
  | "Domestic RO"
  | "Commercial RO"
  | "Under Sink RO"
  | "UV Purifiers"
  | "UF Purifiers"
  | "RO + UV"
  | "RO + UV + UF"
  | "Water Dispensers"
  | "Filters & Membranes"
  | "RO Accessories";

export interface ProductSpecification {
  purificationTechnology: string;
  storageCapacity: string;
  purificationRate: string;
  suitableForTds: string;
  dimensions: string;
  filterCartridges: string[];
  membraneType: string;
  bodyMaterial: string;
  powerConsumption: string;
  warrantyNotice: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  priceDisplay: string;
  rating?: number;
  reviewsCount?: number;
  isPopular?: boolean;
  isNew?: boolean;
  isDemoModel: boolean;
  availability: "In Stock" | "Available on Order" | "Out of Stock" | "Fast Dispatch";
  images: string[];
  specifications: ProductSpecification;
  keyFeatures: string[];
  installationInfo: string;
  warrantyInfo: string;
}

export interface ServiceDetail {
  id: string;
  title: ServiceCategory;
  tagline: string;
  estimatedPrice: string;
  duration: string;
  warranty: string;
  description: string;
  iconName: string;
  highlights: string[];
  includes: string[];
  recommendedInterval: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  standard: string;
  issuingOrganization: string;
  certificateNumberPlaceholder: string;
  issueDate: string;
  validUntil: string;
  status: "Certificate document to be uploaded" | "Document Verified";
  scope: string;
  documentType: string;
  verificationNotice: string;
  documentUrl?: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  location: string;
  rating: number;
  date: string;
  serviceUsed: string;
  purifierBrand: string;
  reviewText: string;
  verifiedCustomer: boolean;
  avatarPlaceholder?: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  interest: string;
  source: "Website" | "WhatsApp" | "Call" | "Product Enquiry" | "Service Booking" | "Contact Form";
  status: "New" | "Contacted" | "Qualified" | "Converted" | "Lost";
  date: string;
  notes?: string;
  assignedTo?: string;
  budget?: string;
}

export interface Technician {
  id: string;
  name: string;
  phone: string;
  email: string;
  serviceArea: string;
  experienceYears?: number;
  skills: string[];
  status: "Available" | "Busy" | "Offline";
  isDemoProfile: boolean;
  rating?: number;
  totalJobsCompleted: number;
  currentJobId?: string;
  joinedDate?: string;
}

export interface AnalyticsSummary {
  visitorCount: number;
  serviceRequestsCount: number;
  productEnquiriesCount: number;
  whatsappClicks: number;
  callClicks: number;
  conversionRate: number;
}
