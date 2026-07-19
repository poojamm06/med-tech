// ═══════════════════════════════════════════════════════
// CARD COMPONENT — Glassmorphism card with hover effects
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import type { ReactNode, HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'default' | 'glass' | 'gradient' | 'outline';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantClasses = {
  default: 'bg-white border border-gray-100 shadow-card',
  glass: 'glass shadow-glass',
  gradient: 'gradient-primary-soft border border-primary/10',
  outline: 'bg-white border-2 border-gray-200',
};

const paddingClasses = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
};

export default function Card({
  children,
  variant = 'default',
  hover = false,
  padding = 'md',
  className = '',
  ...props
}: CardProps) {
  const Component = hover ? (motion.div as any) : 'div';
  const hoverProps = hover ? {
    whileHover: { y: -2, boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)' },
    transition: { duration: 0.2 },
  } : {};

  return (
    <Component
      className={`
        rounded-2xl
        ${variantClasses[variant]}
        ${paddingClasses[padding]}
        ${hover ? 'cursor-pointer transition-all duration-200' : ''}
        ${className}
      `}
      {...hoverProps}
      {...props}
    >
      {children}
    </Component>
  );
}
