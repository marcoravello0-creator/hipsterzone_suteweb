-- Create storage bucket for customizer images
INSERT INTO storage.buckets (id, name, public)
VALUES ('customizer-designs', 'customizer-designs', true);

-- Create policy to allow anyone to upload images
CREATE POLICY "Anyone can upload customizer images"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'customizer-designs');

-- Create policy to allow anyone to view images
CREATE POLICY "Anyone can view customizer images"
ON storage.objects FOR SELECT
USING (bucket_id = 'customizer-designs');

-- Create policy to allow anyone to update their images
CREATE POLICY "Anyone can update customizer images"
ON storage.objects FOR UPDATE
USING (bucket_id = 'customizer-designs');

-- Create policy to allow anyone to delete images
CREATE POLICY "Anyone can delete customizer images"
ON storage.objects FOR DELETE
USING (bucket_id = 'customizer-designs');

-- Create table to store design metadata
CREATE TABLE public.customizer_designs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  garment_image_url TEXT NOT NULL,
  garment_type TEXT NOT NULL,
  patches JSONB NOT NULL DEFAULT '[]'::jsonb,
  preview_image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  session_id TEXT
);

-- Enable RLS but allow public access (no auth required)
ALTER TABLE public.customizer_designs ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert designs
CREATE POLICY "Anyone can create designs"
ON public.customizer_designs FOR INSERT
WITH CHECK (true);

-- Allow anyone to view designs
CREATE POLICY "Anyone can view designs"
ON public.customizer_designs FOR SELECT
USING (true);

-- Allow anyone to update designs
CREATE POLICY "Anyone can update designs"
ON public.customizer_designs FOR UPDATE
USING (true);

-- Allow anyone to delete designs
CREATE POLICY "Anyone can delete designs"
ON public.customizer_designs FOR DELETE
USING (true);