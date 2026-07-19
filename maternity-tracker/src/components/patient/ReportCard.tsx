// ═══════════════════════════════════════════════════════
// REPORT CARD — PDF report display card
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import { FileText, Eye, Download, Trash2 } from 'lucide-react';

interface ReportCardProps {
  fileName: string;
  date?: string;
  size?: string;
  onView: () => void;
  onDownload: () => void;
  onRemove: () => void;
}

export default function ReportCard({
  fileName,
  date,
  size,
  onView,
  onDownload,
  onRemove,
}: ReportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl hover:shadow-card-hover transition-all duration-200"
    >
      {/* PDF Icon */}
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-danger-light flex items-center justify-center">
        <FileText className="w-6 h-6 text-danger" />
      </div>

      {/* File Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text-primary truncate">{fileName}</p>
        <div className="flex items-center gap-2 mt-0.5">
          {date && <span className="text-xs text-text-muted">{date}</span>}
          {date && size && <span className="text-xs text-text-muted">·</span>}
          {size && <span className="text-xs text-text-muted">{size}</span>}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <button
          onClick={onView}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors group"
          aria-label="View report"
        >
          {/* TODO: Connect to PDF viewer */}
          <Eye className="w-4 h-4 text-text-muted group-hover:text-primary" />
        </button>
        <button
          onClick={onDownload}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors group"
          aria-label="Download report"
        >
          {/* TODO: Connect Download API */}
          <Download className="w-4 h-4 text-text-muted group-hover:text-primary" />
        </button>
        <button
          onClick={onRemove}
          className="p-2 rounded-lg hover:bg-danger-light transition-colors group"
          aria-label="Remove report"
        >
          <Trash2 className="w-4 h-4 text-text-muted group-hover:text-danger" />
        </button>
      </div>
    </motion.div>
  );
}
