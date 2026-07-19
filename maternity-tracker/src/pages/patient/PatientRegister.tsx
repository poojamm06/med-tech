// ═══════════════════════════════════════════════════════
// PATIENT REGISTRATION & LOGIN PAGE — PAGE 2
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Phone, Calendar, Heart, FileText, ArrowRight, UserPlus, LogIn } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { bloodGroups } from '../../data/mockData';
import type { FileData } from '../../types';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import UploadBox from '../../components/ui/UploadBox';
import { savePatientToDb, getPatientByPhone } from '../../supabaseClient';

export default function PatientRegister() {
  const { setPatientData, addToast } = useAppContext();
  const navigate = useNavigate();

  // Tab mode state: register vs login
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [loading, setLoading] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [phone, setPhone] = useState('');
  const [week, setWeek] = useState<number | ''>('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [medicalConditions, setMedicalConditions] = useState('');
  const [previousPregnancy, setPreviousPregnancy] = useState<boolean | null>(null);
  const [reportFile, setReportFile] = useState<FileData | null>(null);

  // Login inputs
  const [loginPhone, setLoginPhone] = useState('');

  // Error validations
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Patient Name is required.';
    if (!age || age <= 0 || age > 100) tempErrors.age = 'Provide a valid age.';
    if (!phone.trim() || !/^\+?[0-9\s-]{8,15}$/.test(phone)) tempErrors.phone = 'Provide a valid phone number.';
    if (!week || week < 1 || week > 42) tempErrors.week = 'Week must be between 1 and 42.';
    if (!emergencyContact.trim()) tempErrors.emergencyContact = 'Emergency Contact is required.';
    if (previousPregnancy === null) tempErrors.previousPregnancy = 'Select whether you had a previous pregnancy.';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      addToast({ type: 'error', message: 'Please correct the errors in the form.' });
      return;
    }

    setLoading(true);
    const patientPayload = {
      name,
      age: Number(age),
      phone,
      pregnancyWeek: Number(week),
      bloodGroup,
      emergencyContact,
      medicalConditions,
      previousPregnancy: !!previousPregnancy,
      uploadedReport: reportFile,
    };

    try {
      // 1. Try to save to Supabase Database
      await savePatientToDb(patientPayload);
      addToast({ type: 'success', message: 'Profile saved to Supabase database!' });
    } catch (dbErr: any) {
      console.warn('Supabase save failed, fallback to local session:', dbErr);
      addToast({
        type: 'warning',
        message: 'Could not sync to database (ensure tables are created in Supabase SQL editor). Profile saved locally.',
        duration: 6000
      });
    } finally {
      // 2. Set context & navigate regardless of DB status (for seamless offline/demo usage)
      setPatientData(patientPayload);
      setLoading(false);
      navigate('/patient/dashboard');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone.trim()) {
      addToast({ type: 'error', message: 'Please enter your registered phone number.' });
      return;
    }

    setLoading(true);
    try {
      const patient = await getPatientByPhone(loginPhone);
      if (patient) {
        setPatientData(patient);
        addToast({ type: 'success', message: `Welcome back, ${patient.name}!` });
        navigate('/patient/dashboard');
      } else {
        addToast({ type: 'error', message: 'Phone number not found in patient database.' });
      }
    } catch (err: any) {
      console.error(err);
      addToast({
        type: 'error',
        message: 'Database connection failed. Please ensure the Patients table exists in Supabase.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col justify-between items-center px-4 py-8">
      <div />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl my-4"
      >
        <Card variant="glass" padding="lg" className="shadow-glass-lg relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary">
                {mode === 'register' ? <UserPlus className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary">
                  {mode === 'register' ? 'Patient Registration' : 'Patient Login'}
                </h1>
                <p className="text-xs text-text-secondary mt-0.5">
                  {mode === 'register' 
                    ? 'Provide your details to customize your tracker dashboard' 
                    : 'Enter your registered phone number to load your session'}
                </p>
              </div>
            </div>

            {/* Toggle Mode */}
            <div className="flex bg-surface-container rounded-lg p-1">
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mode === 'register' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary hover:text-primary'
                }`}
              >
                Register
              </button>
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mode === 'login' ? 'bg-white text-primary shadow-sm' : 'text-text-secondary hover:text-primary'
                }`}
              >
                Sign In
              </button>
            </div>
          </div>

          {/* Form */}
          {mode === 'register' ? (
            <form onSubmit={handleRegister} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <Input
                  label="Patient Name"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  icon={<User className="w-4 h-4" />}
                  error={errors.name}
                  required
                />

                {/* Age */}
                <Input
                  label="Age"
                  type="number"
                  placeholder="Age in years"
                  value={age}
                  onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                  icon={<Calendar className="w-4 h-4" />}
                  error={errors.age}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="e.g. +91 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  icon={<Phone className="w-4 h-4" />}
                  error={errors.phone}
                  required
                />

                {/* Pregnancy Week */}
                <Input
                  label="Pregnancy Week"
                  type="number"
                  placeholder="e.g. 24"
                  value={week}
                  onChange={(e) => setWeek(e.target.value ? Number(e.target.value) : '')}
                  icon={<Heart className="w-4 h-4 animate-pulse-slow text-danger" fill="#ff4d4f" />}
                  error={errors.week}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Blood Group */}
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1.5">Blood Group *</label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-text-primary text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none"
                  >
                    {bloodGroups.map((bg) => (
                      <option key={bg} value={bg}>
                        {bg}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Emergency Contact */}
                <Input
                  label="Emergency Contact (Name / Phone)"
                  placeholder="Emergency Contact details"
                  value={emergencyContact}
                  onChange={(e) => setEmergencyContact(e.target.value)}
                  error={errors.emergencyContact}
                  required
                />
              </div>

              {/* Medical conditions */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">Medical Conditions (optional)</label>
                <textarea
                  value={medicalConditions}
                  onChange={(e) => setMedicalConditions(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none resize-none"
                  rows={2}
                  placeholder="e.g. Gestational diabetes, hypertension, none"
                />
              </div>

              {/* Previous Pregnancy Check */}
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">Previous Pregnancy? *</label>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setPreviousPregnancy(true)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all
                      ${previousPregnancy === true
                        ? 'border-primary bg-accent/40 text-primary shadow-sm'
                        : 'border-gray-200 text-text-secondary hover:bg-gray-50'
                      }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviousPregnancy(false)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold transition-all
                      ${previousPregnancy === false
                        ? 'border-primary bg-accent/40 text-primary shadow-sm'
                        : 'border-gray-200 text-text-secondary hover:bg-gray-50'
                      }`}
                  >
                    No
                  </button>
                </div>
                {errors.previousPregnancy && (
                  <p className="mt-1 text-xs text-danger font-medium">{errors.previousPregnancy}</p>
                )}
              </div>

              {/* PDF medical report upload */}
              <div>
                <UploadBox
                  label="Upload Previous Medical Report (PDF only)"
                  accept=".pdf"
                  file={reportFile}
                  onFileSelect={(file) => setReportFile(file)}
                  onFileRemove={() => setReportFile(null)}
                />
              </div>

              {/* Submit Register */}
              <div className="pt-2">
                <Button type="submit" fullWidth size="lg" disabled={loading} icon={<ArrowRight className="w-5 h-5" />}>
                  {loading ? 'Registering...' : 'Register Profile'}
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-6 py-4">
              <Input
                label="Registered Phone Number"
                type="tel"
                placeholder="Enter phone e.g. +91 9876543210"
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                icon={<Phone className="w-4 h-4" />}
                required
              />

              <div className="pt-2">
                <Button type="submit" fullWidth size="lg" disabled={loading} icon={<LogIn className="w-5 h-5" />}>
                  {loading ? 'Verifying...' : 'Sign In'}
                </Button>
              </div>
            </form>
          )}
        </Card>
      </motion.div>

      <div />
    </div>
  );
}
