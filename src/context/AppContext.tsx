"use client";

import React, { createContext, useContext, useEffect, useState, useMemo, useCallback } from "react";
import { businessConfig as defaultBusinessConfig, BusinessConfig } from "@/config/business.config";
import { initialLeads, initialServiceRequests, initialTechnicians } from "@/data/initialStateData";
import { productsList as defaultProducts } from "@/data/productsData";
import { certificatesList as defaultCertificates } from "@/data/certificatesData";
import {
  CertificateItem,
  JobStatus,
  Lead,
  PaymentStatus,
  Product,
  ServiceCategory,
  ServiceRequest,
  SparePartUsed,
  Technician,
} from "@/types";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { UserRole } from "@/types/database.types";
import { createServiceRequest as createServiceRequestInDb } from "@/services/bookingService";
import { assignTechnicianToRequest, updateJobWorkflowStatus, submitJobCompletion } from "@/services/jobService";
import { createLead as createLeadInDb, updateLeadStatus as updateLeadStatusInDb } from "@/services/leadService";
import { fetchBusinessSettings, saveBusinessSettings } from "@/services/settingsService";
import { fetchProducts } from "@/services/productService";
import { fetchCertificates } from "@/services/certificateService";
import {
  isDemoModeEnabled,
  getDemoSessionRole,
  setDemoCookie,
  clearDemoCookie,
  DEMO_CREDENTIALS,
} from "@/lib/demo/demoConfig";

interface ToastNotification {
  id: string;
  type: "success" | "info" | "warning" | "error";
  title: string;
  message: string;
}

interface AppContextType {
  // Safe Local Demo Mode (Activated strictly via NEXT_PUBLIC_DEMO_MODE=true)
  isDemoSession: boolean;
  demoRole: "admin" | "technician" | null;
  startDemoSession: (role: "admin" | "technician") => void;
  endDemoSession: () => void;

  // Theme
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (dark: boolean) => void;

  // Backend & Auth
  isBackendConfigured: boolean;
  currentUser: any | null;
  userRole: UserRole | null;
  signOut: () => Promise<void>;
  refreshBackendData: () => Promise<void>;

  // Business Config
  config: BusinessConfig;
  updateConfig: (newConfig: Partial<BusinessConfig>) => Promise<void>;
  resetConfig: () => void;

  // Service Requests & Jobs
  requests: ServiceRequest[];
  createServiceRequest: (
    data: Omit<
      ServiceRequest,
      "id" | "status" | "createdAt" | "updatedAt" | "timeline" | "partsUsed" | "paymentStatus"
    >
  ) => Promise<string>;
  updateJobStatus: (id: string, newStatus: JobStatus, note?: string) => Promise<void>;
  assignTechnician: (jobId: string, technicianId: string) => Promise<void>;
  updateJobDetails: (
    jobId: string,
    updates: {
      tdsReadingBefore?: number;
      tdsReadingAfter?: number;
      partsUsed?: SparePartUsed[];
      technicianNotes?: string;
      customerSignature?: string;
      paymentStatus?: PaymentStatus;
      totalCost?: number;
    }
  ) => Promise<void>;
  getRequestById: (id: string) => ServiceRequest | undefined;

  // Technicians
  technicians: Technician[];
  updateTechnicianStatus: (id: string, status: "Available" | "Busy" | "Offline") => void;

  // Leads
  leads: Lead[];
  addLead: (lead: Omit<Lead, "id" | "date">) => Promise<void>;
  updateLeadStatus: (id: string, status: Lead["status"], notes?: string) => Promise<void>;

  // Products
  products: Product[];
  toggleProductAvailability: (productId: string) => void;

  // Certificates
  certificates: CertificateItem[];
  activeCertificateModal: CertificateItem | null;
  openCertificateModal: (cert: CertificateItem) => void;
  closeCertificateModal: () => void;

  // Modals & Triggers
  isPhoneModalOpen: boolean;
  openPhoneModal: () => void;
  closePhoneModal: () => void;

  activeProductModal: Product | null;
  openProductModal: (prod: Product) => void;
  closeProductModal: () => void;

  // Toasts
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, "id">) => void;
  removeToast: (id: string) => void;

  // Metrics
  metricsSummary: {
    totalRequests: number;
    completedRequests: number;
    activeJobs: number;
    totalLeads: number;
    tdsTestsCount: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  THEME: "hs_theme_pref",
  CONFIG: "hs_business_config",
  REQUESTS: "hs_service_requests",
  LEADS: "hs_leads",
  TECHNICIANS: "hs_technicians",
  PRODUCTS: "hs_products",
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme state
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isMounted, setIsMounted] = useState<boolean>(false);

  // Backend configuration state
  const [isBackendReady, setIsBackendReady] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  const [userRole, setUserRole] = useState<UserRole | null>(null);

  // Safe Local Demo Mode state (Active only when NEXT_PUBLIC_DEMO_MODE === "true")
  const [isDemoSession, setIsDemoSession] = useState<boolean>(false);
  const [demoRole, setDemoRole] = useState<"admin" | "technician" | null>(null);

  const startDemoSession = useCallback((role: "admin" | "technician") => {
    if (!isDemoModeEnabled()) return;
    setIsDemoSession(true);
    setDemoRole(role);
    setUserRole(role);
    setCurrentUser({
      id: `demo-${role}-id`,
      email: DEMO_CREDENTIALS[role === "admin" ? "ADMIN" : "TECHNICIAN"].email,
      user_metadata: {
        full_name: DEMO_CREDENTIALS[role === "admin" ? "ADMIN" : "TECHNICIAN"].name,
      },
    });
    setDemoCookie(role);
    // Populate with fresh initial mock data for demo preview
    setRequests(initialServiceRequests);
    setTechnicians(initialTechnicians);
    setLeads(initialLeads);
    setProducts(defaultProducts);
    setCertificates(defaultCertificates);
  }, []);

  const endDemoSession = useCallback(() => {
    setIsDemoSession(false);
    setDemoRole(null);
    clearDemoCookie();
    setCurrentUser(null);
    setUserRole(null);
  }, []);

  // Business config state
  const [config, setConfig] = useState<BusinessConfig>(defaultBusinessConfig);

  // Entities state
  const [requests, setRequests] = useState<ServiceRequest[]>(initialServiceRequests);
  const [technicians, setTechnicians] = useState<Technician[]>(initialTechnicians);
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [certificates, setCertificates] = useState<CertificateItem[]>(defaultCertificates);

  // Modals state
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [activeCertificateModal, setActiveCertificateModal] = useState<CertificateItem | null>(null);
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const addToast = useCallback((toast: Omit<ToastNotification, "id">) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch real data from Supabase if configured
  const refreshBackendData = useCallback(async () => {
    if (!isSupabaseConfigured()) return;

    try {
      const supabase = createClient();
      if (!supabase) return;

      // 1. Fetch Business Settings
      const dbConfig = await fetchBusinessSettings();
      setConfig(dbConfig);

      // 2. Fetch Products
      const dbProducts = await fetchProducts();
      if (dbProducts && dbProducts.length > 0) setProducts(dbProducts);

      // 3. Fetch Certificates
      const dbCerts = await fetchCertificates();
      if (dbCerts && dbCerts.length > 0) setCertificates(dbCerts);

      // 4. Fetch Service Requests & Jobs
      const { data: dbRequests, error: reqErr } = await supabase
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
              purified_tds
            ),
            job_parts (
              id,
              part_name,
              quantity
            ),
            customer_signatures (
              signature_data
            )
          )
        `)
        .order("created_at", { ascending: false });

      if (!reqErr && dbRequests) {
        const mappedRequests: ServiceRequest[] = dbRequests.map((r: any) => {
          const firstJob = r.jobs?.[0];
          const tech = firstJob?.profiles;
          const tds = firstJob?.tds_readings?.[0];
          const parts: SparePartUsed[] = (firstJob?.job_parts || []).map((p: any) => ({
            id: p.id,
            name: p.part_name,
            quantity: p.quantity,
            cost: 0,
          }));

          const timeline = (firstJob?.job_updates || []).map((u: any) => ({
            title: u.status,
            status: u.status as JobStatus,
            timestamp: new Date(u.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            note: u.note || undefined,
            completed: true,
          }));

          if (timeline.length === 0) {
            timeline.push({
              title: "Request Received",
              status: "Pending" as JobStatus,
              timestamp: new Date(r.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              note: "Service request booked online.",
              completed: true,
            });
          }

          return {
            id: r.request_id,
            customerName: r.name,
            phone: r.phone,
            email: r.email || undefined,
            address: r.address,
            area: "Dwarka / Delhi NCR",
            serviceType: r.service_type as any,
            purifierBrand: "Multi-Brand System",
            preferredDate: r.preferred_date,
            preferredTime: r.preferred_time,
            problemDescription: r.message || undefined,
            status: (firstJob?.status || r.status) as JobStatus,
            createdAt: r.created_at,
            updatedAt: r.updated_at,
            assignedTechnicianId: firstJob?.technician_id || undefined,
            assignedTechnicianName: tech?.full_name || undefined,
            assignedTechnicianPhone: tech?.phone || undefined,
            timeline,
            tdsReadingBefore: tds ? Number(tds.raw_tds) : undefined,
            tdsReadingAfter: tds ? Number(tds.purified_tds) : undefined,
            partsUsed: parts,
            technicianNotes: firstJob?.notes || undefined,
            customerSignature: firstJob?.customer_signatures?.[0]?.signature_data || undefined,
            paymentStatus: firstJob?.status === "Completed" ? "Paid - UPI" : "Pending",
          };
        });

        setRequests(mappedRequests);
      }

      // 5. Fetch Leads
      const { data: dbLeads, error: leadErr } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (!leadErr && dbLeads) {
        setLeads(
          dbLeads.map((l: any) => ({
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
          }))
        );
      }

      // 6. Fetch Technicians
      const { data: dbTechs, error: techErr } = await supabase
        .from("profiles")
        .select(`
          id,
          full_name,
          email,
          phone,
          avatar_url,
          created_at,
          technician_profiles (
            skills,
            service_area,
            status
          )
        `)
        .eq("role", "technician");

      if (!techErr && dbTechs && dbTechs.length > 0) {
        setTechnicians(
          dbTechs.map((t: any) => {
            const tp = Array.isArray(t.technician_profiles) ? t.technician_profiles[0] : t.technician_profiles;
            return {
              id: t.id,
              name: t.full_name || "Field Technician",
              phone: t.phone || "",
              email: t.email || "",
              serviceArea: tp?.service_area || "Dwarka Sector 19 & Delhi NCR",
              skills: (tp?.skills as string[]) || ["RO Service & Multi-Stage Filtration"],
              status: (tp?.status as any) || "Available",
              isDemoProfile: false,
              totalJobsCompleted: 0,
              joinedDate: t.created_at,
            };
          })
        );
      }
    } catch (e) {
      console.warn("Notice: Error synchronizing backend data:", e);
    }
  }, []);

  // Initialize client state, theme, and Supabase listener
  useEffect(() => {
    setIsMounted(true);
    const configured = isSupabaseConfigured();
    setIsBackendReady(configured);

    try {
      // Theme (supports URL override ?theme=light / ?theme=dark, then localStorage, then system)
      const urlParams = new URLSearchParams(window.location.search);
      const urlTheme = urlParams.get("theme");
      const savedTheme = (urlTheme === "dark" || urlTheme === "light") ? urlTheme : localStorage.getItem(STORAGE_KEYS.THEME);
      if (savedTheme) {
        setIsDark(savedTheme === "dark");
        if (savedTheme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setIsDark(prefersDark);
        if (prefersDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }

      // If Demo Mode is enabled, check for existing active demo session
      if (isDemoModeEnabled()) {
        const activeDemoRole = getDemoSessionRole();
        if (activeDemoRole) {
          setIsDemoSession(true);
          setDemoRole(activeDemoRole);
          setUserRole(activeDemoRole);
          setCurrentUser({
            id: `demo-${activeDemoRole}-id`,
            email: DEMO_CREDENTIALS[activeDemoRole === "admin" ? "ADMIN" : "TECHNICIAN"].email,
            user_metadata: {
              full_name: DEMO_CREDENTIALS[activeDemoRole === "admin" ? "ADMIN" : "TECHNICIAN"].name,
            },
          });
          return;
        }
      }

      if (configured) {
        const supabase = createClient();
        if (supabase) {
          // Check active session
          supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
              setCurrentUser(session.user);
              // Fetch user profile role
              supabase
                .from("profiles")
                .select("role")
                .eq("id", session.user.id)
                .single()
                .then(({ data: profile }) => {
                  setUserRole((profile?.role as UserRole) || "customer");
                });
            }
          });

          // Auth state change subscription
          const {
            data: { subscription: authSub },
          } = supabase.auth.onAuthStateChange(async (_event, session) => {
            if (session?.user) {
              setCurrentUser(session.user);
              const { data: profile } = await supabase
                .from("profiles")
                .select("role")
                .eq("id", session.user.id)
                .single();
              setUserRole((profile?.role as UserRole) || "customer");
            } else {
              setCurrentUser(null);
              setUserRole(null);
            }
          });

          // Fetch initial database records
          refreshBackendData();

          // Realtime listener for incoming bookings & job status changes
          const channel = supabase
            .channel("realtime_ops")
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "service_requests" },
              () => {
                refreshBackendData();
              }
            )
            .on(
              "postgres_changes",
              { event: "*", schema: "public", table: "jobs" },
              () => {
                refreshBackendData();
              }
            )
            .subscribe();

          return () => {
            authSub.unsubscribe();
            supabase.removeChannel(channel);
          };
        }
      } else {
        // Fallback to localStorage in unconfigured development mode
        const savedConfig = localStorage.getItem(STORAGE_KEYS.CONFIG);
        if (savedConfig) setConfig(JSON.parse(savedConfig));

        const savedRequests = localStorage.getItem(STORAGE_KEYS.REQUESTS);
        if (savedRequests) setRequests(JSON.parse(savedRequests));

        const savedTechnicians = localStorage.getItem(STORAGE_KEYS.TECHNICIANS);
        if (savedTechnicians) setTechnicians(JSON.parse(savedTechnicians));

        const savedLeads = localStorage.getItem(STORAGE_KEYS.LEADS);
        if (savedLeads) setLeads(JSON.parse(savedLeads));

        const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        if (savedProducts) setProducts(JSON.parse(savedProducts));
      }
    } catch (e) {
      console.warn("Error reading state:", e);
    }
  }, [refreshBackendData]);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    setIsDark(nextTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.THEME, nextTheme ? "dark" : "light");
      if (nextTheme) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  const setTheme = (dark: boolean) => {
    setIsDark(dark);
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.THEME, dark ? "dark" : "light");
      if (dark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  const signOut = async () => {
    if (isDemoSession) {
      endDemoSession();
      return;
    }
    if (isBackendReady) {
      const supabase = createClient();
      if (supabase) {
        await supabase.auth.signOut();
      }
    }
    setCurrentUser(null);
    setUserRole(null);
  };

  const updateConfig = async (newConfig: Partial<BusinessConfig>) => {
    const updated = { ...config, ...newConfig };
    setConfig(updated);

    if (isBackendReady) {
      await saveBusinessSettings(newConfig);
    } else if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(updated));
    }

    addToast({
      type: "success",
      title: "Settings Saved",
      message: "Business information & contact settings updated successfully.",
    });
  };

  const resetConfig = () => {
    setConfig(defaultBusinessConfig);
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.CONFIG);
    }
    addToast({
      type: "info",
      title: "Reset Completed",
      message: "Restored default business configuration.",
    });
  };

  const createServiceRequest = async (
    data: Omit<
      ServiceRequest,
      "id" | "status" | "createdAt" | "updatedAt" | "timeline" | "partsUsed" | "paymentStatus"
    >
  ): Promise<string> => {
    let assignedId: string;

    if (isBackendReady) {
      const res = await createServiceRequestInDb({
        customerName: data.customerName,
        phone: data.phone,
        email: data.email,
        address: data.address,
        area: data.area,
        serviceType: data.serviceType,
        purifierBrand: data.purifierBrand,
        preferredDate: data.preferredDate,
        preferredTime: data.preferredTime,
        message: data.problemDescription,
      });

      if (!res.success || !res.requestId) {
        throw new Error(res.error || "Failed to log service request.");
      }
      assignedId = res.requestId;
      refreshBackendData();
    } else {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      assignedId = `HS-2026-${randomNum}`;
    }

    const nowIso = new Date().toISOString();
    const timeFormatted = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const newRequest: ServiceRequest = {
      ...data,
      id: assignedId,
      status: "Pending",
      createdAt: nowIso,
      updatedAt: nowIso,
      partsUsed: [],
      paymentStatus: "Pending",
      timeline: [
        {
          title: "Service Request Booked",
          status: "Pending",
          timestamp: timeFormatted,
          note: "Booking logged online. Awaiting technician assignment.",
          completed: true,
        },
      ],
    };

    setRequests((prev) => {
      const updated = [newRequest, ...prev.filter((r) => r.id !== assignedId)];
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
      }
      return updated;
    });

    addToast({
      type: "success",
      title: "Request Logged",
      message: `Booking #${assignedId} confirmed for ${data.customerName}.`,
    });

    return assignedId;
  };

  const updateJobStatus = async (id: string, newStatus: JobStatus, note?: string) => {
    const timeFormatted = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const nowIso = new Date().toISOString();

    if (isBackendReady) {
      await updateJobWorkflowStatus(id, newStatus, note);
      refreshBackendData();
    }

    setRequests((prev) => {
      const updated = prev.map((req) => {
        if (req.id !== id) return req;

        const newTimelineEvent = {
          title: newStatus,
          status: newStatus,
          timestamp: timeFormatted,
          note: note || `Status updated to ${newStatus}`,
          completed: true,
        };

        return {
          ...req,
          status: newStatus,
          updatedAt: nowIso,
          timeline: [...req.timeline, newTimelineEvent],
        };
      });

      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
      }
      return updated;
    });

    addToast({
      type: "info",
      title: `Job ${id} Updated`,
      message: `Status transitioned to "${newStatus}".`,
    });
  };

  const assignTechnician = async (jobId: string, technicianId: string) => {
    const tech = technicians.find((t) => t.id === technicianId);
    if (!tech) return;

    if (isBackendReady) {
      await assignTechnicianToRequest(jobId, technicianId);
      refreshBackendData();
    }

    const timeFormatted = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const nowIso = new Date().toISOString();

    setRequests((prev) => {
      const updated = prev.map((req) => {
        if (req.id !== jobId) return req;
        return {
          ...req,
          status: "Assigned" as JobStatus,
          assignedTechnicianId: tech.id,
          assignedTechnicianName: tech.name,
          assignedTechnicianPhone: tech.phone,
          updatedAt: nowIso,
          timeline: [
            ...req.timeline,
            {
              title: "Technician Assigned",
              status: "Assigned" as JobStatus,
              timestamp: timeFormatted,
              note: `Assigned to ${tech.name} (${tech.phone})`,
              completed: true,
            },
          ],
        };
      });

      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
      }
      return updated;
    });

    addToast({
      type: "success",
      title: "Technician Dispatched",
      message: `${tech.name} assigned to job ${jobId}.`,
    });
  };

  const updateJobDetails = async (
    jobId: string,
    updates: {
      tdsReadingBefore?: number;
      tdsReadingAfter?: number;
      partsUsed?: SparePartUsed[];
      technicianNotes?: string;
      customerSignature?: string;
      paymentStatus?: PaymentStatus;
      totalCost?: number;
    }
  ) => {
    if (isBackendReady) {
      await submitJobCompletion({
        jobId,
        rawTds: updates.tdsReadingBefore ?? 0,
        purifiedTds: updates.tdsReadingAfter ?? 0,
        parts: (updates.partsUsed || []).map((p) => ({
          part_name: p.name,
          quantity: p.quantity,
        })),
        notes: updates.technicianNotes,
        signatureData: updates.customerSignature,
        paymentStatus: updates.paymentStatus,
      });
      refreshBackendData();
    }

    setRequests((prev) => {
      const updated = prev.map((req) => {
        if (req.id !== jobId) return req;
        return {
          ...req,
          ...updates,
          updatedAt: new Date().toISOString(),
        };
      });
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(updated));
      }
      return updated;
    });

    addToast({
      type: "info",
      title: "Work Recorded",
      message: `Job ${jobId} technical details & parts logged.`,
    });
  };

  const getRequestById = (id: string) => {
    return requests.find((r) => r.id.toLowerCase() === id.trim().toLowerCase());
  };

  const updateTechnicianStatus = (id: string, status: "Available" | "Busy" | "Offline") => {
    setTechnicians((prev) => {
      const updated = prev.map((t) => (t.id === id ? { ...t, status } : t));
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.TECHNICIANS, JSON.stringify(updated));
      }
      return updated;
    });
    addToast({
      type: "info",
      title: "Technician Status Changed",
      message: `Technician status is now ${status}.`,
    });
  };

  const addLead = async (leadData: Omit<Lead, "id" | "date">) => {
    if (isBackendReady) {
      await createLeadInDb({
        name: leadData.name,
        phone: leadData.phone,
        email: leadData.email,
        source: leadData.source,
        interest: leadData.interest,
        status: leadData.status,
        notes: leadData.notes,
      });
      refreshBackendData();
    }

    const newId = `lead-${Date.now().toString().slice(-4)}`;
    const dateFormatted = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

    const newLead: Lead = {
      ...leadData,
      id: newId,
      date: dateFormatted,
    };

    setLeads((prev) => {
      const updated = [newLead, ...prev];
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const updateLeadStatus = async (id: string, status: Lead["status"], notes?: string) => {
    if (isBackendReady) {
      await updateLeadStatusInDb(id, status, notes);
      refreshBackendData();
    }

    setLeads((prev) => {
      const updated = prev.map((l) => (l.id === id ? { ...l, status, notes: notes || l.notes } : l));
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.LEADS, JSON.stringify(updated));
      }
      return updated;
    });
    addToast({
      type: "info",
      title: "Lead Pipeline Updated",
      message: `Lead marked as ${status}.`,
    });
  };

  const toggleProductAvailability = (productId: string) => {
    setProducts((prev) => {
      const updated = prev.map((p) => {
        if (p.id !== productId) return p;
        const nextAvail = p.availability === "In Stock" ? "Available on Order" : "In Stock";
        return { ...p, availability: nextAvail as any };
      });
      if (!isBackendReady && typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(updated));
      }
      return updated;
    });
  };

  const openCertificateModal = (cert: CertificateItem) => setActiveCertificateModal(cert);
  const closeCertificateModal = () => setActiveCertificateModal(null);

  const openProductModal = (prod: Product) => setActiveProductModal(prod);
  const closeProductModal = () => setActiveProductModal(null);

  const openPhoneModal = () => setIsPhoneModalOpen(true);
  const closePhoneModal = () => setIsPhoneModalOpen(false);

  // Dynamic calculated metrics
  const metricsSummary = useMemo(() => {
    const totalRequests = requests.length;
    const completedRequests = requests.filter((r) => r.status === "Completed").length;
    const activeJobs = requests.filter((r) => !["Completed", "Cancelled"].includes(r.status)).length;
    const totalLeads = leads.length;
    const tdsTestsCount = requests.filter((r) => r.tdsReadingBefore !== undefined).length;

    return {
      totalRequests,
      completedRequests,
      activeJobs,
      totalLeads,
      tdsTestsCount,
    };
  }, [requests, leads]);

  return (
    <AppContext.Provider
      value={{
        isDemoSession,
        demoRole,
        startDemoSession,
        endDemoSession,
        isDark,
        toggleTheme,
        setTheme,
        isBackendConfigured: isBackendReady,
        currentUser,
        userRole,
        signOut,
        refreshBackendData,
        config,
        updateConfig,
        resetConfig,
        requests,
        createServiceRequest,
        updateJobStatus,
        assignTechnician,
        updateJobDetails,
        getRequestById,
        technicians,
        updateTechnicianStatus,
        leads,
        addLead,
        updateLeadStatus,
        products,
        toggleProductAvailability,
        certificates,
        activeCertificateModal,
        openCertificateModal,
        closeCertificateModal,
        isPhoneModalOpen,
        openPhoneModal,
        closePhoneModal,
        activeProductModal,
        openProductModal,
        closeProductModal,
        toasts,
        addToast,
        removeToast,
        metricsSummary,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
