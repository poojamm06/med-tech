// ═══════════════════════════════════════════════════════
// TypeScript Interfaces & Types
// ═══════════════════════════════════════════════════════

export interface PatientData {
  name: string;
  age: number;
  phone: string;
  pregnancyWeek: number;
  bloodGroup: string;
  emergencyContact: string;
  medicalConditions: string;
  previousPregnancy: boolean;
  uploadedReport: FileData | null;
}

export interface DoctorData {
  name: string;
  hospitalName: string;
  registrationNumber: string;
  medicalCouncilNumber: string;
  specialization: string;
  yearsOfExperience: number;
  hospitalEmail: string;
  phone: string;
  hospitalAddress: string;
  medicalLicense: FileData | null;
  identityCard: FileData | null;
  profilePhoto: FileData | null;
  certified: boolean;
}

export interface FileData {
  name: string;
  size: number;
  type: string;
  uploadProgress: number;
  url?: string;
}

export interface Appointment {
  id: string;
  date: string;
  time: string;
  doctorName: string;
  type: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}

export interface PatientInQueue {
  id: string;
  name: string;
  age: number;
  pregnancyWeek: number;
  priority: 'normal' | 'high' | 'urgent';
  callDuration: string;
  status: 'waiting' | 'in-call' | 'completed';
  phone: string;
  bloodGroup: string;
}

export interface PatientVisit {
  id: string;
  date: string;
  symptoms: string[];
  diagnosis: string;
  prescription: string;
  reports: string[];
  doctorName: string;
}

export interface ConsultationNote {
  id: string;
  patientName: string;
  date: string;
  notes: string;
  diagnosis: string;
  prescription: string;
}

export interface Report {
  id: string;
  patientName: string;
  fileName: string;
  date: string;
  type: string;
  status: 'pending' | 'reviewed' | 'flagged';
  size: string;
}

export type SidebarItem = {
  id: string;
  label: string;
  icon: string;
  path?: string;
};

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastData {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}
