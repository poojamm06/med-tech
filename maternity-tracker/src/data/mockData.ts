// ═══════════════════════════════════════════════════════
// MOCK DATA — For UI Development Only
// TODO: Replace with actual API calls
// ═══════════════════════════════════════════════════════

import type { Appointment, PatientInQueue, PatientVisit, ConsultationNote, Report } from '../types';

export const mockAppointments: Appointment[] = [
  {
    id: 'apt-1',
    date: '2026-07-20',
    time: '10:00 AM',
    doctorName: 'Dr. Priya Sharma',
    type: 'Regular Checkup',
    status: 'upcoming',
    notes: 'Monthly pregnancy checkup - Week 24',
  },
  {
    id: 'apt-2',
    date: '2026-07-15',
    time: '2:30 PM',
    doctorName: 'Dr. Priya Sharma',
    type: 'Ultrasound',
    status: 'completed',
    notes: 'Anomaly scan completed. All normal.',
  },
  {
    id: 'apt-3',
    date: '2026-07-10',
    time: '11:00 AM',
    doctorName: 'Dr. Arun Kumar',
    type: 'Blood Test',
    status: 'completed',
    notes: 'Routine blood work - CBC, glucose tolerance test.',
  },
  {
    id: 'apt-4',
    date: '2026-08-05',
    time: '9:30 AM',
    doctorName: 'Dr. Priya Sharma',
    type: 'Regular Checkup',
    status: 'upcoming',
    notes: 'Week 28 checkup scheduled.',
  },
  {
    id: 'apt-5',
    date: '2026-06-28',
    time: '3:00 PM',
    doctorName: 'Dr. Meena Reddy',
    type: 'Nutrition Consultation',
    status: 'completed',
  },
];

export const mockPatientQueue: PatientInQueue[] = [
  {
    id: 'pq-1',
    name: 'Ananya Verma',
    age: 28,
    pregnancyWeek: 32,
    priority: 'urgent',
    callDuration: '0:00',
    status: 'waiting',
    phone: '+91 98765 43210',
    bloodGroup: 'B+',
  },
  {
    id: 'pq-2',
    name: 'Deepa Nair',
    age: 31,
    pregnancyWeek: 24,
    priority: 'high',
    callDuration: '0:00',
    status: 'waiting',
    phone: '+91 87654 32109',
    bloodGroup: 'O+',
  },
  {
    id: 'pq-3',
    name: 'Kavitha Rajan',
    age: 26,
    pregnancyWeek: 16,
    priority: 'normal',
    callDuration: '0:00',
    status: 'waiting',
    phone: '+91 76543 21098',
    bloodGroup: 'A+',
  },
  {
    id: 'pq-4',
    name: 'Sneha Patel',
    age: 29,
    pregnancyWeek: 38,
    priority: 'urgent',
    callDuration: '0:00',
    status: 'waiting',
    phone: '+91 65432 10987',
    bloodGroup: 'AB+',
  },
  {
    id: 'pq-5',
    name: 'Lakshmi Iyer',
    age: 33,
    pregnancyWeek: 20,
    priority: 'normal',
    callDuration: '0:00',
    status: 'waiting',
    phone: '+91 54321 09876',
    bloodGroup: 'O-',
  },
];

export const mockPatientHistory: PatientVisit[] = [
  {
    id: 'v-1',
    date: '2026-07-15',
    symptoms: ['Mild swelling in ankles', 'Occasional headaches'],
    diagnosis: 'Normal pregnancy progression. Mild edema observed.',
    prescription: 'Iron supplements, Folic acid, Rest with feet elevated',
    reports: ['Ultrasound_Week24.pdf', 'CBC_Report.pdf'],
    doctorName: 'Dr. Priya Sharma',
  },
  {
    id: 'v-2',
    date: '2026-07-01',
    symptoms: ['Morning nausea', 'Fatigue'],
    diagnosis: 'Typical second trimester symptoms. All vitals normal.',
    prescription: 'Vitamin B6 for nausea, Prenatal vitamins',
    reports: ['Glucose_Tolerance_Test.pdf'],
    doctorName: 'Dr. Priya Sharma',
  },
  {
    id: 'v-3',
    date: '2026-06-15',
    symptoms: ['Back pain', 'Difficulty sleeping'],
    diagnosis: 'Postural back pain due to pregnancy. Sleep hygiene counseling.',
    prescription: 'Pregnancy pillow recommended, Gentle stretching exercises',
    reports: ['Thyroid_Panel.pdf'],
    doctorName: 'Dr. Arun Kumar',
  },
  {
    id: 'v-4',
    date: '2026-06-01',
    symptoms: ['Regular checkup', 'No complaints'],
    diagnosis: 'All parameters within normal range. Baby growth on track.',
    prescription: 'Continue current supplements',
    reports: ['Anomaly_Scan.pdf', 'Blood_Pressure_Log.pdf'],
    doctorName: 'Dr. Priya Sharma',
  },
];

export const mockConsultationNotes: ConsultationNote[] = [
  {
    id: 'cn-1',
    patientName: 'Ananya Verma',
    date: '2026-07-15',
    notes: 'Patient reports mild ankle swelling. BP 120/80. Weight gain within normal range. Recommended regular walking and rest.',
    diagnosis: 'Normal pregnancy progression with mild edema',
    prescription: 'Iron 60mg daily, Calcium 500mg twice daily, Folic acid 5mg',
  },
  {
    id: 'cn-2',
    patientName: 'Deepa Nair',
    date: '2026-07-14',
    notes: 'Second trimester screening completed. All markers normal. Discussed birth plan and pain management options.',
    diagnosis: 'Healthy pregnancy - Week 24',
    prescription: 'Prenatal vitamins, DHA supplement',
  },
  {
    id: 'cn-3',
    patientName: 'Sneha Patel',
    date: '2026-07-13',
    notes: 'Patient at 38 weeks. Cervix 1cm dilated. Discussed signs of labor. Hospital bag checklist reviewed.',
    diagnosis: 'Term pregnancy - preparing for delivery',
    prescription: 'Continue all current medications, Evening primrose oil',
  },
];

export const mockReports: Report[] = [
  {
    id: 'r-1',
    patientName: 'Ananya Verma',
    fileName: 'Ultrasound_Week32.pdf',
    date: '2026-07-15',
    type: 'Ultrasound',
    status: 'reviewed',
    size: '2.4 MB',
  },
  {
    id: 'r-2',
    patientName: 'Deepa Nair',
    fileName: 'CBC_Report_July.pdf',
    date: '2026-07-14',
    type: 'Blood Test',
    status: 'pending',
    size: '1.1 MB',
  },
  {
    id: 'r-3',
    patientName: 'Kavitha Rajan',
    fileName: 'Glucose_Tolerance.pdf',
    date: '2026-07-13',
    type: 'Blood Test',
    status: 'reviewed',
    size: '0.8 MB',
  },
  {
    id: 'r-4',
    patientName: 'Sneha Patel',
    fileName: 'NST_Report.pdf',
    date: '2026-07-12',
    type: 'NST',
    status: 'flagged',
    size: '1.5 MB',
  },
  {
    id: 'r-5',
    patientName: 'Lakshmi Iyer',
    fileName: 'Anomaly_Scan.pdf',
    date: '2026-07-10',
    type: 'Ultrasound',
    status: 'reviewed',
    size: '3.2 MB',
  },
  {
    id: 'r-6',
    patientName: 'Ananya Verma',
    fileName: 'Thyroid_Panel.pdf',
    date: '2026-07-08',
    type: 'Blood Test',
    status: 'pending',
    size: '0.6 MB',
  },
];

export const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export const specializations = [
  'Obstetrics & Gynecology',
  'Maternal-Fetal Medicine',
  'Reproductive Endocrinology',
  'Neonatology',
  'General Medicine',
  'Pediatrics',
];
