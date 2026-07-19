// ═══════════════════════════════════════════════════════
// DOCTOR VERIFICATION & LOGIN PAGE — PAGE 2
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, Building, FileText, CheckCircle2, ShieldCheck, Mail, Phone, MapPin, LogIn, UserPlus } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { specializations } from '../../data/mockData';
import type { FileData } from '../../types';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import UploadBox from '../../components/ui/UploadBox';
import { saveDoctorToDb, getDoctorByPhone } from '../../supabaseClient';

export default function DoctorRegister() {
  const { setDoctorData, addToast } = useAppContext();
  const navigate = useNavigate();

  // Tab mode state: register vs login
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [loading, setLoading] = useState(false);

  // Registration states
  const [name, setName] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [regNum, setRegNum] = useState('');
  const [councilNum, setCouncilNum] = useState('');
  const [specialization, setSpecialization] = useState(specializations[0]);
  const [experience, setExperience] = useState<number | ''>('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // Uploads
  const [license, setLicense] = useState<FileData | null>(null);
  const [idCard, setIdCard] = useState<FileData | null>(null);
  const [photo, setPhoto] = useState<FileData | null>(null);

  // Certify check
  const [certified, setCertified] = useState(false);

  // Success state
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Login inputs
  const [loginPhone, setLoginPhone] = useState('');

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = 'Doctor Name is required.';
    if (!hospitalName.trim()) tempErrors.hospitalName = 'Hospital Name is required.';
    if (!regNum.trim()) tempErrors.regNum = 'Registration Number is required.';
    if (!councilNum.trim()) tempErrors.councilNum = 'Council Number is required.';
    if (!experience || experience <= 0) tempErrors.experience = 'Provide valid experience years.';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) tempErrors.email = 'Provide a valid hospital email.';
    if (!phone.trim()) tempErrors.phone = 'Phone number is required.';
    if (!address.trim()) tempErrors.address = 'Hospital address is required.';
    if (!certified) tempErrors.certified = 'You must certify the details to proceed.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      addToast({ type: 'error', message: 'Please fix form validation errors.' });
      return;
    }

    setLoading(true);
    const doctorPayload = {
      name,
      hospitalName,
      registrationNumber: regNum,
      medicalCouncilNumber: councilNum,
      specialization,
      yearsOfExperience: Number(experience),
      hospitalEmail: email,
      phone,
      hospitalAddress: address,
      medicalLicense: license,
      identityCard: idCard,
      profilePhoto: photo,
      certified,
    };

    try {
      // 1. Save to Supabase
      await saveDoctorToDb(doctorPayload);
      addToast({ type: 'success', message: 'Doctor profile saved to Supabase!' });
    } catch (dbErr: any) {
      console.warn('Supabase save failed for doctor, fallback to local state:', dbErr);
      addToast({
        type: 'warning',
        message: 'Could not sync doctor to database (ensure tables exist in Supabase). Setting up local session.',
        duration: 6000
      });
    } finally {
      // 2. Set context & show success card screen
      setDoctorData(doctorPayload);
      setLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/doctor/dashboard');
      }, 2500);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginPhone.trim()) {
      addToast({ type: 'error', message: 'Please enter your registered phone number.' });
      return;
    }

    setLoading(true);
    try {
      const doctor = await getDoctorByPhone(loginPhone);
      if (doctor) {
        setDoctorData(doctor);
        addToast({ type: 'success', message: `Welcome back, Dr. ${doctor.name.split(' ').pop()}!` });
        navigate('/doctor/dashboard');
      } else {
        addToast({ type: 'error', message: 'Phone number not found in Doctor database.' });
      }
    } catch (err: any) {
      console.error(err);
      addToast({
        type: 'error',
        message: 'Database query failed. Please ensure the Doctors table exists in Supabase.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col justify-between items-center px-4 py-8">
      <div />

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="register-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-2xl my-4"
          >
            <Card variant="glass" padding="lg" className="shadow-glass-lg relative overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary">
                    {mode === 'register' ? <ShieldCheck className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-text-primary">
                      {mode === 'register' ? 'Doctor Verification' : 'Doctor Sign In'}
                    </h1>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {mode === 'register' 
                        ? 'Verify your medical credentials for hospital dashboard access' 
                        : 'Enter your registered phone number to sign back in'}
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

              {mode === 'register' ? (
                <form onSubmit={handleRegisterSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Doctor Name */}
                    <Input
                      label="Doctor Name"
                      placeholder="Dr. Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      icon={<Stethoscope className="w-4 h-4" />}
                      error={errors.name}
                      required
                    />

                    {/* Hospital Name */}
                    <Input
                      label="Hospital Name"
                      placeholder="Name of Hospital / Clinic"
                      value={hospitalName}
                      onChange={(e) => setHospitalName(e.target.value)}
                      icon={<Building className="w-4 h-4" />}
                      error={errors.hospitalName}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Reg number */}
                    <Input
                      label="Registration Number"
                      placeholder="e.g. REG-12345"
                      value={regNum}
                      onChange={(e) => setRegNum(e.target.value)}
                      error={errors.regNum}
                      required
                    />

                    {/* council number */}
                    <Input
                      label="Medical Council Number"
                      placeholder="e.g. MCI-9876"
                      value={councilNum}
                      onChange={(e) => setCouncilNum(e.target.value)}
                      error={errors.councilNum}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Specialization */}
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1.5">Specialization *</label>
                      <select
                        value={specialization}
                        onChange={(e) => setSpecialization(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-text-primary text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none"
                      >
                        {specializations.map((spec) => (
                          <option key={spec} value={spec}>
                            {spec}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Experience */}
                    <Input
                      label="Years of Experience"
                      type="number"
                      placeholder="e.g. 8"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value ? Number(e.target.value) : '')}
                      error={errors.experience}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* email */}
                    <Input
                      label="Hospital Email"
                      type="email"
                      placeholder="doctor@hospital.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      icon={<Mail className="w-4 h-4" />}
                      error={errors.email}
                      required
                    />

                    {/* Phone */}
                    <Input
                      label="Phone Number"
                      placeholder="Phone"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      icon={<Phone className="w-4 h-4" />}
                      error={errors.phone}
                      required
                    />
                  </div>

                  {/* address */}
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">Hospital Address *</label>
                    <div className="relative">
                      <div className="absolute left-3 top-3 text-text-muted">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <textarea
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        rows={2}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-[3px] focus:ring-primary/15 focus:border-primary focus:outline-none resize-none"
                        placeholder="Address details..."
                      />
                    </div>
                    {errors.address && (
                      <p className="mt-1 text-xs text-danger font-medium">{errors.address}</p>
                    )}
                  </div>

                  {/* Upload Section */}
                  <div className="space-y-4 border-t border-gray-50 pt-4">
                    <h3 className="text-sm font-semibold text-text-primary">Required Verification Documents</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <UploadBox
                        label="Medical License"
                        accept=".pdf"
                        file={license}
                        onFileSelect={setLicense}
                        onFileRemove={() => setLicense(null)}
                        helperText="PDF format"
                      />
                      <UploadBox
                        label="Identity Card"
                        accept=".pdf"
                        file={idCard}
                        onFileSelect={setIdCard}
                        onFileRemove={() => setIdCard(null)}
                        helperText="PDF format"
                      />
                      <UploadBox
                        label="Profile Photo"
                        accept="image/*"
                        file={photo}
                        onFileSelect={setPhoto}
                        onFileRemove={() => setPhoto(null)}
                        helperText="JPEG/PNG format"
                      />
                    </div>
                  </div>

                  {/* Certify Check */}
                  <div className="border-t border-gray-50 pt-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={certified}
                        onChange={(e) => setCertified(e.target.checked)}
                        className="mt-1 rounded border-gray-300 text-primary focus:ring-primary/30"
                      />
                      <span className="text-sm text-text-secondary leading-snug">
                        I certify the above information is correct and matches my registered medical credentials.
                      </span>
                    </label>
                    {errors.certified && (
                      <p className="mt-1 text-xs text-danger font-medium">{errors.certified}</p>
                    )}
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <Button type="submit" fullWidth size="lg" disabled={loading}>
                      {loading ? 'Submitting...' : 'Submit Verification'}
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleLoginSubmit} className="space-y-6 py-4">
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
                    <Button type="submit" fullWidth size="lg" disabled={loading}>
                      {loading ? 'Verifying...' : 'Sign In'}
                    </Button>
                  </div>
                </form>
              )}
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-md text-center"
          >
            <Card variant="glass" padding="lg" className="shadow-glass-lg py-12 flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.6, type: 'spring' }}
                className="w-20 h-20 rounded-full bg-success-light flex items-center justify-center text-success mb-6"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>
              <h2 className="text-2xl font-bold text-text-primary">Verification Successful</h2>
              <span style={{ color: '#d97706', backgroundColor: '#fef3c7', padding: '4px 12px', borderRadius: '9999px', fontSize: '11px', fontWeight: '600', marginTop: '8px', display: 'inline-block' }}>
                Physical Verification Pending
              </span>
              <p className="text-xs text-text-secondary mt-3 max-w-xs leading-relaxed">
                Your credentials have been pre-verified. Access is granted subject to physical document verification at the facility. Redirecting you to the Doctor Dashboard...
              </p>
              <div className="mt-8">
                <div className="w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto" />
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <div />
    </div>
  );
}
