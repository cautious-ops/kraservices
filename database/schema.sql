-- PostgreSQL Schema for Mwash Cyber KRA Services (Vercel Postgres / Neon / Supabase)

CREATE TABLE IF NOT EXISTS services (
  slug VARCHAR(120) PRIMARY KEY,
  category VARCHAR(120) NOT NULL,
  icon VARCHAR(64) NOT NULL,
  name VARCHAR(180) NOT NULL,
  price INTEGER NOT NULL,
  turnaround VARCHAR(120) NOT NULL DEFAULT 'Under 10 mins',
  title TEXT NOT NULL,
  meta TEXT NOT NULL,
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb,
  h1 TEXT NOT NULL,
  intro TEXT NOT NULL,
  description TEXT NOT NULL,
  deadline_note TEXT NOT NULL DEFAULT '',
  common_issues JSONB NOT NULL DEFAULT '[]'::jsonb,
  who JSONB NOT NULL DEFAULT '[]'::jsonb,
  requirements JSONB NOT NULL DEFAULT '[]'::jsonb,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  faqs JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_services_category ON services (category);
CREATE INDEX IF NOT EXISTS idx_services_sort ON services (sort_order);

CREATE TABLE IF NOT EXISTS service_inquiries (
  id BIGSERIAL PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL,
  service_slug VARCHAR(120) NOT NULL,
  service_name VARCHAR(180) NOT NULL,
  client_name VARCHAR(120) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  details JSONB NOT NULL DEFAULT '{}'::jsonb,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON service_inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_service_slug ON service_inquiries (service_slug);
