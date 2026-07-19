// ═══════════════════════════════════════════════════════
// PATIENT QUEUE CARD — Displays a patient waiting in the queue
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import { User, Clock, Phone, Video } from 'lucide-react';
import type { PatientInQueue } from '../../types';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

interface PatientQueueCardProps {
  patient: PatientInQueue;
  onAccept: () => void;
  onDecline: () => void;
  onViewHistory: () => void;
}

const priorityVariants = {
  normal: { text: 'Normal', variant: 'neutral' as const },
  high: { text: 'High Priority', variant: 'warning' as const },
  urgent: { text: 'Urgent', variant: 'danger' as const },
};

export default function PatientQueueCard({
  patient,
  onAccept,
  onDecline,
  onViewHistory,
}: PatientQueueCardProps) {
  const { text: priorityText, variant: priorityBadgeVariant } = priorityVariants[patient.priority];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="bg-white border border-gray-100 rounded-2xl p-5 shadow-card hover:shadow-card-hover transition-all duration-200"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        {/* Patient Core Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-primary-600 flex-shrink-0">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h4 className="font-bold text-text-primary text-base">{patient.name}</h4>
            <p className="text-xs text-text-secondary mt-0.5">
              Age: <span className="font-semibold text-text-primary">{patient.age}</span> · Pregnancy: <span className="font-semibold text-text-primary">Week {patient.pregnancyWeek}</span> · Blood: <span className="font-semibold text-text-primary">{patient.bloodGroup}</span>
            </p>
          </div>
        </div>

        {/* Priority Badge */}
        <div className="self-start sm:self-center">
          <Badge variant={priorityBadgeVariant} dot>
            {priorityText}
          </Badge>
        </div>
      </div>

      {/* Stats/Metas Row */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-text-secondary mb-5 border-t border-gray-50 pt-3">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-text-muted" />
          <span>Waiting: <span className="font-semibold text-text-primary">12 mins</span></span>
        </div>
        <div className="flex items-center gap-1.5">
          <Phone className="w-3.5 h-3.5 text-text-muted" />
          <span>{patient.phone}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={onAccept}
          icon={<Video className="w-4 h-4" />}
          className="flex-1 min-w-[100px]"
        >
          Accept Call
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onViewHistory}
          className="flex-1 min-w-[100px]"
        >
          View History
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDecline}
          className="text-danger hover:bg-danger-light/50"
        >
          Decline
        </Button>
      </div>
    </motion.div>
  );
}
