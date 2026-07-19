// ═══════════════════════════════════════════════════════
// APP CONTEXT — Global State Management
// ═══════════════════════════════════════════════════════

import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { PatientData, DoctorData, ToastData } from '../types';

interface AppContextType {
  // Patient data
  patientData: PatientData | null;
  setPatientData: (data: PatientData | null) => void;
  
  // Doctor data
  doctorData: DoctorData | null;
  setDoctorData: (data: DoctorData | null) => void;
  
  // Toast notifications
  toasts: ToastData[];
  addToast: (toast: Omit<ToastData, 'id'>) => void;
  removeToast: (id: string) => void;
  
  // Active sidebar item
  activeSidebarItem: string;
  setActiveSidebarItem: (item: string) => void;

  // Logout function
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Load initial data from localStorage for persistent session
  const [patientData, setPatientDataState] = useState<PatientData | null>(() => {
    const saved = localStorage.getItem('mindpulse_patient');
    return saved ? JSON.parse(saved) : null;
  });

  const [doctorData, setDoctorDataState] = useState<DoctorData | null>(() => {
    const saved = localStorage.getItem('mindpulse_doctor');
    return saved ? JSON.parse(saved) : null;
  });

  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [activeSidebarItem, setActiveSidebarItem] = useState('dashboard');

  const setPatientData = (data: PatientData | null) => {
    setPatientDataState(data);
    if (data) {
      localStorage.setItem('mindpulse_patient', JSON.stringify(data));
      localStorage.removeItem('mindpulse_doctor'); // Clear doctor session if patient logs in
    } else {
      localStorage.removeItem('mindpulse_patient');
    }
  };

  const setDoctorData = (data: DoctorData | null) => {
    setDoctorDataState(data);
    if (data) {
      localStorage.setItem('mindpulse_doctor', JSON.stringify(data));
      localStorage.removeItem('mindpulse_patient'); // Clear patient session if doctor logs in
    } else {
      localStorage.removeItem('mindpulse_doctor');
    }
  };

  const logout = () => {
    setPatientData(null);
    setDoctorData(null);
    setActiveSidebarItem('dashboard');
    addToast({ type: 'info', message: 'Logged out successfully.' });
  };

  const addToast = (toast: Omit<ToastData, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: ToastData = { ...toast, id };
    setToasts(prev => [...prev, newToast]);
    
    // Auto-remove after duration
    setTimeout(() => {
      removeToast(id);
    }, toast.duration || 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <AppContext.Provider value={{
      patientData,
      setPatientData,
      doctorData,
      setDoctorData,
      toasts,
      addToast,
      removeToast,
      activeSidebarItem,
      setActiveSidebarItem,
      logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

