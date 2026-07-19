// ═══════════════════════════════════════════════════════
// HEADER COMPONENT — Sticky top header with profile & notifications
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ChevronDown, LogOut, Settings, User, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';

interface HeaderProps {
  userName: string;
  userRole: 'Patient' | 'Doctor';
  subtitle?: string;
  badge?: { text: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'primary' };
}

export default function Header({ userName, userRole, subtitle, badge }: HeaderProps) {
  const { logout } = useAppContext();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };


  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/30">
      <div className="flex items-center justify-between px-8 h-16">
        {/* Left: Page Title & Welcome */}
        <div>
          <h2 className="font-display text-[20px] font-bold text-primary leading-tight">Dashboard</h2>
          <p className="text-xs text-text-muted">Welcome back, {userName.split(' ')[0]}</p>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">

          {/* Log Symptom Button (Patient) / Quick Action (Doctor) */}
          {userRole === 'Patient' && (
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="bg-primary text-white px-5 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity active:scale-95 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Log Symptom
            </motion.button>
          )}

          {/* Divider */}
          <div className="h-6 w-[1px] bg-outline-variant" />

          {/* Notifications */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-high text-on-surface-variant hover:bg-surface-variant transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-danger rounded-full border-2 border-surface" />
            </motion.button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-glass-lg border border-outline-variant/20 overflow-hidden"
                >
                  <div className="p-4 border-b border-outline-variant/20">
                    <h3 className="text-sm font-semibold text-text-primary">Notifications</h3>
                  </div>
                  <div className="p-3 space-y-2">
                    {[
                      { text: 'Appointment reminder: Tomorrow at 10:00 AM', time: '1h ago', unread: true },
                      { text: 'New report uploaded successfully', time: '3h ago', unread: true },
                      { text: 'Video consultation completed', time: '1d ago', unread: false },
                    ].map((notif, i) => (
                      <div key={i} className={`p-3 rounded-xl text-sm ${notif.unread ? 'bg-accent/50' : 'hover:bg-gray-50'} transition-colors cursor-pointer`}>
                        <p className="text-text-primary font-medium">{notif.text}</p>
                        <p className="text-xs text-text-muted mt-0.5">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 border-t border-outline-variant/20">
                    <button className="w-full text-center text-xs font-semibold text-primary hover:underline">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-surface-container transition-colors"
            >
              <Avatar name={userName} size="sm" />
              <span className="text-sm font-semibold text-text-primary hidden sm:block">{userName.split(' ')[0]}</span>
              <ChevronDown className="w-4 h-4 text-text-muted" />
            </motion.button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 top-12 w-56 bg-white rounded-2xl shadow-glass-lg border border-outline-variant/20 overflow-hidden"
                >
                  <div className="p-4 border-b border-outline-variant/20">
                    <p className="text-sm font-bold text-text-primary">{userName}</p>
                    <p className="text-xs text-text-muted">{userRole}</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-container transition-colors">
                      <User className="w-4 h-4" /> Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-text-secondary hover:bg-surface-container transition-colors">
                      <Settings className="w-4 h-4" /> Settings
                    </button>
                    <div className="my-1 border-t border-outline-variant/20" />
                    <button
                       onClick={handleLogout}
                       className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-danger hover:bg-danger-light transition-colors"
                     >
                       <LogOut className="w-4 h-4" /> Logout
                     </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
