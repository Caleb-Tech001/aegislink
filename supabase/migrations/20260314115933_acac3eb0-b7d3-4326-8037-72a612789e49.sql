-- Create the audit_logs table
CREATE TABLE public.audit_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  ai_platform TEXT NOT NULL,
  original_text TEXT NOT NULL,
  summary_text TEXT NOT NULL,
  veracity_score INTEGER NOT NULL,
  risk_flags JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (for Chrome extension using anon key)
CREATE POLICY "Allow public insert" ON public.audit_logs
  FOR INSERT WITH CHECK (true);

-- Allow anyone to read (for the dashboard)
CREATE POLICY "Allow public read" ON public.audit_logs
  FOR SELECT USING (true);