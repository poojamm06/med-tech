// ═══════════════════════════════════════════════════════
// TOAST COMPONENT — Notification toasts
// ═══════════════════════════════════════════════════════

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

const iconMap = {
  success: <CheckCircle className="w-5 h-5 text-success" />,
  error: <XCircle className="w-5 h-5 text-danger" />,
  warning: <AlertTriangle className="w-5 h-5 text-warning" />,
  info: <Info className="w-5 h-5 text-blue-500" />,
};

const bgMap = {
  success: 'bg-success-light border-success/20',
  error: 'bg-danger-light border-danger/20',
  warning: 'bg-warning-light border-warning/20',
  info: 'bg-blue-50 border-blue-200',
};

export default function ToastContainer() {
  const { toasts, removeToast } = useAppContext();

  return (
    <div className="fixed top-4 right-4 z-[200] flex flex-col gap-2 max-w-sm w-full">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className={`
              flex items-center gap-3 px-4 py-3 rounded-xl border shadow-glass
              ${bgMap[toast.type]}
            `}
          >
            {iconMap[toast.type]}
            <p className="flex-1 text-sm font-medium text-text-primary">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg hover:bg-black/5 transition-colors"
            >
              <X className="w-4 h-4 text-text-muted" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
