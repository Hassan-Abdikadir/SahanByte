-- Sahanbyte Technologies — Supabase RLS Policies & Storage Buckets
-- Run in Supabase SQL Editor after tables are migrated.

-- Enable RLS on public-facing tables
ALTER TABLE public."Service" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Project" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Product" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."BlogPost" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Testimonial" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Career" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Inquiry" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Quote" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Contact" ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Application" ENABLE ROW LEVEL SECURITY;

-- Public read access for PUBLISHED content only
CREATE POLICY "Public can read published services"
  ON public."Service" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

CREATE POLICY "Public can read published projects"
  ON public."Project" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

CREATE POLICY "Public can read published products"
  ON public."Product" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

CREATE POLICY "Public can read published blog posts"
  ON public."BlogPost" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

CREATE POLICY "Public can read published testimonials"
  ON public."Testimonial" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

CREATE POLICY "Public can read published careers"
  ON public."Career" FOR SELECT TO anon, authenticated
  USING (status = 'PUBLISHED');

-- Public buckets: branding, projects, services, team, blog
-- Private bucket: documents (CVs and job applications)
INSERT INTO storage.buckets (id, name, public)
VALUES
  ('branding', 'branding', true),
  ('projects', 'projects', true),
  ('services', 'services', true),
  ('team', 'team', true),
  ('blog', 'blog', true),
  ('documents', 'documents', false)
ON CONFLICT (id) DO NOTHING;
