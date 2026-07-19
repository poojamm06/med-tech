// ═══════════════════════════════════════════════════════
// PATIENT DASHBOARD PAGE — PAGE 3
// ═══════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Calendar, FileText, User, Shield, Info,
  Plus, Search, ChevronRight, CheckCircle, Bell, Globe, Sparkles,
  Video, X, Clock
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import type { FileData } from '../../types';
import type { AppointmentRecord, VitalsRow } from '../../supabaseClient';
import {
  getAppointmentsForPatient,
  getDoctorsList,
  bookAppointment,
  updateAppointmentStatus,
  supabase,
  getLatestVitals,
  subscribeToVitals,
} from '../../supabaseClient';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Timeline from '../../components/ui/Timeline';
import VideoCard from '../../components/patient/VideoCard';
import ReportCard from '../../components/patient/ReportCard';
import UploadBox from '../../components/ui/UploadBox';
import JitsiMeet from '../../components/ui/JitsiMeet';

export default function PatientDashboard() {
  const { patientData, activeSidebarItem, addToast } = useAppContext();

  // Fallback state if registration was skipped or page loaded directly
  const patient = patientData || {
    name: 'Ananya Verma',
    age: 28,
    pregnancyWeek: 24,
    bloodGroup: 'B+',
    emergencyContact: 'Vijay Verma (+91 99887 76655)',
    medicalConditions: 'None',
    previousPregnancy: false,
    uploadedReport: null,
  };

  // State to manage additional uploaded reports in dashboard
  const [reports, setReports] = useState<Array<{ name: string; date: string; size: string }>>([
    { name: 'Maternity_Anomaly_Scan.pdf', date: '2026-07-15', size: '2.4 MB' },
    { name: 'First_Trimester_Blood_Report.pdf', date: '2026-06-10', size: '1.2 MB' },
  ]);
  const [dashboardUploadFile, setDashboardUploadFile] = useState<FileData | null>(null);

  // Settings form states
  const [notifyApp, setNotifyApp] = useState(true);
  const [notifySms, setNotifySms] = useState(false);
  const [lang, setLang] = useState('en');

  const handleAddReport = (file: FileData) => {
    setReports(prev => [
      { name: file.name, date: new Date().toISOString().split('T')[0], size: `${(file.size / (1024 * 1024)).toFixed(1)} MB` },
      ...prev,
    ]);
    setDashboardUploadFile(null);
    addToast({ type: 'success', message: 'New medical report uploaded!' });
  };

  const handleRemoveReport = (name: string) => {
    setReports(prev => prev.filter(r => r.name !== name));
    addToast({ type: 'info', message: 'Report removed.' });
  };

  // Live appointments state (from Supabase)
  const [liveAppointments, setLiveAppointments] = useState<AppointmentRecord[]>([]);

  // Live vitals from MindPulse scan DB (always has data — falls back to mock if table missing)
  const [latestVitals, setLatestVitals] = useState<VitalsRow | null>(null);
  const [vitalsLoading, setVitalsLoading] = useState(true);

  // Active Jitsi session state
  const [activeJitsiRoom, setActiveJitsiRoom] = useState<string | null>(null);
  const [activeAptLabel, setActiveAptLabel] = useState('');

  // Book appointment modal
  const [showBookModal, setShowBookModal] = useState(false);
  const [doctorsList, setDoctorsList] = useState<Array<{ phone: string; name: string; specialization: string; hospitalName: string }>>([]);
  const [selectedDoctorPhone, setSelectedDoctorPhone] = useState('');
  const [bookDate, setBookDate] = useState('');
  const [bookTime, setBookTime] = useState('');
  const [bookNotes, setBookNotes] = useState('');
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (!patientData?.phone) return;

    // Fetch initial appointments (falls back to in-memory mock if table missing)
    getAppointmentsForPatient(patientData.phone)
      .then(setLiveAppointments)
      .catch(console.error);

    // Subscribe realtime
    const channel = supabase
      .channel('patient-appointments')
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'appointments',
        filter: `patient_phone=eq.${patientData.phone}`,
      }, () => {
        getAppointmentsForPatient(patientData.phone!)
          .then(setLiveAppointments)
          .catch(console.error);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [patientData?.phone]);

  // Fetch latest vitals scan from MindPulse scan DB
  // Always returns data — falls back to mock values if table hasn't been created yet
  useEffect(() => {
    setVitalsLoading(true);
    getLatestVitals()
      .then(v => { setLatestVitals(v); })
      .catch(console.error)
      .finally(() => setVitalsLoading(false));

    const unsubscribe = subscribeToVitals((row) => {
      setLatestVitals(row);
    });
    return unsubscribe;
  }, []);

  // Load doctors list when modal opens
  const handleOpenBookModal = () => {
    setShowBookModal(true);
    getDoctorsList().then(setDoctorsList).catch(console.error);
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctorPhone || !bookDate || !bookTime) {
      addToast({ type: 'error', message: 'Please fill in all fields.' }); return;
    }
    const selectedDoc = doctorsList.find(d => d.phone === selectedDoctorPhone);
    if (!selectedDoc) return;

    setBookingLoading(true);
    try {
      await bookAppointment({
        patientPhone: patientData!.phone,
        patientName: patientData!.name,
        doctorPhone: selectedDoc.phone,
        doctorName: selectedDoc.name,
        date: bookDate,
        time: bookTime,
        type: 'Video Consultation',
        notes: bookNotes,
      });
      addToast({ type: 'success', message: `Appointment booked with Dr. ${selectedDoc.name}!` });
      setSelectedDoctorPhone(''); setBookDate(''); setBookTime(''); setBookNotes('');
    } catch (err) {
      addToast({ type: 'error', message: 'Could not book appointment. Please try again.' });
    } finally {
      setBookingLoading(false);
    }
  };

  const handleJoinCall = (apt: AppointmentRecord) => {
    setActiveJitsiRoom(apt.jitsiRoom);
    setActiveAptLabel(`Dr. ${apt.doctorName} - ${apt.date} ${apt.time}`);
  };

  const handleStartDirectConsultation = async () => {
    // 1. Find the first available doctor or fallback
    let docPhone = '9876543277'; // Fallback to Dr. saaivishrudh
    let docName = 'saaivishrudh';

    try {
      const list = await getDoctorsList();
      if (list && list.length > 0) {
        docPhone = list[0].phone;
        docName = list[0].name;
      }
    } catch (e) {
      console.warn('Failed to load doctors list, using default fallback.');
    }

    try {
      addToast({ type: 'info', message: 'Connecting video consultation call...' });

      // 2. Book appointment instantly
      const apt = await bookAppointment({
        patientPhone: patientData?.phone || '8838344590',
        patientName: patientData?.name || patient.name,
        doctorPhone: docPhone,
        doctorName: docName.startsWith('Dr.') ? docName : `Dr. ${docName}`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Instant Consultation',
        notes: 'Patient initiated consultation call'
      });

      // 3. Mark it active immediately so both join the same room
      await updateAppointmentStatus(apt.id, 'active');

      // 4. Open Jitsi overlay
      setActiveJitsiRoom(apt.jitsiRoom);
      setActiveAptLabel(`Instant Consultation with ${docName.startsWith('Dr.') ? docName : `Dr. ${docName}`}`);
      addToast({ type: 'success', message: 'Video call connected!' });
    } catch (err) {
      console.error(err);
      addToast({ type: 'error', message: 'Could not connect. Please try again.' });
    }
  };

  // Convert live appointments into timeline items
  const timelineItems = liveAppointments.map(apt => ({
    id: apt.id,
    date: apt.date,
    title: `${apt.type} with Dr. ${apt.doctorName}`,
    description: `${apt.time} — ${apt.notes || 'Video Consultation'}`,
    status: apt.status === 'completed' ? ('completed' as const) : apt.status === 'active' ? ('current' as const) : ('upcoming' as const),
    icon: <Calendar className="w-4 h-4 text-white" />,
  }));

  return (
    <DashboardLayout
      type="patient"
      userName={patient.name}
      subtitle={`Week ${patient.pregnancyWeek} of pregnancy`}
      badge={{ text: 'Healthy', variant: 'success' }}
    >
      <AnimatePresence>
        {/* Render different panels based on selected sidebar item */}
        {activeSidebarItem === 'dashboard' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 pb-20"
          >
            {/* ── TOP ROW: 4 Hero Stat Cards ── */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* Pregnancy Progress Card */}
              <div className="glass-card p-6 rounded-3xl flex flex-col justify-between group hover:border-primary/20 transition-all cursor-default">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[11px] text-secondary font-bold bg-secondary-container/20 px-3 py-1 rounded-full uppercase tracking-wider">
                    Week {patient.pregnancyWeek}
                  </span>
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>child_care</span>
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-primary mb-1">Pregnancy Progress</h3>
                  <p className="text-xs text-text-muted mb-3">
                    {patient.pregnancyWeek <= 12 ? 'Size: Blueberry • 1st Trimester' : patient.pregnancyWeek <= 27 ? 'Size: Mango • 2nd Trimester' : 'Size: Pineapple • 3rd Trimester'}
                  </p>
                  <div className="w-full bg-surface-container-high h-2.5 rounded-full overflow-hidden">
                    <div className="bg-secondary h-full rounded-full transition-all" style={{ width: `${Math.round((patient.pregnancyWeek / 40) * 100)}%` }} />
                  </div>
                  <p className="text-[11px] text-secondary mt-2 font-semibold">
                    {Math.round((patient.pregnancyWeek / 40) * 100)}% Complete • {(40 - patient.pregnancyWeek) * 7} Days to go
                  </p>
                </div>
              </div>

              {/* Next Visit Card */}
              <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[11px] text-primary font-bold bg-accent px-3 py-1 rounded-full uppercase tracking-wider">Upcoming</span>
                  <span className="material-symbols-outlined text-primary">event</span>
                </div>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-primary mb-1">Next Visit</h3>
                  <p className="text-xs text-text-muted mb-3">Regular Checkup Appointment</p>
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <span className="material-symbols-outlined text-[18px]">schedule</span>
                    <span className="text-sm">Jul 20, 2026 • 10:00 AM</span>
                  </div>
                </div>
              </div>

              {/* Primary Consultant Card */}
              <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[11px] text-text-secondary font-bold bg-surface-container-high px-3 py-1 rounded-full uppercase tracking-wider">Obstetrician</span>
                  <span className="material-symbols-outlined text-text-muted">medical_information</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-primary font-bold text-lg">
                    PS
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-primary leading-tight">Dr. Priya Sharma</h3>
                    <p className="text-xs text-text-muted">City Maternity Clinic</p>
                  </div>
                </div>
              </div>

              {/* Health Profile Card — live vitals from MindPulse scans DB */}
              <div className="glass-card p-6 rounded-3xl flex flex-col justify-between hover:border-primary/20 transition-all relative overflow-hidden">
                <div className="flex justify-between items-start mb-3">
                  <span className="text-[11px] text-danger font-bold bg-danger-light/30 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                    {latestVitals && !vitalsLoading && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                    Health Profile
                  </span>
                  <span className="material-symbols-outlined text-danger" style={{ fontVariationSettings: "'FILL' 1" }}>ecg</span>
                </div>

                {vitalsLoading ? (
                  <div className="flex items-center gap-2 text-text-muted text-xs mt-2">
                    <span className="animate-spin material-symbols-outlined text-base">progress_activity</span>
                    Loading scan data…
                  </div>
                ) : latestVitals ? (
                  <div>
                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mb-3">
                      Last Scan · {new Date(latestVitals.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })} at {new Date(latestVitals.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                      <div>
                        <p className="text-[9px] text-text-muted uppercase font-bold tracking-wider">Heart Rate</p>
                        <p className="text-base font-bold text-primary leading-tight mt-0.5">
                          {latestVitals.heartRate ?? '–'} <span className="text-[10px] font-normal text-text-muted font-mono">BPM</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-[9px] text-text-muted uppercase font-bold tracking-wider">HRV (RMSSD)</p>
                        <p className="text-base font-bold text-primary leading-tight mt-0.5">
                          {latestVitals.hrv ?? '–'} <span className="text-[10px] font-normal text-text-muted font-mono">ms</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-[9px] text-text-muted uppercase font-bold tracking-wider">Blood Pressure</p>
                        <p className="text-base font-bold text-primary leading-tight mt-0.5">
                          {latestVitals.systolicBp && latestVitals.diastolicBp
                            ? `${latestVitals.systolicBp}/${latestVitals.diastolicBp}`
                            : '–'}
                          <span className="text-[10px] font-normal text-text-muted font-mono"> mmHg</span>
                        </p>
                      </div>
                      <div>
                        <p className="text-[9px] text-text-muted uppercase font-bold tracking-wider">Stress Score</p>
                        <p className="text-base font-bold text-primary leading-tight mt-0.5">
                          {latestVitals.stressScore ?? '–'}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-primary mb-2">Scan Details</h3>
                    <p className="text-xs text-text-secondary leading-normal">No scan data found.</p>
                  </div>
                )}
              </div>
            </section>

            {/* ── MIDDLE ROW: Video (2/3) + Recent Reports (1/3) ── */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Video Consultation Hero Card (Large, 2/3 width) */}
                <div className="lg:col-span-2 relative overflow-hidden rounded-[32px] bg-primary group shadow-xl min-h-[360px]">
                  {/* Animated background blobs */}
                  <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                    <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-secondary/40 blur-3xl" />
                    <div className="absolute -left-8 bottom-0 w-48 h-48 rounded-full bg-accent/30 blur-2xl" />
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full bg-white/60"
                        style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%` }}
                        animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
                      />
                    ))}
                  </div>

                  <div className="relative z-10 p-10 h-full flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-secondary text-white rounded-full text-xs font-semibold mb-6 pulse-animation">
                        <span className="w-2 h-2 rounded-full bg-white" />
                        Telemedicine — Video Consultation
                      </div>
                      <h2 className="font-display text-3xl font-bold text-white max-w-sm mb-3 leading-tight">
                        Your Prenatal Video Consultations
                      </h2>
                      <p className="text-white/70 text-sm max-w-xs leading-relaxed">
                        Book a slot with your doctor or join an active consultation instantly.
                      </p>
                    </div>

                    {/* Live appointment join buttons */}
                    <div className="flex flex-wrap items-center gap-3 mt-6">
                      <button
                        onClick={handleOpenBookModal}
                        className="bg-white text-primary px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 hover:bg-accent transition-colors shadow-lg active:scale-95 duration-200"
                      >
                        <Plus className="w-4 h-4" /> Book Appointment
                      </button>

                      {/* Show active/upcoming appointments as join buttons */}
                      {liveAppointments
                        .filter(a => a.status === 'active' || a.status === 'upcoming')
                        .slice(0, 2)
                        .map(apt => (
                          <button
                            key={apt.id}
                            onClick={() => handleJoinCall(apt)}
                            className="bg-secondary/80 text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2.5 hover:bg-secondary transition-colors border border-white/10"
                          >
                            <Video className="w-4 h-4" />
                            {apt.status === 'active' ? 'Join Active Call' : `Join — ${apt.date}`}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>

              {/* Recent Reports (1/3 width) */}
              <div className="bg-surface-container-low rounded-[32px] p-7 flex flex-col border border-outline-variant/30">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-display text-base font-bold text-primary">Recent Reports</h3>
                  <button
                    className="text-[11px] text-secondary font-bold hover:underline"
                    onClick={() => addToast({ type: 'info', message: 'Navigate to Reports tab in the sidebar.' })}
                  >
                    View All
                  </button>
                </div>
                <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1 pr-1">
                  {[
                    { icon: 'description', color: 'secondary', name: 'Maternity Anomaly Scan', date: 'Jul 15, 2026 • 2.4 MB' },
                    { icon: 'biotech', color: 'primary', name: 'Blood Panel Report', date: 'Jun 28, 2026 • 1.8 MB' },
                    { icon: 'radiology', color: 'danger', name: 'First Trimester Scan', date: 'Jun 10, 2026 • 5.2 MB' },
                  ].map((rep, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant hover:border-secondary transition-all cursor-pointer group/rep">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-${rep.color === 'danger' ? 'danger-light' : 'secondary-container'}/20 text-${rep.color} flex items-center justify-center group-hover/rep:bg-${rep.color} group-hover/rep:text-white transition-colors`}>
                          <span className="material-symbols-outlined text-[20px]">{rep.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-primary truncate">{rep.name}</h4>
                          <p className="text-[10px] text-text-muted">{rep.date}</p>
                        </div>
                        <span className="material-symbols-outlined text-text-muted group-hover/rep:text-secondary text-[18px]">download</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ── BOTTOM ROW: Horizontal Maternity Care Timeline ── */}
            <section className="bg-surface-container-lowest rounded-[32px] p-8 shadow-sm border border-outline-variant/30">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="font-display text-[20px] font-bold text-primary">Maternity Care Timeline</h3>
                  <p className="text-xs text-text-muted mt-1">Tracking your milestones through all three trimesters</p>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                  </button>
                  <button className="p-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors">
                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                  </button>
                </div>
              </div>

              <div className="relative overflow-x-auto">
                {/* Horizontal Line */}
                <div className="absolute top-[30px] left-0 w-full h-[2px] bg-outline-variant/30 z-0" />

                <div className="relative z-10 flex justify-between gap-4 px-4 min-w-[700px]">
                  {[
                    { week: 4, label: 'Confirmation', sub: 'Visit Completed', icon: 'check_circle', status: 'done' },
                    { week: 7, label: 'Fetal Heartbeat', sub: 'In Progress', icon: 'favorite', status: 'current' },
                    { week: 12, label: 'NT Scan', sub: `Oct 24th`, icon: 'biotech', status: 'future' },
                    { week: 20, label: 'Anomaly Scan', sub: 'Scheduled', icon: 'monitor_heart', status: 'future' },
                    { week: 24, label: 'Glucose Test', sub: 'Upcoming', icon: 'medication', status: 'future' },
                  ].map((m, i) => (
                    <motion.div
                      key={m.week}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className={`flex flex-col items-center w-36 text-center ${m.status === 'current' ? 'scale-110' : ''}`}
                    >
                      <div className={`mb-4 text-[11px] font-bold ${m.status === 'current' ? 'text-secondary' : 'text-text-muted'}`}>
                        Week {m.week}
                      </div>
                      <div className={`
                        flex items-center justify-center mb-4 border-4 border-white shadow-md relative
                        ${m.status === 'done' ? 'w-12 h-12 rounded-full bg-secondary text-white' :
                          m.status === 'current' ? 'w-14 h-14 rounded-full bg-primary text-white border-secondary' :
                          'w-12 h-12 rounded-full bg-surface-container-high text-text-muted'}
                      `}>
                        <span className="material-symbols-outlined text-[20px]" style={m.status !== 'future' ? { fontVariationSettings: "'FILL' 1" } : {}}>
                          {m.icon}
                        </span>
                        {m.status === 'current' && (
                          <motion.div
                            className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full border-2 border-white"
                            animate={{ scale: [1, 1.4, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        )}
                      </div>
                      <h4 className="text-[11px] font-bold text-primary">{m.label}</h4>
                      <p className={`text-[10px] mt-0.5 font-semibold ${m.status === 'current' ? 'text-secondary' : 'text-text-muted'}`}>{m.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

          </motion.div>

        )}

        {/* Video Consultation Tab */}
        {activeSidebarItem === 'video' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <VideoCard onStartCall={handleStartDirectConsultation} />
          </motion.div>
        )}
        {/* Previous Reports Tab */}
        {activeSidebarItem === 'reports' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card variant="default" padding="lg">
              <h3 className="text-lg font-bold text-text-primary mb-2">Previous Medical Reports</h3>
              <p className="text-xs text-text-secondary mb-6">Manage all your prenatal test reports, ultrasound files, and clinical prescriptions.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Upload box */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-primary">Upload New PDF Document</h4>
                  <UploadBox
                    label="Select Report File"
                    accept=".pdf"
                    file={dashboardUploadFile}
                    onFileSelect={(file) => setDashboardUploadFile(file)}
                    onFileRemove={() => setDashboardUploadFile(null)}
                  />
                  {dashboardUploadFile && (
                    <Button onClick={() => handleAddReport(dashboardUploadFile)} fullWidth>
                      Confirm Report Upload
                    </Button>
                  )}
                </div>

                {/* Uploaded List */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-text-primary">Clinical Files ({reports.length})</h4>
                  <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                    {reports.map((rep, idx) => (
                      <ReportCard
                        key={idx}
                        fileName={rep.name}
                        date={rep.date}
                        size={rep.size}
                        onView={() => alert(`Opening PDF: ${rep.name}`)}
                        onDownload={() => alert(`Downloading PDF: ${rep.name}`)}
                        onRemove={() => handleRemoveReport(rep.name)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Appointments Tab */}
        {activeSidebarItem === 'appointments' && (() => {
          // Load doctors when tab is active
          if (doctorsList.length === 0) {
            getDoctorsList().then(setDoctorsList).catch(console.error);
          }
          return (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              {/* Header */}
              <div>
                <h2 className="text-xl font-bold text-text-primary">Appointments</h2>
                <p className="text-sm text-text-secondary mt-0.5">Select a doctor and book your video consultation.</p>
              </div>

              {/* Doctor Cards Grid */}
              <div>
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">Available Doctors</h3>
                {doctorsList.length === 0 ? (
                  <div className="flex items-center gap-2 text-text-muted text-sm py-4">
                    <span className="animate-spin material-symbols-outlined text-base">progress_activity</span>
                    Loading doctors…
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {doctorsList.map(doc => {
                      const isSelected = selectedDoctorPhone === doc.phone;
                      return (
                        <button
                          key={doc.phone}
                          onClick={() => setSelectedDoctorPhone(isSelected ? '' : doc.phone)}
                          className={`text-left p-5 rounded-2xl border-2 transition-all duration-200 ${
                            isSelected
                              ? 'border-primary bg-primary/5 shadow-md'
                              : 'border-outline-variant/40 bg-surface-container-low hover:border-primary/40 hover:bg-surface-container'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-base shrink-0 ${isSelected ? 'bg-primary' : 'bg-secondary'}`}>
                              {doc.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-text-primary text-sm truncate">Dr. {doc.name}</h4>
                              <p className="text-xs text-text-secondary mt-0.5 truncate">{doc.specialization}</p>
                              <p className="text-[11px] text-text-muted mt-0.5 truncate">{doc.hospitalName}</p>
                            </div>
                            {isSelected && (
                              <span className="material-symbols-outlined text-primary text-[20px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            )}
                          </div>
                          <div className="mt-3 flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            <span className="text-[11px] text-emerald-600 font-semibold">Available for video consultation</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Inline Booking Form — appears when a doctor is selected */}
              {selectedDoctorPhone && (() => {
                const selDoc = doctorsList.find(d => d.phone === selectedDoctorPhone);
                return (
                  <motion.div
                    key={selectedDoctorPhone}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-surface-container-low border-2 border-primary/20 rounded-3xl p-6"
                  >
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-base">
                        {selDoc?.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="font-bold text-text-primary text-sm">Book with Dr. {selDoc?.name}</h4>
                        <p className="text-xs text-text-secondary">{selDoc?.specialization} · {selDoc?.hospitalName}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Date */}
                      <div>
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">
                          Appointment Date
                        </label>
                        <input
                          type="date"
                          value={bookDate}
                          onChange={e => setBookDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 rounded-xl border border-outline-variant text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none bg-white"
                        />
                      </div>

                      {/* Time */}
                      <div>
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">
                          Preferred Time
                        </label>
                        <input
                          type="time"
                          value={bookTime}
                          onChange={e => setBookTime(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-outline-variant text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none bg-white"
                        />
                      </div>

                      {/* Notes — full width */}
                      <div className="sm:col-span-2">
                        <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">
                          Brief Notes (optional)
                        </label>
                        <textarea
                          value={bookNotes}
                          onChange={e => setBookNotes(e.target.value)}
                          rows={2}
                          placeholder="Describe symptoms or questions for the doctor…"
                          className="w-full px-4 py-3 rounded-xl border border-outline-variant text-sm resize-none focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none bg-white"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 mt-5">
                      <button
                        onClick={() => { setSelectedDoctorPhone(''); setBookDate(''); setBookTime(''); setBookNotes(''); }}
                        className="px-5 py-3 rounded-xl border border-outline-variant text-sm font-semibold text-text-secondary hover:bg-surface-variant transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleBookAppointment}
                        disabled={bookingLoading || !bookDate || !bookTime}
                        className="flex-1 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-secondary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {bookingLoading ? (
                          <>
                            <span className="animate-spin material-symbols-outlined text-base">progress_activity</span>
                            Booking…
                          </>
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_add_on</span>
                            Confirm Booking with Dr. {selDoc?.name}
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })()}

              {/* Booked Appointments Timeline */}
              <div>
                <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider mb-3">Your Appointments</h3>
                {liveAppointments.length === 0 ? (
                  <div className="bg-surface-container-low border border-outline-variant/40 rounded-2xl p-8 text-center">
                    <span className="material-symbols-outlined text-4xl text-text-muted mb-2 block">event_busy</span>
                    <p className="text-sm font-semibold text-text-secondary">No appointments yet</p>
                    <p className="text-xs text-text-muted mt-1">Select a doctor above and book your first appointment.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {liveAppointments.map(apt => (
                      <div
                        key={apt.id}
                        className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                          apt.status === 'active'
                            ? 'border-emerald-300 bg-emerald-50'
                            : apt.status === 'completed'
                            ? 'border-outline-variant/30 bg-surface-container-lowest opacity-70'
                            : 'border-outline-variant/40 bg-surface-container-low hover:border-primary/30'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          apt.status === 'active' ? 'bg-emerald-500 text-white' :
                          apt.status === 'completed' ? 'bg-surface-container text-text-muted' :
                          'bg-secondary-container/30 text-secondary'
                        }`}>
                          <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: apt.status !== 'upcoming' ? "'FILL' 1" : "'FILL' 0" }}>
                            {apt.status === 'active' ? 'video_call' : apt.status === 'completed' ? 'check_circle' : 'calendar_month'}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-sm font-bold text-text-primary">{apt.type} with Dr. {apt.doctorName}</h4>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              apt.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                              apt.status === 'completed' ? 'bg-surface-container text-text-muted' :
                              'bg-primary/10 text-primary'
                            }`}>
                              {apt.status.charAt(0).toUpperCase() + apt.status.slice(1)}
                            </span>
                          </div>
                          <p className="text-xs text-text-muted mt-0.5">{apt.date} · {apt.time}{apt.notes ? ` — ${apt.notes}` : ''}</p>
                        </div>
                        {apt.status === 'active' && (
                          <button
                            onClick={() => handleJoinCall(apt)}
                            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors shrink-0"
                          >
                            <span className="material-symbols-outlined text-[16px]">videocam</span>
                            Join Call
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })()}

        {/* Settings Tab */}
        {activeSidebarItem === 'settings' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <Card variant="default" padding="lg">
              <h3 className="text-lg font-bold text-text-primary mb-4">Patient Profile Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Emergency Contact Details" value={patient.emergencyContact} readOnly />
                <Input label="Prior Health Conditions" value={patient.medicalConditions} readOnly />
              </div>
            </Card>

            <Card variant="default" padding="lg">
              <h3 className="text-lg font-bold text-text-primary mb-4">Notification Settings</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyApp}
                    onChange={(e) => setNotifyApp(e.target.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary/30"
                  />
                  <div>
                    <p className="text-sm font-semibold text-text-primary">App Push Notifications</p>
                    <p className="text-xs text-text-secondary">Get real-time checkup reminders and doctor alerts</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifySms}
                    onChange={(e) => setNotifySms(e.target.checked)}
                    className="rounded border-gray-300 text-primary focus:ring-primary/30"
                  />
                  <div>
                    <p className="text-sm font-semibold text-text-primary">SMS Alerts</p>
                    <p className="text-xs text-text-secondary">Receive prescription details and vitals log summaries on SMS</p>
                  </div>
                </label>
              </div>
            </Card>

            <Card variant="default" padding="lg">
              <h3 className="text-lg font-bold text-text-primary mb-4">Portal Preferences</h3>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Display Language</label>
                <select
                  value={lang}
                  onChange={(e) => setLang(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none"
                >
                  <option value="en">English (US)</option>
                  <option value="ta">Tamil (தமிழ்)</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                </select>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── FAB: Floating Action Button ── */}
      {activeSidebarItem === 'dashboard' && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-10 right-10 w-16 h-16 bg-primary text-white rounded-2xl shadow-2xl flex items-center justify-center group hover:bg-secondary transition-all duration-300 z-50"
          title="Quick Action"
        >
          <motion.span
            className="material-symbols-outlined text-[32px]"
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.2 }}
          >
            add
          </motion.span>
        </motion.button>
      )}
      {/* ── Jitsi Full-Screen Overlay ── */}
      <AnimatePresence>
        {activeJitsiRoom && (
          <motion.div
            key="jitsi-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-gray-950 flex flex-col"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-6 py-3 bg-gray-900 border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-white font-semibold text-sm">{activeAptLabel}</span>
              </div>
              <button
                onClick={() => { setActiveJitsiRoom(null); setActiveAptLabel(''); }}
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <X className="w-4 h-4" /> Leave Call
              </button>
            </div>
            {/* Jitsi embed */}
            <div className="flex-1 overflow-hidden">
              <JitsiMeet
                roomName={activeJitsiRoom}
                displayName={patient.name}
                onReadyToClose={() => { setActiveJitsiRoom(null); setActiveAptLabel(''); }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Book Appointment Modal ── */}
      <AnimatePresence>
        {showBookModal && (
          <motion.div
            key="book-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 relative"
            >
              <button
                onClick={() => setShowBookModal(false)}
                className="absolute top-4 right-4 text-text-muted hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold text-text-primary mb-1">Book a Consultation</h2>
              <p className="text-sm text-text-secondary mb-6">Choose your doctor, date and time to reserve a video slot.</p>

              <div className="space-y-4">
                {/* Doctor selector */}
                <div>
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Select Doctor</label>
                  <select
                    value={selectedDoctorPhone}
                    onChange={e => setSelectedDoctorPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none"
                  >
                    <option value="">— Choose a doctor —</option>
                    {doctorsList.map(d => (
                      <option key={d.phone} value={d.phone}>
                        Dr. {d.name} · {d.specialization} · {d.hospitalName}
                      </option>
                    ))}
                  </select>
                  {doctorsList.length === 0 && (
                    <p className="text-xs text-text-muted mt-1">Loading available doctors...</p>
                  )}
                </div>

                {/* Date */}
                <div>
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Appointment Date</label>
                  <input type="date" value={bookDate} onChange={e => setBookDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none" />
                </div>

                {/* Time */}
                <div>
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Preferred Time</label>
                  <input type="time" value={bookTime} onChange={e => setBookTime(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none" />
                </div>

                {/* Notes */}
                <div>
                  <label className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5 block">Brief Notes (optional)</label>
                  <textarea value={bookNotes} onChange={e => setBookNotes(e.target.value)} rows={2}
                    placeholder="Symptoms, questions for doctor..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm resize-none focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none" />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowBookModal(false)}
                  className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-text-secondary hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button
                  onClick={handleBookAppointment}
                  disabled={bookingLoading}
                  className="flex-1 py-3 rounded-xl bg-primary text-white text-sm font-bold hover:bg-secondary transition-colors disabled:opacity-60"
                >
                  {bookingLoading ? 'Booking...' : 'Confirm Booking'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
