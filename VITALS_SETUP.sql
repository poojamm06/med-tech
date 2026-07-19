-- ════════════════════════════════════════════════════════════════
-- MindPulse Scan DB — VITALS TABLE SETUP
-- Run this SQL in the Supabase dashboard for:
-- https://rsydiadjjovnywjdvloi.supabase.co
-- ════════════════════════════════════════════════════════════════

DROP TABLE IF EXISTS public.vitals;

CREATE TABLE public.vitals (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        TEXT,
  user_email     TEXT,
  heart_rate     NUMERIC(5,1),
  spo2           NUMERIC(4,1),
  stress_level   TEXT,
  stress_score   NUMERIC(4,1),
  resp_rate      NUMERIC(4,1),
  systolic_bp    NUMERIC(5,1),
  diastolic_bp   NUMERIC(5,1),
  hb_level       NUMERIC(4,1),
  blood_group    TEXT,
  scan_duration  INTEGER,
  scan_quality   TEXT DEFAULT 'good',
  device_info    TEXT,
  created_at     TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.vitals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow insert for all" ON public.vitals
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow select for all" ON public.vitals
  FOR SELECT USING (true);

ALTER PUBLICATION supabase_realtime ADD TABLE public.vitals;

-- Demo seed row so dashboard shows data immediately
INSERT INTO public.vitals (
  heart_rate, spo2, stress_level, stress_score,
  resp_rate, systolic_bp, diastolic_bp,
  hb_level, blood_group, scan_duration, scan_quality
) VALUES (
  76.0, 98.0, 'Low', 22.0,
  16.0, 118.0, 76.0,
  12.4, 'B+', 60, 'good'
);
