// ═══════════════════════════════════════════════════════
// LOGIN SELECTION PAGE — PAGE 1
// ═══════════════════════════════════════════════════════

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { User, Stethoscope, Heart, HelpCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import Card from '../components/ui/Card';

export default function LoginSelection() {
  const navigate = useNavigate();
  const { patientData, doctorData } = useAppContext();

  useEffect(() => {
    if (patientData) {
      navigate('/patient/dashboard');
    } else if (doctorData) {
      navigate('/doctor/dashboard');
    }
  }, [patientData, doctorData, navigate]);

  const handleSelectRole = (role: 'patient' | 'doctor') => {
    // TODO: Connect Authentication API
    if (role === 'patient') {
      navigate('/patient/register');
    } else {
      navigate('/doctor/register');
    }
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col justify-between items-center px-4 py-8 relative">
      {/* Spacer */}
      <div />

      {/* Center login card wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl"
      >
        <Card variant="glass" padding="lg" className="shadow-glass-lg relative overflow-hidden">
          {/* Subtle branding accent in background */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent rounded-full blur-2xl opacity-60" />

          {/* Logo & Branding */}
          <div className="flex flex-col items-center text-center mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                vital_signs
              </span>
              <span className="font-display text-[28px] font-bold tracking-tight text-primary">
                MindPulse
              </span>
            </div>
            <p className="text-sm text-text-secondary font-medium">Maternity Tracker Portal</p>
          </div>

          <div className="space-y-4 mb-6">
            <h2 className="text-lg font-bold text-text-primary text-center">Select Login Option</h2>
            <p className="text-xs text-text-secondary text-center max-w-xs mx-auto">
              Choose your portal role to continue.
            </p>
          </div>

          {/* Two Large Selection Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Patient Option */}
            <motion.button
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectRole('patient')}
              className="flex flex-col items-center p-6 bg-white border border-gray-100 rounded-2xl hover:border-primary/30 hover:shadow-card-hover transition-all text-center focus:outline-none"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-4 text-primary">
                <User className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-text-primary text-base">Patient Login</h3>
              <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                Track your pregnancy week, access reports, and consult doctors.
              </p>
            </motion.button>

            {/* Doctor Option */}
            <motion.button
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectRole('doctor')}
              className="flex flex-col items-center p-6 bg-white border border-gray-100 rounded-2xl hover:border-primary/30 hover:shadow-card-hover transition-all text-center focus:outline-none"
            >
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center mb-4 text-primary">
                <Stethoscope className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-text-primary text-base">Doctor Login</h3>
              <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
                Manage your consultations, view queue, and patient clinical history.
              </p>
            </motion.button>
          </div>

          {/* Support Section */}
          <div className="mt-8 pt-6 border-t border-gray-50 flex justify-center">
            <a
              href="#support"
              className="inline-flex items-center gap-1.5 text-xs text-text-secondary hover:text-primary transition-colors font-medium"
            >
              <HelpCircle className="w-4 h-4" />
              Need Help? Contact Support
            </a>
          </div>
        </Card>
      </motion.div>

      {/* Footer */}
      <footer className="text-center">
        <p className="text-[10px] text-text-muted font-medium uppercase tracking-wider">
          © 2026 MindPulse Healthcare. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
