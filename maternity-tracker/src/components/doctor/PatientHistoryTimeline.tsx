// ═══════════════════════════════════════════════════════
// PATIENT HISTORY TIMELINE — clinical visit history timeline
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, FileText, ChevronDown, ChevronUp, Stethoscope } from 'lucide-react';
import type { PatientVisit } from '../../types';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

interface PatientHistoryTimelineProps {
  history: PatientVisit[];
}

export default function PatientHistoryTimeline({ history }: PatientHistoryTimelineProps) {
  const [expandedVisitId, setExpandedVisitId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedVisitId(expandedVisitId === id ? null : id);
  };

  return (
    <div className="relative pl-6 space-y-6">
      {/* Central Timeline Line */}
      <div className="absolute left-[13px] top-2 bottom-2 w-0.5 bg-gray-100" />

      {history.map((visit, index) => {
        const isExpanded = expandedVisitId === visit.id;

        return (
          <motion.div
            key={visit.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[25px] top-1.5 z-10">
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center border-2 border-white ring-2 ring-gray-100 shadow-sm">
                <Stethoscope className="w-3.5 h-3.5 text-primary" />
              </div>
            </div>

            {/* Visit card wrapper */}
            <Card variant="default" padding="sm" className="hover:border-primary/20 transition-all duration-200">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-text-primary">
                        {new Date(visit.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                      <span className="text-xs text-text-muted">·</span>
                      <span className="text-xs text-text-secondary font-medium">by {visit.doctorName}</span>
                    </div>
                    <p className="text-sm text-text-secondary mt-1 line-clamp-1">{visit.diagnosis}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleExpand(visit.id)}
                  className="p-1.5 rounded-lg hover:bg-gray-50 text-text-muted hover:text-text-primary transition-all duration-200"
                >
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </button>
              </div>

              {/* Expanded details panel */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden border-t border-gray-50 mt-4 pt-4 space-y-4"
                  >
                    {/* Symptoms */}
                    <div>
                      <h5 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Symptoms Reported</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {visit.symptoms.map((symptom, i) => (
                          <Badge key={i} variant="neutral">{symptom}</Badge>
                        ))}
                      </div>
                    </div>

                    {/* Prescription Details */}
                    <div>
                      <h5 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-1.5">Prescribed Treatment</h5>
                      <p className="text-sm text-text-primary bg-gray-50 rounded-xl p-3 font-mono leading-relaxed whitespace-pre-line">
                        {visit.prescription}
                      </p>
                    </div>

                    {/* Uploaded Clinical Reports */}
                    {visit.reports.length > 0 && (
                      <div>
                        <h5 className="text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Clinical Reports</h5>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {visit.reports.map((report, i) => (
                            <div key={i} className="flex items-center gap-2 p-2.5 bg-white border border-gray-100 rounded-xl text-xs hover:border-primary/20 transition-all cursor-pointer">
                              <FileText className="w-4 h-4 text-danger flex-shrink-0" />
                              <span className="font-semibold text-text-primary truncate">{report}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
