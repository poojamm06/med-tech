// ═══════════════════════════════════════════════════════
// SIDEBAR COMPONENT — Sticky sidebar with navigation
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Video, ScanFace, FileText, Calendar,
  Settings, LogOut, Users, History, ClipboardList, Stethoscope,
  Heart,
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

interface SidebarProps {
  type: 'patient' | 'doctor';
}

const iconMap: Record<string, React.ReactNode> = {
  dashboard: <LayoutDashboard className="w-5 h-5" />,
  video: <Video className="w-5 h-5" />,
  'face-scanner': <ScanFace className="w-5 h-5" />,
  reports: <FileText className="w-5 h-5" />,
  appointments: <Calendar className="w-5 h-5" />,
  settings: <Settings className="w-5 h-5" />,
  logout: <LogOut className="w-5 h-5" />,
  'patient-calls': <Users className="w-5 h-5" />,
  'patient-history': <History className="w-5 h-5" />,
  'consultation-notes': <ClipboardList className="w-5 h-5" />,
  consultations: <Stethoscope className="w-5 h-5" />,
};

const patientItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'video', label: 'Video Consultation' },
  { id: 'reports', label: 'Previous Reports' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'settings', label: 'Settings' },
];

const doctorItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'patient-calls', label: 'Patient Calls' },
  { id: 'patient-history', label: 'Patient History' },
  { id: 'reports', label: 'Reports' },
  { id: 'consultation-notes', label: 'Consultation Notes' },
  { id: 'appointments', label: 'Appointments' },
  { id: 'settings', label: 'Settings' },
];

export default function Sidebar({ type }: SidebarProps) {
  const { activeSidebarItem, setActiveSidebarItem, patientData, doctorData } = useAppContext();
  const navigate = useNavigate();
  const items = type === 'patient' ? patientItems : doctorItems;

  const handleLogout = () => {
    // TODO: Connect Authentication API — Clear session and redirect
    navigate('/');
  };

  const userName = type === 'patient'
    ? (patientData?.name || 'Sarah Mitchell')
    : (doctorData?.name || 'Dr. Elena Ross');

  const userSubtitle = type === 'patient'
    ? `Week ${patientData?.pregnancyWeek || 7} • Profile`
    : `${doctorData?.specialization || 'Obstetrician'} • Profile`;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface-container-lowest border-r border-outline-variant/30 z-40 flex flex-col">
      {/* Logo */}
      <div className="px-8 py-8 border-b border-outline-variant/10">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[26px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            vital_signs
          </span>
          <span className="font-display text-[20px] font-bold tracking-tight text-primary">
            MindPulse
          </span>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-3 py-6 overflow-y-auto space-y-1">
        {items.map(item => (
          <motion.button
            key={item.id}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveSidebarItem(item.id)}
            className={`
              w-full flex items-center gap-4 px-4 py-3 rounded-xl
              text-sm font-medium transition-all duration-200 relative
              ${activeSidebarItem === item.id
                ? 'bg-accent text-primary font-semibold sidebar-active'
                : 'text-text-secondary hover:bg-gray-50 hover:text-text-primary'
              }
            `}
          >
            <span className={activeSidebarItem === item.id ? 'text-primary' : 'text-text-muted'}>
              {iconMap[item.id]}
            </span>
            {item.label}
          </motion.button>
        ))}
      </nav>

      {/* User Profile Card Footer */}
      <div className="p-4 border-t border-outline-variant/10 mt-auto space-y-2 bg-surface-container-low/50">
        <div className="bg-surface-container-lowest p-3 rounded-2xl flex items-center gap-3 border border-outline-variant/20 shadow-sm">
          <div className="w-9 h-9 rounded-full overflow-hidden bg-primary-fixed flex-shrink-0 flex items-center justify-center text-primary font-bold text-xs uppercase">
            {userName.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-text-primary truncate">{userName}</p>
            <p className="text-[10px] text-text-muted truncate">{userSubtitle}</p>
          </div>
          <button 
            onClick={() => setActiveSidebarItem('settings')}
            className="material-symbols-outlined text-[18px] text-text-muted hover:text-primary"
            title="Profile Settings"
          >
            settings
          </button>
        </div>
        
        {/* Logout Button */}
        <motion.button
          whileHover={{ x: 2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-danger hover:bg-danger-light transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </motion.button>
      </div>
    </aside>
  );
}
