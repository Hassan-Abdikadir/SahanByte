-- Sahanbyte Technologies — Complete Initial PostgreSQL Schema + RLS + Storage Buckets
-- Follows Supabase Postgres Best Practices:
--   - Explicit indexes on foreign keys and frequently filtered status/slug columns
--   - timestamptz for all timestamps
--   - RLS enabled on every table exposed in public schema
--   - Public SELECT policies strictly scoped to PUBLISHED content

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Enums
DO $$ BEGIN
  CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'EDITOR', 'SALES_MANAGER', 'HR_MANAGER');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "PublishStatus" AS ENUM ('DRAFT', 'PUBLISHED', 'ARCHIVED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "InquiryStatus" AS ENUM ('NEW', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "QuoteStatus" AS ENUM ('PENDING', 'SENT', 'APPROVED', 'REJECTED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE "ApplicationStatus" AS ENUM ('RECEIVED', 'REVIEWING', 'SHORTLISTED', 'REJECTED', 'HIRED');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- Tables
CREATE TABLE IF NOT EXISTS public."Profile" (
  id text PRIMARY KEY,
  "fullName" text NOT NULL,
  email text NOT NULL UNIQUE,
  "avatarUrl" text,
  role "UserRole" NOT NULL DEFAULT 'ADMIN',
  active boolean NOT NULL DEFAULT true,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."ServiceCategory" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Service" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "categoryId" text REFERENCES public."ServiceCategory"(id) ON DELETE SET NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  content text,
  icon text,
  "imageUrl" text,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "sortOrder" integer NOT NULL DEFAULT 0,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Industry" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE,
  description text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Project" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  "clientName" text,
  description text NOT NULL,
  content text,
  thumbnail text,
  technologies text[] NOT NULL DEFAULT '{}',
  "projectUrl" text,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  featured boolean NOT NULL DEFAULT false,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."ProjectImage" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "projectId" text NOT NULL REFERENCES public."Project"(id) ON DELETE CASCADE,
  "imageUrl" text NOT NULL,
  "altText" text,
  "sortOrder" integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public."Product" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  "logoUrl" text,
  "websiteUrl" text,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Inquiry" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" text NOT NULL,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  status "InquiryStatus" NOT NULL DEFAULT 'NEW',
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Quote" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" text NOT NULL,
  email text NOT NULL,
  "companyName" text,
  "serviceType" text NOT NULL,
  budget text,
  description text NOT NULL,
  status "QuoteStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Contact" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Testimonial" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "clientName" text NOT NULL,
  "companyName" text,
  content text NOT NULL,
  "avatarUrl" text,
  featured boolean NOT NULL DEFAULT false,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."TeamMember" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "fullName" text NOT NULL,
  position text NOT NULL,
  biography text,
  "photoUrl" text,
  "linkedinUrl" text,
  "sortOrder" integer NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS public."Career" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  department text NOT NULL,
  description text NOT NULL,
  location text,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Application" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "careerId" text REFERENCES public."Career"(id) ON DELETE SET NULL,
  "fullName" text NOT NULL,
  email text NOT NULL,
  phone text,
  "resumeUrl" text NOT NULL,
  "coverLetter" text,
  status "ApplicationStatus" NOT NULL DEFAULT 'RECEIVED',
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."BlogCategory" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  name text NOT NULL UNIQUE,
  slug text NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS public."BlogPost" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "categoryId" text REFERENCES public."BlogCategory"(id) ON DELETE SET NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  excerpt text,
  content text NOT NULL,
  "coverImage" text,
  status "PublishStatus" NOT NULL DEFAULT 'DRAFT',
  "publishedAt" timestamptz,
  "createdAt" timestamptz NOT NULL DEFAULT now(),
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."NewsletterSubscriber" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  email text NOT NULL UNIQUE,
  active boolean NOT NULL DEFAULT true,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."SiteSetting" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  key text NOT NULL UNIQUE,
  value text NOT NULL,
  "updatedAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."AuditLog" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId" text,
  action text NOT NULL,
  "entityType" text NOT NULL,
  "entityId" text,
  metadata text,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."Notification" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  title text NOT NULL,
  message text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public."MediaFile" (
  id text PRIMARY KEY DEFAULT gen_random_uuid()::text,
  bucket text NOT NULL,
  "filePath" text NOT NULL,
  "fileName" text NOT NULL,
  "mimeType" text NOT NULL,
  size integer NOT NULL,
  "createdAt" timestamptz NOT NULL DEFAULT now()
);

-- Indexes on foreign keys and frequently queried columns
CREATE INDEX IF NOT EXISTS idx_service_category_id ON public."Service" ("categoryId");
CREATE INDEX IF NOT EXISTS idx_service_status_sort ON public."Service" (status, "sortOrder");
CREATE INDEX IF NOT EXISTS idx_project_status_featured ON public."Project" (status, featured);
CREATE INDEX IF NOT EXISTS idx_project_image_project_id ON public."ProjectImage" ("projectId");
CREATE INDEX IF NOT EXISTS idx_product_status ON public."Product" (status);
CREATE INDEX IF NOT EXISTS idx_inquiry_status_created ON public."Inquiry" (status, "createdAt" DESC);
CREATE INDEX IF NOT EXISTS idx_quote_status_created ON public."Quote" (status, "createdAt" DESC);
CREATE INDEX IF NOT EXISTS idx_application_career_id ON public."Application" ("careerId");
CREATE INDEX IF NOT EXISTS idx_blog_post_category_id ON public."BlogPost" ("categoryId");
CREATE INDEX IF NOT EXISTS idx_blog_post_status_published ON public."BlogPost" (status, "publishedAt" DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_created ON public."AuditLog" ("createdAt" DESC);

-- Enable RLS on all tables
ALTER TABLE public."Profile" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ServiceCategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Service" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Industry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Project" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."ProjectImage" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Inquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Quote" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Contact" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Testimonial" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."TeamMember" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Career" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Application" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."BlogCategory" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."BlogPost" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."NewsletterSubscriber" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."SiteSetting" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."AuditLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Notification" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."MediaFile" ENABLE ROW LEVEL SECURITY;

-- Public read policies (strictly PUBLISHED / active content)
DROP POLICY IF EXISTS "Public can read published services" ON public."Service";
CREATE POLICY "Public can read published services"
  ON public."Service" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "Public can read service categories" ON public."ServiceCategory";
CREATE POLICY "Public can read service categories"
  ON public."ServiceCategory" FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public can read industries" ON public."Industry";
CREATE POLICY "Public can read industries"
  ON public."Industry" FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public can read published projects" ON public."Project";
CREATE POLICY "Public can read published projects"
  ON public."Project" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "Public can read published project images" ON public."ProjectImage";
CREATE POLICY "Public can read published project images"
  ON public."ProjectImage" FOR SELECT TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public."Project" p
      WHERE p.id = "projectId" AND p.status = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "Public can read published products" ON public."Product";
CREATE POLICY "Public can read published products"
  ON public."Product" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "Public can read published testimonials" ON public."Testimonial";
CREATE POLICY "Public can read published testimonials"
  ON public."Testimonial" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "Public can read active team members" ON public."TeamMember";
CREATE POLICY "Public can read active team members"
  ON public."TeamMember" FOR SELECT TO anon, authenticated
  USING (active = true);

DROP POLICY IF EXISTS "Public can read published careers" ON public."Career";
CREATE POLICY "Public can read published careers"
  ON public."Career" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "Public can read blog categories" ON public."BlogCategory";
CREATE POLICY "Public can read blog categories"
  ON public."BlogCategory" FOR SELECT TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "Public can read published blog posts" ON public."BlogPost";
CREATE POLICY "Public can read published blog posts"
  ON public."BlogPost" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

-- Seed Sahanbyte's 5 real core services (idempotent)
INSERT INTO public."Service" (id, title, slug, description, content, icon, status, "sortOrder")
VALUES
  ('svc-custom-software', 'Custom Software Development', 'custom-software-development',
   'We build custom software designed to meet your business needs, simplify daily tasks, improve efficiency, and help your business grow.',
   'ERP · POS · CRM · HRM · Business Management Systems', 'Code2', 'PUBLISHED', 1),
  ('svc-web-mobile', 'Web & Mobile Applications', 'web-mobile-applications',
   'We design and develop modern websites and mobile apps that provide great user experiences, connect people, and help businesses grow online.',
   'Corporate Websites · Web Apps · Android · iOS', 'Smartphone', 'PUBLISHED', 2),
  ('svc-data-analytics', 'Data Analytics', 'data-analytics',
   'We turn raw data into useful insights that help businesses understand their performance, make smarter decisions, and grow with confidence.',
   'Data Analysis · BI · Reporting · Visualization', 'BarChart3', 'PUBLISHED', 3),
  ('svc-ai-solutions', 'AI Solutions', 'ai-solutions',
   'We build smart AI solutions that automate tasks, solve problems, save time, and help businesses work faster and smarter.',
   'AI Assistants · Automation · Machine Learning · AI Integration', 'Sparkles', 'PUBLISHED', 4),
  ('svc-digital-transformation', 'Digital Transformation', 'digital-transformation',
   'We help businesses use modern technology to improve their operations, simplify processes, and grow in the digital world.',
   'Digital Strategy · Process Automation · Cloud Solutions', 'Layers', 'PUBLISHED', 5)
ON CONFLICT (slug) DO NOTHING;

-- Seed Sahanbyte's 8 real target industries (idempotent)
INSERT INTO public."Industry" (id, name, slug, description)
VALUES
  ('ind-retail', 'Retail & Wholesale', 'retail-wholesale', 'POS, inventory, ERP'),
  ('ind-hospitality', 'Hotels & Restaurants', 'hotels-restaurants', 'Hospitality management'),
  ('ind-education', 'Education', 'education', 'School and LMS systems'),
  ('ind-healthcare', 'Healthcare', 'healthcare', 'Management applications'),
  ('ind-finance', 'Financial Services', 'financial-services', 'Financial management software'),
  ('ind-ngos', 'NGOs', 'ngos', 'Project and reporting systems'),
  ('ind-startups', 'Startups', 'startups', 'MVP and product development'),
  ('ind-corporate', 'Corporate Businesses', 'corporate-businesses', 'Custom business platforms')
ON CONFLICT (slug) DO NOTHING;

-- Supabase Storage Buckets (5 public + 1 private documents bucket for CVs)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('branding', 'branding', true),
  ('projects', 'projects', true),
  ('services', 'services', true),
  ('team', 'team', true),
  ('blog', 'blog', true),
  ('documents', 'documents', false)
ON CONFLICT (id) DO NOTHING;
