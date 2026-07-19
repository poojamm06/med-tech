// ═══════════════════════════════════════════════════════
// DASHBOARD LAYOUT — Sidebar + Header + Content wrapper
// ═══════════════════════════════════════════════════════

import type { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface DashboardLayoutProps {
  type: 'patient' | 'doctor';
  userName: string;
  subtitle?: string;
  badge?: { text: string; variant: 'success' | 'warning' | 'danger' | 'info' | 'primary' };
  children: ReactNode;
}

export default function DashboardLayout({
  type,
  userName,
  subtitle,
  badge,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar type={type} />
      <div className="ml-64">
        <Header
          userName={userName}
          userRole={type === 'patient' ? 'Patient' : 'Doctor'}
          subtitle={subtitle}
          badge={badge}
        />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
