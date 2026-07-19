// ═══════════════════════════════════════════════════════
// BADGE COMPONENT — Status badges with color variants
// ═══════════════════════════════════════════════════════

import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'primary';
  size?: 'sm' | 'md';
  dot?: boolean;
}

const variantClasses = {
  success: 'bg-success-light text-success-dark border-success/20',
  warning: 'bg-warning-light text-warning-dark border-warning/20',
  danger: 'bg-danger-light text-danger-dark border-danger/20',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
  neutral: 'bg-gray-100 text-gray-600 border-gray-200',
  primary: 'bg-accent text-primary border-primary/20',
};

const dotColors = {
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-blue-500',
  neutral: 'bg-gray-400',
  primary: 'bg-primary',
};

export default function Badge({ children, variant = 'neutral', size = 'sm', dot = false }: BadgeProps) {
  return (
    <span className={`
      inline-flex items-center gap-1.5 font-medium border rounded-full
      ${variantClasses[variant]}
      ${size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'}
    `}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
}
