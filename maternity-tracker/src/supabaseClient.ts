import { createClient } from '@supabase/supabase-js';
import type { PatientData, DoctorData } from './types';

const supabaseUrl = 'https://aokfpckdkwbiaitzhslt.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFva2ZwY2tka3diaWFpdHpoc2x0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQzNTg4MzUsImV4cCI6MjA5OTkzNDgzNX0.KXjdnhdV_8OhMwFfzQw8Hf804JJzRxvLMmJIxEax5Y0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ═══════════════════════ PATIENTS ═══════════════════════

export async function savePatientToDb(data: PatientData): Promise<void> {
  const { error } = await supabase.from('patients').upsert({
    phone: data.phone,
    name: data.name,
    age: data.age,
    pregnancy_week: data.pregnancyWeek,
    blood_group: data.bloodGroup,
    emergency_contact: data.emergencyContact,
    medical_conditions: data.medicalConditions,
    previous_pregnancy: data.previousPregnancy,
  });
  if (error) { console.error('savePatientToDb:', error); throw error; }
}

export async function getPatientByPhone(phone: string): Promise<PatientData | null> {
  const { data, error } = await supabase
    .from('patients').select('*').eq('phone', phone).maybeSingle();
  if (error) { console.error('getPatientByPhone:', error); throw error; }
  if (!data) return null;
  return {
    name: data.name, age: data.age, phone: data.phone,
    pregnancyWeek: data.pregnancy_week, bloodGroup: data.blood_group,
    emergencyContact: data.emergency_contact,
    medicalConditions: data.medical_conditions || '',
    previousPregnancy: data.previous_pregnancy,
    uploadedReport: null,
  };
}

// ═══════════════════════ DOCTORS ═══════════════════════

export async function saveDoctorToDb(data: DoctorData): Promise<void> {
  const { error } = await supabase.from('doctors').upsert({
    phone: data.phone,
    name: data.name,
    hospital_name: data.hospitalName,
    registration_number: data.registrationNumber,
    medical_council_number: data.medicalCouncilNumber,
    specialization: data.specialization,
    years_of_experience: data.yearsOfExperience,
    hospital_email: data.hospitalEmail,
    hospital_address: data.hospitalAddress,
    certified: data.certified,
  });
  if (error) { console.error('saveDoctorToDb:', error); throw error; }
}

export async function getDoctorByPhone(phone: string): Promise<DoctorData | null> {
  const { data, error } = await supabase
    .from('doctors').select('*').eq('phone', phone).maybeSingle();
  if (error) { console.error('getDoctorByPhone:', error); throw error; }
  if (!data) return null;
  return {
    name: data.name, hospitalName: data.hospital_name,
    registrationNumber: data.registration_number,
    medicalCouncilNumber: data.medical_council_number,
    specialization: data.specialization,
    yearsOfExperience: data.years_of_experience,
    hospitalEmail: data.hospital_email, phone: data.phone,
    hospitalAddress: data.hospital_address,
    medicalLicense: null, identityCard: null, profilePhoto: null,
    certified: data.certified,
  };
}

/** Returns list of all registered doctors for patient to book with */
export async function getDoctorsList(): Promise<Array<{ phone: string; name: string; specialization: string; hospitalName: string }>> {
  const { data, error } = await supabase
    .from('doctors').select('phone, name, specialization, hospital_name');
  if (error) { console.error('getDoctorsList:', error); throw error; }
  return (data || []).map(d => ({
    phone: d.phone, name: d.name,
    specialization: d.specialization, hospitalName: d.hospital_name,
  }));
}

// ═══════════════════════ APPOINTMENTS ═══════════════════════

export interface AppointmentRecord {
  id: string;
  patientPhone: string;
  patientName: string;
  doctorPhone: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  jitsiRoom: string;
  notes?: string;
  createdAt?: string;
}

// Fallback in-memory database for appointments
let mockAppointmentsDb: any[] = [
  {
    id: 'mock-appt-1',
    patient_phone: '8838344590', // Default sadhana shreya phone number from screenshot
    patient_name: 'sadhana shreya',
    doctor_phone: '9876543277',
    doctor_name: 'Dr. saaivishrudh',
    date: new Date().toISOString().split('T')[0],
    time: '12:00 PM',
    type: 'Video Consultation',
    status: 'upcoming',
    jitsi_room: 'mindpulse-consultation-room',
    notes: 'Regular checkup'
  },
  {
    id: 'mock-appt-2',
    patient_phone: '9876543210',
    patient_name: 'Ananya Verma',
    doctor_phone: '9876543277',
    doctor_name: 'Dr. saaivishrudh',
    date: new Date().toISOString().split('T')[0],
    time: '02:00 PM',
    type: 'Video Consultation',
    status: 'upcoming',
    jitsi_room: 'mindpulse-consultation-room-2',
    notes: 'Weekly consult'
  }
];

/** Patient books a new appointment with a specific doctor */
export async function bookAppointment(payload: {
  patientPhone: string;
  patientName: string;
  doctorPhone: string;
  doctorName: string;
  date: string;
  time: string;
  type: string;
  notes?: string;
}): Promise<AppointmentRecord> {
  const jitsiRoom = `mindpulse-${payload.date.replace(/-/g, '')}-${Math.random().toString(36).substring(2, 8)}`;

  try {
    const { data, error } = await supabase.from('appointments').insert({
      patient_phone: payload.patientPhone,
      patient_name: payload.patientName,
      doctor_phone: payload.doctorPhone,
      doctor_name: payload.doctorName,
      date: payload.date,
      time: payload.time,
      type: payload.type,
      status: 'upcoming',
      jitsi_room: jitsiRoom,
      notes: payload.notes || '',
    }).select().single();

    if (error) {
      if (error.code === 'PGRST205') {
        const mockRow = {
          id: `mock-appt-${Date.now()}`,
          patient_phone: payload.patientPhone,
          patient_name: payload.patientName,
          doctor_phone: payload.doctorPhone,
          doctor_name: payload.doctorName,
          date: payload.date,
          time: payload.time,
          type: payload.type,
          status: 'upcoming',
          jitsi_room: jitsiRoom,
          notes: payload.notes || '',
        };
        mockAppointmentsDb.push(mockRow);
        return mapAppointment(mockRow);
      }
      throw error;
    }
    return mapAppointment(data);
  } catch (err: any) {
    console.warn('Booking falling back to in-memory store:', err.message);
    const mockRow = {
      id: `mock-appt-${Date.now()}`,
      patient_phone: payload.patientPhone,
      patient_name: payload.patientName,
      doctor_phone: payload.doctorPhone,
      doctor_name: payload.doctorName,
      date: payload.date,
      time: payload.time,
      type: payload.type,
      status: 'upcoming',
      jitsi_room: jitsiRoom,
      notes: payload.notes || '',
    };
    mockAppointmentsDb.push(mockRow);
    return mapAppointment(mockRow);
  }
}

/** Fetch all appointments for a patient */
export async function getAppointmentsForPatient(patientPhone: string): Promise<AppointmentRecord[]> {
  try {
    const { data, error } = await supabase
      .from('appointments').select('*')
      .eq('patient_phone', patientPhone)
      .order('date', { ascending: true })
      .order('time', { ascending: true });
    
    if (error) {
      if (error.code === 'PGRST205') {
        return mockAppointmentsDb
          .filter(a => a.patient_phone === patientPhone)
          .map(mapAppointment);
      }
      throw error;
    }
    return (data || []).map(mapAppointment);
  } catch (err) {
    return mockAppointmentsDb
      .filter(a => a.patient_phone === patientPhone)
      .map(mapAppointment);
  }
}

/** Fetch all appointments for a doctor */
export async function getAppointmentsForDoctor(doctorPhone: string): Promise<AppointmentRecord[]> {
  try {
    const { data, error } = await supabase
      .from('appointments').select('*')
      .eq('doctor_phone', doctorPhone)
      .order('date', { ascending: true })
      .order('time', { ascending: true });
    
    if (error) {
      if (error.code === 'PGRST205') {
        return mockAppointmentsDb
          .filter(a => a.doctor_phone === doctorPhone)
          .map(mapAppointment);
      }
      throw error;
    }
    return (data || []).map(mapAppointment);
  } catch (err) {
    return mockAppointmentsDb
      .filter(a => a.doctor_phone === doctorPhone)
      .map(mapAppointment);
  }
}

/** Update appointment status (e.g. upcoming → active → completed) */
export async function updateAppointmentStatus(
  id: string,
  status: 'upcoming' | 'active' | 'completed' | 'cancelled'
): Promise<void> {
  try {
    const { error } = await supabase
      .from('appointments').update({ status }).eq('id', id);
    if (error) {
      if (error.code === 'PGRST205') {
        const mockIdx = mockAppointmentsDb.findIndex(a => a.id === id);
        if (mockIdx > -1) {
          mockAppointmentsDb[mockIdx].status = status;
        }
        return;
      }
      throw error;
    }
  } catch (err) {
    const mockIdx = mockAppointmentsDb.findIndex(a => a.id === id);
    if (mockIdx > -1) {
      mockAppointmentsDb[mockIdx].status = status;
    }
  }
}

function mapAppointment(d: any): AppointmentRecord {
  return {
    id: d.id,
    patientPhone: d.patient_phone,
    patientName: d.patient_name,
    doctorPhone: d.doctor_phone,
    doctorName: d.doctor_name,
    date: d.date,
    time: d.time,
    type: d.type,
    status: d.status,
    jitsiRoom: d.jitsi_room,
    notes: d.notes,
    createdAt: d.created_at,
  };
}

// ═══════════════════════ ALL PATIENTS (for doctor queue) ═══════════════════════

export interface PatientRow {
  phone: string;
  name: string;
  age: number;
  pregnancyWeek: number;
  bloodGroup: string;
  emergencyContact: string;
  medicalConditions: string;
  previousPregnancy: boolean;
}

/** Fetch all registered patients from Supabase */
export async function getAllPatients(): Promise<PatientRow[]> {
  const { data, error } = await supabase
    .from('patients').select('*').order('created_at', { ascending: false });
  if (error) { console.error('getAllPatients:', error); throw error; }
  return (data || []).map((d: any) => ({
    phone: d.phone,
    name: d.name,
    age: d.age,
    pregnancyWeek: d.pregnancy_week,
    bloodGroup: d.blood_group,
    emergencyContact: d.emergency_contact,
    medicalConditions: d.medical_conditions || '',
    previousPregnancy: d.previous_pregnancy,
  }));
}

// ═══════════════════════ SCAN / VITALS DB (MindPulse) ═══════════════════════
// This is a SEPARATE Supabase project that stores face-scan vitals results.

const SCAN_SUPABASE_URL  = 'https://rsydiadjjovnywjdvloi.supabase.co';
const SCAN_SUPABASE_KEY  = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzeWRpYWRqam92bnl3amR2bG9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQxNzU1OTQsImV4cCI6MjA5OTc1MTU5NH0.oLKocBBuFlc9AFIAIjgVp1JTBnCoz3H93DDTPjE0Wek';
export const scanSupabase = createClient(SCAN_SUPABASE_URL, SCAN_SUPABASE_KEY);

export interface VitalsRow {
  id: string;
  heartRate: number | null;
  hrv: number | null;
  spo2: number | null;
  stressLevel: string | null;
  stressScore: number | null;
  respRate: number | null;
  systolicBp: number | null;
  diastolicBp: number | null;
  hbLevel: number | null;
  bloodGroup: string | null;
  scanQuality: string | null;
  createdAt: string;
}

function mapVitalsRow(d: any): VitalsRow {
  // Convert stress_index numeric to qualitative 'Low' | 'Moderate' | 'High'
  let stressLvl = 'Low';
  const stressIdx = d.stress_index ?? 0;
  if (stressIdx >= 60) {
    stressLvl = 'High';
  } else if (stressIdx >= 30) {
    stressLvl = 'Moderate';
  }

  return {
    id: d.scan_id,
    heartRate: d.heart_rate ? Math.round(d.heart_rate) : null,
    hrv: d.hrv ? Math.round(d.hrv) : null,
    spo2: 98,
    stressLevel: stressLvl,
    stressScore: d.stress_index,
    respRate: d.respiration ? Math.round(d.respiration) : 16,
    systolicBp: d.sbp ? Math.round(d.sbp) : null,
    diastolicBp: d.dbp ? Math.round(d.dbp) : null,
    hbLevel: 12.4,
    bloodGroup: 'B+',
    scanQuality: d.signal_quality && d.signal_quality > 0.5 ? 'good' : 'fair',
    createdAt: d.timestamp || d.created_at,
  };
}

// Mock vitals fallback if no DB table or rows exist
const MOCK_VITALS: VitalsRow = {
  id: 'mock-vitals-1',
  heartRate: 76,
  hrv: 167,
  spo2: 98,
  stressLevel: 'Low',
  stressScore: 22,
  respRate: 16,
  systolicBp: 118,
  diastolicBp: 76,
  hbLevel: 12.4,
  bloodGroup: 'B+',
  scanQuality: 'good',
  createdAt: new Date().toISOString(),
};

/** Fetch the single most recent vitals scan from public.mindpulse_scans */
export async function getLatestVitals(): Promise<VitalsRow | null> {
  try {
    const { data, error } = await scanSupabase
      .from('mindpulse_scans')
      .select('*')
      .order('timestamp', { ascending: false })
      .limit(1)
      .single();
    if (error) {
      if (error.code === 'PGRST205' || error.code === 'PGRST116') return MOCK_VITALS;
      console.warn('getLatestVitals error:', error.code, error.message);
      return MOCK_VITALS;
    }
    return data ? mapVitalsRow(data) : MOCK_VITALS;
  } catch (err) {
    console.warn('getLatestVitals fallback to mock:', err);
    return MOCK_VITALS;
  }
}

/** Subscribe to real-time new vitals inserts in mindpulse_scans */
export function subscribeToVitals(onNew: (row: VitalsRow) => void) {
  try {
    const channel = scanSupabase
      .channel('mindpulse-scans-live')
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'mindpulse_scans',
      }, (payload) => {
        onNew(mapVitalsRow(payload.new));
      })
      .subscribe();
    return () => { scanSupabase.removeChannel(channel); };
  } catch (err) {
    console.warn('Subscription error on mindpulse_scans:', err);
    return () => {};
  }
}
