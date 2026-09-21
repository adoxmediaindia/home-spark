export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = "customer" | "technician" | "admin";
export type JobStatusType =
  | "Pending"
  | "Assigned"
  | "Accepted"
  | "On The Way"
  | "Reached"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export type TechnicianStatusType = "Available" | "Busy" | "Offline";
export type LeadStatusType = "New" | "Contacted" | "Qualified" | "Converted" | "Lost";
export type ReviewStatusType = "pending" | "approved" | "rejected";

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string;
          phone: string;
          email: string;
          role: UserRole;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string;
          phone?: string;
          email?: string;
          role?: UserRole;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string;
          phone?: string;
          email?: string;
          role?: UserRole;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      service_requests: {
        Row: {
          id: string;
          request_id: string;
          customer_id: string | null;
          service_type: string;
          name: string;
          phone: string;
          email: string | null;
          address: string;
          preferred_date: string;
          preferred_time: string;
          message: string | null;
          status: JobStatusType;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          request_id?: string;
          customer_id?: string | null;
          service_type: string;
          name: string;
          phone: string;
          email?: string | null;
          address: string;
          preferred_date: string;
          preferred_time: string;
          message?: string | null;
          status?: JobStatusType;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          request_id?: string;
          customer_id?: string | null;
          service_type?: string;
          name?: string;
          phone?: string;
          email?: string | null;
          address?: string;
          preferred_date?: string;
          preferred_time?: string;
          message?: string | null;
          status?: JobStatusType;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      jobs: {
        Row: {
          id: string;
          service_request_id: string;
          technician_id: string | null;
          status: JobStatusType;
          scheduled_at: string | null;
          assigned_at: string | null;
          started_at: string | null;
          completed_at: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          service_request_id: string;
          technician_id?: string | null;
          status?: JobStatusType;
          scheduled_at?: string | null;
          assigned_at?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          service_request_id?: string;
          technician_id?: string | null;
          status?: JobStatusType;
          scheduled_at?: string | null;
          assigned_at?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      job_updates: {
        Row: {
          id: string;
          job_id: string;
          status: string;
          note: string | null;
          created_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_id: string;
          status: string;
          note?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          job_id?: string;
          status?: string;
          note?: string | null;
          created_by?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      technician_profiles: {
        Row: {
          id: string;
          user_id: string;
          skills: string[];
          service_area: string;
          availability: string;
          status: TechnicianStatusType;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          skills?: string[];
          service_area?: string;
          availability?: string;
          status?: TechnicianStatusType;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          skills?: string[];
          service_area?: string;
          availability?: string;
          status?: TechnicianStatusType;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tds_readings: {
        Row: {
          id: string;
          job_id: string;
          raw_tds: number;
          purified_tds: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_id: string;
          raw_tds: number;
          purified_tds: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          job_id?: string;
          raw_tds?: number;
          purified_tds?: number;
          notes?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      job_parts: {
        Row: {
          id: string;
          job_id: string;
          part_name: string;
          quantity: number;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_id: string;
          part_name: string;
          quantity?: number;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          job_id?: string;
          part_name?: string;
          quantity?: number;
          notes?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      customer_signatures: {
        Row: {
          id: string;
          job_id: string;
          signature_data: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          job_id: string;
          signature_data: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          job_id?: string;
          signature_data?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      products: {
        Row: {
          id: string;
          name: string;
          slug: string;
          category: string;
          description: string;
          specifications: Json;
          price: number;
          availability: string;
          image_url: string | null;
          is_demo: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          category: string;
          description: string;
          specifications?: Json;
          price?: number;
          availability?: string;
          image_url?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          category?: string;
          description?: string;
          specifications?: Json;
          price?: number;
          availability?: string;
          image_url?: string | null;
          is_demo?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      product_enquiries: {
        Row: {
          id: string;
          product_id: string | null;
          customer_id: string | null;
          name: string;
          phone: string;
          email: string | null;
          message: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          product_id?: string | null;
          customer_id?: string | null;
          name: string;
          phone: string;
          email?: string | null;
          message?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          product_id?: string | null;
          customer_id?: string | null;
          name?: string;
          phone?: string;
          email?: string | null;
          message?: string | null;
          status?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      certificates: {
        Row: {
          id: string;
          title: string;
          certificate_type: string;
          certificate_number: string | null;
          issue_date: string | null;
          expiry_date: string | null;
          file_url: string | null;
          status: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          certificate_type: string;
          certificate_number?: string | null;
          issue_date?: string | null;
          expiry_date?: string | null;
          file_url?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          certificate_type?: string;
          certificate_number?: string | null;
          issue_date?: string | null;
          expiry_date?: string | null;
          file_url?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          customer_id: string | null;
          name: string;
          rating: number;
          review: string;
          service: string;
          status: ReviewStatusType;
          created_at: string;
        };
        Insert: {
          id?: string;
          customer_id?: string | null;
          name: string;
          rating: number;
          review: string;
          service: string;
          status?: ReviewStatusType;
          created_at?: string;
        };
        Update: {
          id?: string;
          customer_id?: string | null;
          name?: string;
          rating?: number;
          review?: string;
          service?: string;
          status?: ReviewStatusType;
          created_at?: string;
        };
        Relationships: [];
      };
      leads: {
        Row: {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          source: string;
          interest: string | null;
          status: LeadStatusType;
          notes: string | null;
          assigned_to: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          email?: string | null;
          source?: string;
          interest?: string | null;
          status?: LeadStatusType;
          notes?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string;
          email?: string | null;
          source?: string;
          interest?: string | null;
          status?: LeadStatusType;
          notes?: string | null;
          assigned_to?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      notifications: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          message: string;
          type: string;
          read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          message: string;
          type?: string;
          read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          message?: string;
          type?: string;
          read?: boolean;
          created_at?: string;
        };
        Relationships: [];
      };
      business_settings: {
        Row: {
          id: string;
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: {
          id?: string;
          key?: string;
          value?: Json;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      generate_service_request_id: {
        Args: Record<PropertyKey, never>;
        Returns: string;
      };
      is_admin: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
      is_technician: {
        Args: Record<PropertyKey, never>;
        Returns: boolean;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
