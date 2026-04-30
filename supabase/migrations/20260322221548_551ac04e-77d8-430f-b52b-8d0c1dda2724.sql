-- Create artigos table
CREATE TABLE IF NOT EXISTS public.artigos (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  titulo TEXT NOT NULL,
  autores TEXT,
  journal TEXT,
  ano INTEGER,
  categoria TEXT CHECK (categoria IN ('dor_coluna', 'fertilidade', 'performance', 'medicina_chinesa', 'neurociencia')),
  resumo TEXT,
  doi_link TEXT,
  pdf_url TEXT,
  criado_em TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  publicado BOOLEAN NOT NULL DEFAULT true
);

-- Enable RLS
ALTER TABLE public.artigos ENABLE ROW LEVEL SECURITY;

-- Public can read published articles
CREATE POLICY "Anyone can read published artigos"
ON public.artigos FOR SELECT
USING (publicado = true);

-- Authenticated users can do everything
CREATE POLICY "Auth users insert artigos"
ON public.artigos FOR INSERT
TO authenticated
WITH CHECK (true);

CREATE POLICY "Auth users update artigos"
ON public.artigos FOR UPDATE
TO authenticated
USING (true);

CREATE POLICY "Auth users delete artigos"
ON public.artigos FOR DELETE
TO authenticated
USING (true);

CREATE POLICY "Auth users read all artigos"
ON public.artigos FOR SELECT
TO authenticated
USING (true);