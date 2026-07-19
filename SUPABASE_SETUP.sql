-- ════════════════════════════════════════════════════════════════════
-- MATERNITY TRACKER — COMPLETE DATABASE SETUP
-- Project: https://supabase.com/dashboard/project/aokfpckdkwbiaitzhslt
-- Run this ENTIRE script in: Dashboard → SQL Editor → New Query → Run
-- ════════════════════════════════════════════════════════════════════

-- ── 1. PATIENTS TABLE ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS patients (
  phone TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  age INTEGER NOT NULL,
  pregnancy_week INTEGER NOT NULL,
  blood_group TEXT NOT NULL,
  emergency_contact TEXT NOT NULL,
  medical_conditions TEXT,
  previous_pregnancy BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS patients_select ON patients;
DROP POLICY IF EXISTS patients_insert ON patients;
DROP POLICY IF EXISTS patients_update ON patients;

CREATE POLICY patients_select ON patients FOR SELECT USING (true);
CREATE POLICY patients_insert ON patients FOR INSERT WITH CHECK (true);
CREATE POLICY patients_update ON patients FOR UPDATE USING (true);

-- ── 2. DOCTORS TABLE ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS doctors (
  phone TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  hospital_name TEXT NOT NULL,
  registration_number TEXT NOT NULL,
  medical_council_number TEXT NOT NULL,
  specialization TEXT NOT NULL,
  years_of_experience INTEGER NOT NULL,
  hospital_email TEXT NOT NULL,
  hospital_address TEXT NOT NULL,
  certified BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS doctors_select ON doctors;
DROP POLICY IF EXISTS doctors_insert ON doctors;
DROP POLICY IF EXISTS doctors_update ON doctors;

CREATE POLICY doctors_select ON doctors FOR SELECT USING (true);
CREATE POLICY doctors_insert ON doctors FOR INSERT WITH CHECK (true);
CREATE POLICY doctors_update ON doctors FOR UPDATE USING (true);

-- ── 3. APPOINTMENTS TABLE ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_phone TEXT NOT NULL,
  patient_name TEXT NOT NULL,
  doctor_phone TEXT NOT NULL,
  doctor_name TEXT NOT NULL,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  type TEXT NOT NULL DEFAULT 'Video Consultation',
  status TEXT NOT NULL DEFAULT 'upcoming',
  jitsi_room TEXT NOT NULL,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS appointments_select ON appointments;
DROP POLICY IF EXISTS appointments_insert ON appointments;
DROP POLICY IF EXISTS appointments_update ON appointments;

CREATE POLICY appointments_select ON appointments FOR SELECT USING (true);
CREATE POLICY appointments_insert ON appointments FOR INSERT WITH CHECK (true);
CREATE POLICY appointments_update ON appointments FOR UPDATE USING (true);

-- Enable realtime on all tables
ALTER PUBLICATION supabase_realtime ADD TABLE appointments;

-- Verify setup
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
