
-- Site settings key-value store for tracking IDs and config
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chave text UNIQUE NOT NULL,
  valor text,
  atualizado_em timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

-- Anyone can read settings (needed for GTM/pixel injection)
CREATE POLICY "Anyone can read site_settings" ON public.site_settings
  FOR SELECT TO public USING (true);

-- Only authenticated users can manage settings
CREATE POLICY "Auth users manage site_settings" ON public.site_settings
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Insert default settings
INSERT INTO public.site_settings (chave, valor) VALUES
  ('gtm_id', ''),
  ('ga4_measurement_id', ''),
  ('meta_pixel_id', ''),
  ('google_ads_conversion_id', ''),
  ('google_ads_conversion_label', ''),
  ('hubspot_portal_id', ''),
  ('hubspot_form_id', ''),
  ('hotjar_site_id', ''),
  ('whatsapp_numero', '5527981915251'),
  ('whatsapp_mensagem', 'Olá, vim pelo site e gostaria de saber mais sobre o tratamento.');

-- Leads table for form submissions and analytics
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  whatsapp text,
  motivo text,
  mensagem text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  pagina_origem text,
  criado_em timestamp with time zone NOT NULL DEFAULT now(),
  status text DEFAULT 'novo'
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Public can insert leads (form submissions)
CREATE POLICY "Anyone can insert leads" ON public.leads
  FOR INSERT TO public WITH CHECK (true);

-- Auth users can read/manage leads
CREATE POLICY "Auth users manage leads" ON public.leads
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- PDF download tracking
CREATE TABLE public.download_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artigo_id uuid REFERENCES public.artigos(id) ON DELETE CASCADE,
  criado_em timestamp with time zone NOT NULL DEFAULT now()
);

ALTER TABLE public.download_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert download_log" ON public.download_log
  FOR INSERT TO public WITH CHECK (true);

CREATE POLICY "Auth users read download_log" ON public.download_log
  FOR SELECT TO authenticated USING (true);
