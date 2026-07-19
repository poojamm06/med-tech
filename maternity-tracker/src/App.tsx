// ═══════════════════════════════════════════════════════
// MAIN APP COMPONENT — ROUTING SETUP
// ═══════════════════════════════════════════════════════

import { Routes, Route } from 'react-router-dom';
import LoginSelection from './pages/LoginSelection';
import PatientRegister from './pages/patient/PatientRegister';
import PatientDashboard from './pages/patient/PatientDashboard';
import DoctorRegister from './pages/doctor/DoctorRegister';
import DoctorDashboard from './pages/doctor/DoctorDashboard';
import ToastContainer from './components/ui/Toast';

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginSelection />} />
        
        {/* Patient routes */}
        <Route path="/patient/register" element={<PatientRegister />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />
        
        {/* Doctor routes */}
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
      </Routes>
      
      {/* Global notifications container */}
      <ToastContainer />
    </>
  );
}
