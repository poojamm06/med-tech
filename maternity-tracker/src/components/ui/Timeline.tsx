// ═══════════════════════════════════════════════════════
// TIMELINE COMPONENT — Vertical timeline for appointments/visits
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  status?: 'completed' | 'upcoming' | 'current';
}

interface TimelineProps {
  items: TimelineItem[];
}

const statusColors = {
  completed: 'bg-success border-success',
  upcoming: 'bg-gray-200 border-gray-300',
  current: 'bg-primary border-primary',
};

export default function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[19px] top-0 bottom-0 w-[2px] bg-gray-100" />

      <div className="space-y-6">
        {items.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-4"
          >
            {/* Dot */}
            <div className="relative z-10 flex-shrink-0">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center border-2
                ${statusColors[item.status || 'upcoming']}
                ${item.status === 'current' ? 'ring-4 ring-primary/20' : ''}
              `}>
                {item.icon ? (
                  <span className="text-white">{item.icon}</span>
                ) : (
                  <div className={`w-2.5 h-2.5 rounded-full ${
                    item.status === 'completed' ? 'bg-white' :
                    item.status === 'current' ? 'bg-white' : 'bg-gray-400'
                  }`} />
                )}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 pb-2">
              <p className="text-xs text-text-muted font-medium mb-0.5">
                {new Date(item.date).toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
              <h4 className="text-sm font-semibold text-text-primary">{item.title}</h4>
              {item.description && (
                <p className="text-sm text-text-secondary mt-0.5">{item.description}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
