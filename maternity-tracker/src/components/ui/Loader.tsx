// ═══════════════════════════════════════════════════════
// LOADER COMPONENT — Multiple loading animation variants
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';

interface LoaderProps {
  variant?: 'spinner' | 'pulse' | 'dots';
  size?: 'sm' | 'md' | 'lg';
  text?: string;
}

const sizeMap = {
  sm: 'w-5 h-5',
  md: 'w-8 h-8',
  lg: 'w-12 h-12',
};

export default function Loader({ variant = 'spinner', size = 'md', text }: LoaderProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      {variant === 'spinner' && (
        <div className={`${sizeMap[size]} border-[3px] border-gray-200 border-t-primary rounded-full animate-spin`} />
      )}

      {variant === 'pulse' && (
        <div className="flex items-center gap-2">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className={`${size === 'sm' ? 'w-2 h-2' : size === 'md' ? 'w-3 h-3' : 'w-4 h-4'} rounded-full bg-primary`}
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      )}

      {variant === 'dots' && (
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className={`${size === 'sm' ? 'w-1.5 h-1.5' : size === 'md' ? 'w-2 h-2' : 'w-3 h-3'} rounded-full bg-primary`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
      )}

      {text && (
        <p className="text-sm text-text-secondary font-medium">{text}</p>
      )}
    </div>
  );
}
