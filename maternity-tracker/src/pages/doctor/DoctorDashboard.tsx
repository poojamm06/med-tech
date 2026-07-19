// ═══════════════════════════════════════════════════════
// DOCTOR DASHBOARD PAGE — PAGE 3
// ═══════════════════════════════════════════════════════

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Stethoscope, Video, FileText, CheckSquare,
  Clock, Search, Filter, ArrowUpDown, Bell, Settings,
  PhoneCall, ShieldAlert, BookOpen, CalendarCheck
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import {
  mockPatientQueue, mockPatientHistory, mockReports,
  mockConsultationNotes
} from '../../data/mockData';
import type { PatientInQueue, Report } from '../../types';
import type { AppointmentRecord } from '../../supabaseClient';
import {
  getAppointmentsForDoctor,
  updateAppointmentStatus,
  bookAppointment,
  getAllPatients,
  supabase
} from '../../supabaseClient';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import PatientQueueCard from '../../components/doctor/PatientQueueCard';
import VideoConsultation from '../../components/doctor/VideoConsultation';
import PatientHistoryTimeline from '../../components/doctor/PatientHistoryTimeline';
import ConsultationNotes from '../../components/doctor/ConsultationNotes';
import Timeline from '../../components/ui/Timeline';

export default function DoctorDashboard() {
  const { doctorData, activeSidebarItem, setActiveSidebarItem, addToast } = useAppContext();

  // Active call session state
  const [activeCallPatient, setActiveCallPatient] = useState<PatientInQueue | null>(null);
  const [activeJitsiRoom, setActiveJitsiRoom] = useState<string>('');
  const [activeAppointmentId, setActiveAppointmentId] = useState<string | null>(null);

  // Live Supabase appointments for doctor
  const [liveAppointments, setLiveAppointments] = useState<AppointmentRecord[]>([]);

  useEffect(() => {
    if (!doctorData?.phone) return;

    // Initial fetch
    getAppointmentsForDoctor(doctorData.phone)
      .then(setLiveAppointments)
      .catch(console.error);

    // Subscribe to realtime changes
    const channel = supabase
      .channel('doctor-appointments')
      .on('postgres_changes', {
        event: '*', schema: 'public', table: 'appointments',
        filter: `doctor_phone=eq.${doctorData.phone}`,
      }, () => {
        getAppointmentsForDoctor(doctorData.phone!)
          .then(setLiveAppointments)
          .catch(console.error);
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [doctorData?.phone]);

  // Fallback doctor profile details
  const doctor = doctorData || {
    name: 'Dr. Priya Sharma',
    hospitalName: 'Apollo Cradle Maternity Hospital',
    specialization: 'Obstetrics & Gynecology',
    yearsOfExperience: 12,
    phone: '+91 99999 88888',
  };

  // Queue state (loaded from Supabase database)
  const [patientQueue, setPatientQueue] = useState<PatientInQueue[]>([]);

  useEffect(() => {
    getAllPatients()
      .then(dbPatients => {
        const mapped: PatientInQueue[] = dbPatients.map((p, idx) => ({
          id: p.phone,
          name: p.name,
          age: p.age,
          pregnancyWeek: p.pregnancyWeek,
          priority: idx % 3 === 0 ? 'urgent' : idx % 3 === 1 ? 'high' : 'normal',
          callDuration: 'Waiting',
          status: 'waiting',
          phone: p.phone,
          bloodGroup: p.bloodGroup,
        }));
        setPatientQueue(mapped);
      })
      .catch(console.error);
  }, []);

  // Patient History view states
  const [historyPatientName, setHistoryPatientName] = useState('Ananya Verma');

  // Reports state
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [searchReport, setSearchReport] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [sortKey, setSortKey] = useState<'patientName' | 'date'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Consultation Notes list
  const [notes, setNotes] = useState(mockConsultationNotes);

  const handleAcceptCall = async (patient: PatientInQueue) => {
    try {
      // Create a dynamic, active video call in Supabase
      const apt = await bookAppointment({
        patientPhone: patient.phone,
        patientName: patient.name,
        doctorPhone: doctorData?.phone || doctor.phone,
        doctorName: doctorData?.name || doctor.name,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Instant Consultation',
        notes: 'Instant consultation started from queue'
      });

      // Update status to active so patient joins immediately
      await updateAppointmentStatus(apt.id, 'active');

      setActiveJitsiRoom(apt.jitsiRoom);
      setActiveAppointmentId(apt.id);
      setActiveCallPatient(patient);
      addToast({ type: 'success', message: `Connected call with ${patient.name}` });
    } catch (err) {
      console.error(err);
      addToast({ type: 'error', message: 'Could not connect the call. Please try again.' });
    }
  };

  // Accept a BOOKED appointment from Supabase → start Jitsi
  const handleStartAppointment = async (apt: AppointmentRecord) => {
    try {
      await updateAppointmentStatus(apt.id, 'active');
    } catch { /* ignore, still launch */ }
    setActiveJitsiRoom(apt.jitsiRoom);
    setActiveAppointmentId(apt.id);
    // Build a synthetic PatientInQueue for the consultation panel
    setActiveCallPatient({
      id: apt.id,
      name: apt.patientName,
      age: 0,
      pregnancyWeek: 0,
      priority: 'normal',
      callDuration: '0:00',
      status: 'in-call',
      phone: apt.patientPhone,
      bloodGroup: '-',
    });
    addToast({ type: 'success', message: `Starting consultation with ${apt.patientName}` });
  };

  const handleDeclineCall = (id: string) => {
    setPatientQueue(prev => prev.filter(p => p.id !== id));
    addToast({ type: 'info', message: 'Incoming call declined.' });
  };

  const handleViewHistory = (patientName: string) => {
    setHistoryPatientName(patientName);
    setActiveSidebarItem('patient-history');
  };

  const handleEndCall = async () => {
    if (activeCallPatient) {
      if (activeAppointmentId) {
        try { await updateAppointmentStatus(activeAppointmentId, 'completed'); } catch { /* ignore */ }
      }
      setPatientQueue(prev => prev.filter(p => p.id !== activeCallPatient.id));
      addToast({ type: 'info', message: `Consultation with ${activeCallPatient.name} completed.` });
      setActiveCallPatient(null);
      setActiveJitsiRoom('');
      setActiveAppointmentId(null);
    }
  };

  // Vitals stats cards calculations
  const totalPatientsWaiting = patientQueue.length;
  const todayConsultations = 12;
  const completedConsultations = 8;
  const pendingReportsCount = reports.filter(r => r.status === 'pending').length;

  // Filtered & Sorted Reports
  const filteredReports = reports.filter(r => {
    const matchesSearch = r.patientName.toLowerCase().includes(searchReport.toLowerCase()) || r.fileName.toLowerCase().includes(searchReport.toLowerCase());
    const matchesFilter = filterStatus === 'all' || r.status === filterStatus;
    return matchesSearch && matchesFilter;
  }).sort((a, b) => {
    let aVal = a[sortKey];
    let bVal = b[sortKey];
    if (sortOrder === 'asc') return aVal.localeCompare(bVal);
    return bVal.localeCompare(aVal);
  });

  const toggleSort = (key: 'patientName' | 'date') => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  // Convert live doctor appointments into timeline format for the sidebar
  const doctorTimelineItems = liveAppointments.slice(0, 5).map((apt, i) => ({
    id: apt.id,
    date: apt.date,
    title: `${apt.type} — ${apt.patientName}`,
    description: `${apt.time} | ${apt.notes || 'Video Consultation'}`,
    status: apt.status === 'completed' ? ('completed' as const) : apt.status === 'active' ? ('current' as const) : ('upcoming' as const),
    icon: <Clock className="w-4 h-4" />,
  }));

  // Settings mock states
  const [notifSound, setNotifSound] = useState(true);
  const [autoAccept, setAutoAccept] = useState(false);

  return (
    <DashboardLayout
      type="doctor"
      userName={doctor.name}
      subtitle={doctor.hospitalName}
      badge={{ text: doctor.specialization, variant: 'primary' }}
    >
      <AnimatePresence mode="wait">
        {/* Render Live Jitsi Consultation if a call is active */}
        {activeCallPatient ? (
          <motion.div
            key="active-video-call"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <PhoneCall className="w-5 h-5 text-success animate-pulse-slow" />
              <h2 className="text-base font-bold text-text-primary">
                Active Telemedicine Call: <span className="text-primary">{activeCallPatient.name}</span>
              </h2>
            </div>
            <VideoConsultation
              patient={activeCallPatient}
              doctorName={doctor.name.replace(/^Dr\.\s*/, '')}
              jitsiRoom={activeJitsiRoom || `mindpulse-queue-${activeCallPatient.id}`}
              onEndCall={handleEndCall}
            />
          </motion.div>
        ) : (
          /* Normal Dashboard panels */
          <div className="space-y-6">
            {/* Dashboard Tab */}
            {activeSidebarItem === 'dashboard' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Stats row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Patients Waiting */}
                  <Card variant="glass" padding="md">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Patients Waiting</p>
                        <h3 className="text-2xl font-bold text-text-primary mt-2">{totalPatientsWaiting}</h3>
                        <p className="text-xs text-text-secondary mt-1">In consultation queue</p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                        <Users className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>

                  {/* Today's Consultations */}
                  <Card variant="glass" padding="md">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Today's Bookings</p>
                        <h3 className="text-2xl font-bold text-text-primary mt-2">{todayConsultations}</h3>
                        <p className="text-xs text-text-secondary mt-1">Scheduled checkups</p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600">
                        <Stethoscope className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>

                  {/* Completed Consultations */}
                  <Card variant="glass" padding="md">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Completed Calls</p>
                        <h3 className="text-2xl font-bold text-text-primary mt-2">{completedConsultations}</h3>
                        <p className="text-xs text-text-secondary mt-1">Vitals log saved</p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                        <CheckSquare className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>

                  {/* Pending Reports */}
                  <Card variant="glass" padding="md">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">Pending Reports</p>
                        <h3 className="text-2xl font-bold text-text-primary mt-2">{pendingReportsCount}</h3>
                        <p className="text-xs text-text-secondary mt-1">Requires clinical sign-off</p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-500">
                        <FileText className="w-5 h-5" />
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Queue & Side columns grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Incoming Call Queue (Left 8 columns) */}
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-base font-bold text-text-primary">Incoming Patient Consultation Queue</h3>
                      <Badge variant="primary">{totalPatientsWaiting} Active</Badge>
                    </div>

                    <div className="space-y-3">
                      {patientQueue.length > 0 ? (
                        patientQueue.map(pat => (
                          <PatientQueueCard
                            key={pat.id}
                            patient={pat}
                            onAccept={() => handleAcceptCall(pat)}
                            onDecline={() => handleDeclineCall(pat.id)}
                            onViewHistory={() => handleViewHistory(pat.name)}
                          />
                        ))
                      ) : (
                        <Card variant="default" className="py-12 text-center text-text-secondary text-sm">
                          No patients are currently in the queue.
                        </Card>
                      )}
                    </div>
                    {/* ── Live Upcoming Appointments from Supabase ── */}
                    <div className="space-y-2 mt-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-bold text-text-primary flex items-center gap-2">
                          <CalendarCheck className="w-4 h-4 text-primary" />
                          Booked Appointments
                        </h3>
                        <Badge variant={liveAppointments.filter(a => a.status === 'upcoming').length > 0 ? 'success' : 'info'}>
                          {liveAppointments.filter(a => a.status === 'upcoming').length} Upcoming
                        </Badge>
                      </div>

                      {liveAppointments.filter(a => a.status === 'upcoming' || a.status === 'active').length > 0 ? (
                        liveAppointments
                          .filter(a => a.status === 'upcoming' || a.status === 'active')
                          .slice(0, 5)
                          .map(apt => (
                            <Card key={apt.id} variant="glass" padding="md">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className={`inline-block w-2 h-2 rounded-full ${apt.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-primary/40'}`} />
                                    <h4 className="text-sm font-bold text-text-primary truncate">{apt.patientName}</h4>
                                  </div>
                                  <p className="text-xs text-text-secondary mt-0.5">{apt.type} · {apt.date} at {apt.time}</p>
                                  <p className="text-[10px] text-text-muted mt-0.5 font-mono">Room: {apt.jitsiRoom}</p>
                                </div>
                                <motion.button
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleStartAppointment(apt)}
                                  className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-secondary transition-colors shrink-0"
                                >
                                  <Video className="w-3.5 h-3.5" />
                                  {apt.status === 'active' ? 'Rejoin' : 'Start Call'}
                                </motion.button>
                              </div>
                            </Card>
                          ))
                      ) : (
                        <Card variant="default" className="py-8 text-center text-text-secondary text-sm">
                          No upcoming booked appointments yet.
                        </Card>
                      )}
                    </div>
                  </div>

                  {/* Recent consultation notes (Right 4 columns) */}
                  <div className="lg:col-span-4 space-y-4">
                    <h3 className="text-base font-bold text-text-primary">Recent Patient Consultation Notes</h3>
                    <Card variant="default" className="space-y-4">
                      {notes.map(note => (
                        <div key={note.id} className="border-b border-gray-50 last:border-0 pb-3 last:pb-0">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-sm font-semibold text-text-primary">{note.patientName}</h4>
                            <span className="text-[10px] text-text-muted">{note.date}</span>
                          </div>
                          <p className="text-xs text-text-secondary mt-1 font-mono line-clamp-2">{note.notes}</p>
                          <button
                            onClick={() => handleViewHistory(note.patientName)}
                            className="text-[11px] text-primary hover:underline font-semibold mt-2 inline-flex items-center gap-0.5"
                          >
                            View Clinical Profile →
                          </button>
                        </div>
                      ))}
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Patient Calls Queue Tab */}
            {activeSidebarItem === 'patient-calls' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mx-auto space-y-4"
              >
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">Telemedicine Calls Waiting</h3>
                    <p className="text-xs text-text-secondary mt-1">Accept patients to initiate high-definition video call session</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {patientQueue.map(pat => (
                    <PatientQueueCard
                      key={pat.id}
                      patient={pat}
                      onAccept={() => handleAcceptCall(pat)}
                      onDecline={() => handleDeclineCall(pat.id)}
                      onViewHistory={() => handleViewHistory(pat.name)}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {/* Patient History clinical timeline Tab */}
            {activeSidebarItem === 'patient-history' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mx-auto space-y-4"
              >
                <Card variant="default" padding="lg">
                  <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">Patient History Clinical Record</h3>
                      <p className="text-xs text-text-secondary mt-1">Timeline of clinical notes, diagnoses, and medical reports for: <span className="font-semibold text-primary">{historyPatientName}</span></p>
                    </div>
                  </div>

                  <PatientHistoryTimeline history={mockPatientHistory} />
                </Card>
              </motion.div>
            )}

            {/* Reports Management Table Tab */}
            {activeSidebarItem === 'reports' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <Card variant="default" padding="lg">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">All Patient Medical Reports</h3>
                      <p className="text-xs text-text-secondary mt-1">Search, sort, filter, and view patient clinical PDFs</p>
                    </div>
                  </div>

                  {/* Search and Filters bar */}
                  <div className="flex flex-col sm:flex-row gap-3 mb-4">
                    <div className="flex-1 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm">
                      <Search className="w-4 h-4 text-text-muted" />
                      <input
                        type="text"
                        placeholder="Search patient or file name..."
                        value={searchReport}
                        onChange={(e) => setSearchReport(e.target.value)}
                        className="bg-transparent text-text-primary placeholder:text-text-muted outline-none w-full"
                      />
                    </div>

                    <div className="flex gap-2">
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none"
                      >
                        <option value="all">All Statuses</option>
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="flagged">Flagged</option>
                      </select>
                    </div>
                  </div>

                  {/* Desktop Table View */}
                  <div className="overflow-x-auto border border-gray-100 rounded-xl">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-text-secondary uppercase tracking-wider">
                          <th className="p-4 cursor-pointer" onClick={() => toggleSort('patientName')}>
                            <div className="flex items-center gap-1.5">
                              Patient Name
                              <ArrowUpDown className="w-3.5 h-3.5 text-text-muted" />
                            </div>
                          </th>
                          <th className="p-4">Report File</th>
                          <th className="p-4 cursor-pointer" onClick={() => toggleSort('date')}>
                            <div className="flex items-center gap-1.5">
                              Date Uploaded
                              <ArrowUpDown className="w-3.5 h-3.5 text-text-muted" />
                            </div>
                          </th>
                          <th className="p-4">Size</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {filteredReports.map(rep => (
                          <tr key={rep.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="p-4 font-bold text-text-primary">{rep.patientName}</td>
                            <td className="p-4 font-mono text-xs">{rep.fileName}</td>
                            <td className="p-4 text-text-secondary">{rep.date}</td>
                            <td className="p-4 text-text-secondary">{rep.size}</td>
                            <td className="p-4">
                              <Badge
                                variant={
                                  rep.status === 'reviewed' ? 'success' :
                                  rep.status === 'pending' ? 'warning' : 'danger'
                                }
                                size="sm"
                              >
                                {rep.status}
                              </Badge>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                className="py-1 px-2.5"
                                onClick={() => alert(`Previewing clinical report: ${rep.fileName}`)}
                              >
                                Preview
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="py-1 px-2 text-primary"
                                onClick={() => alert(`Downloading clinical report: ${rep.fileName}`)}
                              >
                                Download
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Consultation Notes Tab */}
            {activeSidebarItem === 'consultation-notes' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                <ConsultationNotes />
              </motion.div>
            )}

            {/* Appointments Tab */}
            {activeSidebarItem === 'appointments' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl mx-auto"
              >
                <Card variant="default" padding="lg">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-lg font-bold text-text-primary">Today's Appointment Schedule</h3>
                      <p className="text-xs text-text-secondary mt-1">Timeline of bookings for your clinic today</p>
                    </div>
                  </div>

                  <Timeline items={doctorTimelineItems} />
                </Card>
              </motion.div>
            )}

            {/* Settings Tab */}
            {activeSidebarItem === 'settings' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto space-y-6"
              >
                <Card variant="default" padding="lg">
                  <h3 className="text-lg font-bold text-text-primary mb-4">Doctor Profile details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input label="Years of Experience" value={String(doctor.yearsOfExperience)} readOnly />
                    <Input label="Hospital Affiliation" value={doctor.hospitalName} readOnly />
                  </div>
                </Card>

                <Card variant="default" padding="lg">
                  <h3 className="text-lg font-bold text-text-primary mb-4">Dashboard Call Preferences</h3>
                  <div className="space-y-4">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={notifSound}
                        onChange={(e) => setNotifSound(e.target.checked)}
                        className="rounded border-gray-300 text-primary focus:ring-primary/30"
                      />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">Incoming Call Audio Alerts</p>
                        <p className="text-xs text-text-secondary">Play alert sound when a new patient enters the queue</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoAccept}
                        onChange={(e) => setAutoAccept(e.target.checked)}
                        className="rounded border-gray-300 text-primary focus:ring-primary/30"
                      />
                      <div>
                        <p className="text-sm font-semibold text-text-primary">Auto-accept next waiting call</p>
                        <p className="text-xs text-text-secondary">Automatically connect next waiting patient when you end current consultation</p>
                      </div>
                    </label>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
