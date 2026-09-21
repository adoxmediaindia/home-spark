-- ==============================================================================
-- HOME SPARK — Production PostgreSQL Schema Migration
-- ==============================================================================
-- Migration: 20260916000001_initial_schema.sql
-- Description: Core schema, tables, foreign keys, indexes, functions, triggers,
--              Row Level Security (RLS) policies, and storage configuration.
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ==============================================================================
-- 1. HELPER FUNCTIONS & SEQUENCES
-- ==============================================================================

-- Sequence for safe, collision-free Request IDs
create sequence if not exists service_request_seq start with 2401 increment by 1;

-- Function to generate formatted Request ID (e.g. HS-2026-2401)
create or replace function generate_service_request_id()
returns text as $$
begin
  return 'HS-2026-' || lpad(nextval('service_request_seq')::text, 4, '0');
end;
$$ language plpgsql;

-- Updated at timestamp trigger function
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- ==============================================================================
-- 2. TABLES DEFINITION
-- ==============================================================================

-- 1. PROFILES (Extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text default '',
  email text default '',
  role text not null default 'customer' check (role in ('customer', 'technician', 'admin')),
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. SERVICE REQUESTS (Customer booking records)
create table if not exists public.service_requests (
  id uuid primary key default gen_random_uuid(),
  request_id text not null unique default generate_service_request_id(),
  customer_id uuid references public.profiles(id) on delete set null,
  service_type text not null,
  name text not null,
  phone text not null,
  email text,
  address text not null,
  preferred_date text not null,
  preferred_time text not null,
  message text,
  status text not null default 'Pending' check (status in ('Pending', 'Assigned', 'Accepted', 'On The Way', 'Reached', 'In Progress', 'Completed', 'Cancelled')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. JOBS (Operational dispatch units matched to technicians)
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid not null references public.service_requests(id) on delete cascade,
  technician_id uuid references public.profiles(id) on delete set null,
  status text not null default 'Assigned' check (status in ('Assigned', 'Accepted', 'On The Way', 'Reached', 'In Progress', 'Completed', 'Cancelled')),
  scheduled_at timestamp with time zone,
  assigned_at timestamp with time zone default timezone('utc'::text, now()),
  started_at timestamp with time zone,
  completed_at timestamp with time zone,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 4. JOB UPDATES (Audit timeline events for job lifecycle)
create table if not exists public.job_updates (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  status text not null,
  note text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. TECHNICIAN PROFILES (Field technician capabilities & dispatch status)
create table if not exists public.technician_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade unique,
  skills text[] default '{}',
  service_area text default 'Dwarka Sector 19 & Delhi NCR',
  availability text default 'Available',
  status text not null default 'Available' check (status in ('Available', 'Busy', 'Offline')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. TDS READINGS (Verified before/after water quality empirical readings)
create table if not exists public.tds_readings (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  raw_tds numeric not null,
  purified_tds numeric not null,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 7. JOB PARTS (Spare parts and filter cartridges consumed in service)
create table if not exists public.job_parts (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  part_name text not null,
  quantity integer not null default 1 check (quantity > 0),
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 8. CUSTOMER SIGNATURES (Digital sign-off for doorstep verification)
create table if not exists public.customer_signatures (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  signature_data text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. PRODUCTS (RO Purifiers catalog & spare parts inventory)
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  category text not null,
  description text not null,
  specifications jsonb default '{}'::jsonb not null,
  price numeric not null default 0,
  availability text not null default 'Available on Order',
  image_url text,
  is_demo boolean not null default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. PRODUCT ENQUIRIES (Lead capturing for purifier purchase quotations)
create table if not exists public.product_enquiries (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references public.products(id) on delete set null,
  customer_id uuid references public.profiles(id) on delete set null,
  name text not null,
  phone text not null,
  email text,
  message text,
  status text not null default 'new',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. CERTIFICATES (Honest ISO 9001:2015 & regulatory documents)
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  certificate_type text not null,
  certificate_number text,
  issue_date date,
  expiry_date date,
  file_url text,
  status text not null default 'Certificate document to be uploaded',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 12. REVIEWS (Customer feedback moderated with pending default)
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.profiles(id) on delete set null,
  name text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  review text not null,
  service text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. LEADS (Inquiry and customer acquisition pipeline)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  source text not null default 'Website',
  interest text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Qualified', 'Converted', 'Lost')),
  notes text,
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 14. NOTIFICATIONS (Operational and system notifications)
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  message text not null,
  type text not null default 'info',
  read boolean not null default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 15. BUSINESS SETTINGS (Centralized operational config stored in DB)
create table if not exists public.business_settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ==============================================================================
-- 3. INDEXES FOR PERFORMANCE
-- ==============================================================================
create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_service_requests_request_id on public.service_requests(request_id);
create index if not exists idx_service_requests_phone on public.service_requests(phone);
create index if not exists idx_service_requests_status on public.service_requests(status);
create index if not exists idx_jobs_service_request_id on public.jobs(service_request_id);
create index if not exists idx_jobs_technician_id on public.jobs(technician_id);
create index if not exists idx_jobs_status on public.jobs(status);
create index if not exists idx_job_updates_job_id on public.job_updates(job_id);
create index if not exists idx_tds_readings_job_id on public.tds_readings(job_id);
create index if not exists idx_job_parts_job_id on public.job_parts(job_id);
create index if not exists idx_products_slug on public.products(slug);
create index if not exists idx_products_category on public.products(category);
create index if not exists idx_reviews_status on public.reviews(status);
create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_notifications_user_id on public.notifications(user_id);

-- ==============================================================================
-- 4. TRIGGERS FOR UPDATED_AT & AUTH USER PROVISIONING
-- ==============================================================================

-- Trigger: auto-update updated_at
drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function update_updated_at_column();

drop trigger if exists set_service_requests_updated_at on public.service_requests;
create trigger set_service_requests_updated_at
  before update on public.service_requests
  for each row execute function update_updated_at_column();

drop trigger if exists set_jobs_updated_at on public.jobs;
create trigger set_jobs_updated_at
  before update on public.jobs
  for each row execute function update_updated_at_column();

drop trigger if exists set_technician_profiles_updated_at on public.technician_profiles;
create trigger set_technician_profiles_updated_at
  before update on public.technician_profiles
  for each row execute function update_updated_at_column();

drop trigger if exists set_products_updated_at on public.products;
create trigger set_products_updated_at
  before update on public.products
  for each row execute function update_updated_at_column();

drop trigger if exists set_certificates_updated_at on public.certificates;
create trigger set_certificates_updated_at
  before update on public.certificates
  for each row execute function update_updated_at_column();

drop trigger if exists set_leads_updated_at on public.leads;
create trigger set_leads_updated_at
  before update on public.leads
  for each row execute function update_updated_at_column();

-- Function: handle new auth user registration -> create profile
-- SECURITY: All self-registered users strictly default to 'customer'.
-- Admin and Technician roles cannot be self-assigned via client metadata.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, role, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    'customer',
    coalesce(new.raw_user_meta_data->>'phone', '')
  );
  return new;
end;
$$ language plpgsql security definer set search_path = public, pg_temp;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Trigger: Prevent privilege escalation on profiles
-- Normal users cannot modify their own 'role' column.
create or replace function public.prevent_profile_role_escalation()
returns trigger as $$
begin
  if new.role is distinct from old.role then
    if not (public.is_admin() or current_user = 'service_role' or session_user = 'postgres') then
      raise exception 'Security Violation: Only administrators can modify user roles.';
    end if;
  end if;
  return new;
end;
$$ language plpgsql security definer set search_path = public, pg_temp;

drop trigger if exists tr_prevent_profile_role_escalation on public.profiles;
create trigger tr_prevent_profile_role_escalation
  before update on public.profiles
  for each row execute function public.prevent_profile_role_escalation();

-- Trigger: Synchronize job status changes back to parent service_requests
create or replace function public.sync_job_status_to_request()
returns trigger as $$
begin
  if new.status is distinct from old.status then
    update public.service_requests
    set status = new.status,
        updated_at = timezone('utc'::text, now())
    where id = new.service_request_id;
  end if;
  return new;
end;
$$ language plpgsql security definer set search_path = public, pg_temp;

drop trigger if exists tr_sync_job_status on public.jobs;
create trigger tr_sync_job_status
  after update of status on public.jobs
  for each row execute function public.sync_job_status_to_request();

-- ==============================================================================
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all 15 tables
alter table public.profiles enable row level security;
alter table public.service_requests enable row level security;
alter table public.jobs enable row level security;
alter table public.job_updates enable row level security;
alter table public.technician_profiles enable row level security;
alter table public.tds_readings enable row level security;
alter table public.job_parts enable row level security;
alter table public.customer_signatures enable row level security;
alter table public.products enable row level security;
alter table public.product_enquiries enable row level security;
alter table public.certificates enable row level security;
alter table public.reviews enable row level security;
alter table public.leads enable row level security;
alter table public.notifications enable row level security;
alter table public.business_settings enable row level security;

-- Helper function: check if authenticated user is admin
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
end;
$$ language plpgsql security definer set search_path = public, pg_temp;

-- Helper function: check if authenticated user is technician
create or replace function public.is_technician()
returns boolean as $$
begin
  return exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'technician'
  );
end;
$$ language plpgsql security definer set search_path = public, pg_temp;

-- ------------------------------------------------------------------------------
-- A. PROFILES POLICIES
-- ------------------------------------------------------------------------------
-- Public/Authenticated users can read basic technician profiles
create policy "Technician profiles visible to all authenticated"
  on public.profiles for select
  using (role = 'technician' or auth.uid() = id or public.is_admin());

-- Users can update their own profile
create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Admins full access on profiles
create policy "Admins have full access to profiles"
  on public.profiles for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- B. SERVICE REQUESTS POLICIES
-- ------------------------------------------------------------------------------
-- Anyone (including anon) can submit a service request, strictly in 'Pending' state
create policy "Anyone can insert pending service requests"
  on public.service_requests for insert
  with check (status = 'Pending');

-- Customers can view their own requests (or assigned technician and admin)
create policy "Customers can view own service requests"
  on public.service_requests for select
  using (
    customer_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.jobs
      where jobs.service_request_id = service_requests.id
        and jobs.technician_id = auth.uid()
    )
  );

-- Assigned technicians can update their service requests
create policy "Assigned technicians can update service requests"
  on public.service_requests for update
  using (
    public.is_admin()
    or exists (
      select 1 from public.jobs
      where jobs.service_request_id = service_requests.id
        and jobs.technician_id = auth.uid()
    )
  );

-- Admins full access on service requests
create policy "Admins have full access to service requests"
  on public.service_requests for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- C. JOBS & CHILD TABLES POLICIES
-- ------------------------------------------------------------------------------
-- Technicians can view only their assigned jobs
create policy "Technicians can view assigned jobs"
  on public.jobs for select
  using (technician_id = auth.uid() or public.is_admin());

-- Technicians can update their assigned jobs
create policy "Technicians can update assigned jobs"
  on public.jobs for update
  using (technician_id = auth.uid() or public.is_admin());

-- Admins full access to jobs
create policy "Admins have full access to jobs"
  on public.jobs for all
  using (public.is_admin());

-- Job updates: Technicians & Admins
create policy "Technicians can view updates for their jobs"
  on public.job_updates for select
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = job_updates.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

create policy "Technicians can insert updates for their jobs"
  on public.job_updates for insert
  with check (
    exists (
      select 1 from public.jobs
      where jobs.id = job_updates.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

create policy "Admins full access to job updates"
  on public.job_updates for all
  using (public.is_admin());

-- TDS Readings: Technicians can insert for assigned jobs; viewable by assigned tech & admin
create policy "TDS readings viewable by assigned technician and admin"
  on public.tds_readings for select
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = tds_readings.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

create policy "Technicians can insert TDS readings for assigned jobs"
  on public.tds_readings for insert
  with check (
    exists (
      select 1 from public.jobs
      where jobs.id = tds_readings.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

-- Job Parts: Technicians can insert for assigned jobs; viewable by assigned tech & admin
create policy "Job parts viewable by assigned technician and admin"
  on public.job_parts for select
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = job_parts.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

create policy "Technicians can insert job parts for assigned jobs"
  on public.job_parts for insert
  with check (
    exists (
      select 1 from public.jobs
      where jobs.id = job_parts.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

-- Customer Signatures: Insertable for assigned job, viewable by assigned tech & admin
create policy "Signatures viewable by assigned tech and admin"
  on public.customer_signatures for select
  using (
    exists (
      select 1 from public.jobs
      where jobs.id = customer_signatures.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

create policy "Signatures insertable for assigned job"
  on public.customer_signatures for insert
  with check (
    exists (
      select 1 from public.jobs
      where jobs.id = customer_signatures.job_id
        and (jobs.technician_id = auth.uid() or public.is_admin())
    )
  );

-- ------------------------------------------------------------------------------
-- D. TECHNICIAN PROFILES POLICIES
-- ------------------------------------------------------------------------------
create policy "Technicians can view own technician profile"
  on public.technician_profiles for select
  using (user_id = auth.uid() or public.is_admin());

create policy "Technicians can update own technician profile"
  on public.technician_profiles for update
  using (user_id = auth.uid() or public.is_admin());

create policy "Admins full access to technician profiles"
  on public.technician_profiles for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- E. PRODUCTS & PRODUCT ENQUIRIES POLICIES
-- ------------------------------------------------------------------------------
-- Everyone can view products
create policy "Products are viewable by everyone"
  on public.products for select
  using (true);

-- Only admins can manage products
create policy "Only admins can manage products"
  on public.products for all
  using (public.is_admin());

-- Anyone can submit a product enquiry
create policy "Anyone can submit product enquiry"
  on public.product_enquiries for insert
  with check (true);

-- Only admins can view and manage product enquiries
create policy "Only admins can view product enquiries"
  on public.product_enquiries for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- F. CERTIFICATES POLICIES
-- ------------------------------------------------------------------------------
-- Public can view certificates
create policy "Certificates are viewable by everyone"
  on public.certificates for select
  using (true);

-- Only admins can manage certificates
create policy "Only admins can manage certificates"
  on public.certificates for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- G. REVIEWS POLICIES
-- ------------------------------------------------------------------------------
-- Public can only view approved reviews
create policy "Public can view approved reviews"
  on public.reviews for select
  using (status = 'approved' or public.is_admin());

-- Anyone can submit a review with pending status
create policy "Anyone can submit review in pending status"
  on public.reviews for insert
  with check (status = 'pending');

-- Only admins can update (approve/reject) or delete reviews
create policy "Only admins can manage reviews"
  on public.reviews for update
  using (public.is_admin());

create policy "Only admins can delete reviews"
  on public.reviews for delete
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- H. LEADS POLICIES
-- ------------------------------------------------------------------------------
-- Anyone can insert leads (from website inquiry forms)
create policy "Anyone can insert leads"
  on public.leads for insert
  with check (true);

-- Only admins can view and update leads
create policy "Only admins can view and manage leads"
  on public.leads for all
  using (public.is_admin());

-- ------------------------------------------------------------------------------
-- I. NOTIFICATIONS POLICIES
-- ------------------------------------------------------------------------------
create policy "Users can view and manage own notifications"
  on public.notifications for all
  using (user_id = auth.uid() or public.is_admin());

-- ------------------------------------------------------------------------------
-- J. BUSINESS SETTINGS POLICIES
-- ------------------------------------------------------------------------------
-- Everyone can read business settings (brand, address, public contact)
create policy "Business settings viewable by everyone"
  on public.business_settings for select
  using (true);

-- Only admins can update business settings
create policy "Only admins can manage business settings"
  on public.business_settings for all
  using (public.is_admin());

-- ==============================================================================
-- 6. REALTIME SUBSCRIPTIONS
-- ==============================================================================
-- Add sensitive operational tables to supabase_realtime publication
alter publication supabase_realtime add table public.service_requests;
alter publication supabase_realtime add table public.jobs;
alter publication supabase_realtime add table public.job_updates;
alter publication supabase_realtime add table public.notifications;
