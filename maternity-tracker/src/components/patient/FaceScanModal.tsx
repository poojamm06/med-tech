// ═══════════════════════════════════════════════════════
// FACE SCAN MODAL — Animated face detection placeholder
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, CheckCircle } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface FaceScanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FaceScanModal({ isOpen, onClose }: FaceScanModalProps) {
  const [scanState, setScanState] = useState<'ready' | 'scanning' | 'complete'>('ready');

  const startScan = () => {
    // TODO: Connect Face Scanner API — Initialize camera and AI model
    setScanState('scanning');
    setTimeout(() => {
      setScanState('complete');
    }, 3000);
  };

  const resetScan = () => {
    setScanState('ready');
  };

  return (
    <Modal isOpen={isOpen} onClose={() => { onClose(); resetScan(); }} title="Face Scanner" size="lg">
      <div className="flex flex-col items-center">
        {/* Camera viewport placeholder */}
        <div className="relative w-full max-w-md aspect-[4/3] bg-gray-900 rounded-2xl overflow-hidden mb-6">
          {/* Camera placeholder background */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Camera className="w-16 h-16 text-gray-600" />
          </div>

          {/* Scan frame overlay */}
          {scanState === 'scanning' && (
            <>
              {/* Face detection frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-48 h-56 relative">
                  {/* Corner markers */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-secondary rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-secondary rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-secondary rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-secondary rounded-br-lg" />
                </div>
              </motion.div>

              {/* Scanning line */}
              <motion.div
                className="absolute left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-transparent via-secondary to-transparent"
                animate={{ top: ['20%', '70%', '20%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Status text */}
              <div className="absolute bottom-4 left-0 right-0 text-center">
                <motion.p
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-secondary text-sm font-medium"
                >
                  Scanning face...
                </motion.p>
              </div>
            </>
          )}

          {/* Complete state */}
          {scanState === 'complete' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
              >
                <CheckCircle className="w-16 h-16 text-success mb-3" />
              </motion.div>
              <p className="text-white text-lg font-semibold">Face Scan Ready</p>
              <p className="text-gray-300 text-sm mt-1">AI analysis will be available soon</p>
            </motion.div>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          {scanState === 'ready' && (
            <Button onClick={startScan} icon={<Camera className="w-4 h-4" />}>
              Start Face Scan
            </Button>
          )}
          {scanState === 'scanning' && (
            <Button variant="outline" disabled>
              Scanning...
            </Button>
          )}
          {scanState === 'complete' && (
            <>
              <Button onClick={resetScan} variant="outline">
                Scan Again
              </Button>
              <Button onClick={() => { onClose(); resetScan(); }}>
                Done
              </Button>
            </>
          )}
        </div>

        <p className="text-xs text-text-muted mt-4 text-center">
          {/* TODO: Connect Face Scanner API — This will use AI-powered face analysis */}
          This feature will connect to the AI face scanning module for health analysis.
        </p>
      </div>
    </Modal>
  );
}
