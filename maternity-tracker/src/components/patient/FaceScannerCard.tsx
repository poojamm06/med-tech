// ═══════════════════════════════════════════════════════
// FACE SCANNER CARD — Face scan launch card
// ═══════════════════════════════════════════════════════

import { motion } from 'framer-motion';
import { ScanFace } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

interface FaceScannerCardProps {
  onStartScan: () => void;
}

export default function FaceScannerCard({ onStartScan }: FaceScannerCardProps) {
  return (
    <Card variant="default" padding="lg" hover>
      <div className="flex flex-col items-center text-center">
        <motion.div
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center mb-4"
        >
          <ScanFace className="w-8 h-8 text-primary" />
        </motion.div>
        <h3 className="text-lg font-bold text-text-primary mb-2">Face Scanner</h3>
        <p className="text-sm text-text-secondary mb-6 max-w-xs">
          AI-powered face analysis for health insights. Scan your face to detect potential health indicators.
        </p>
        <Button
          variant="secondary"
          onClick={onStartScan}
          icon={<ScanFace className="w-4 h-4" />}
        >
          Start Face Scan
        </Button>
        <p className="text-xs text-text-muted mt-3">
          {/* TODO: Connect Face Scanner API */}
          Powered by AI · Coming soon
        </p>
      </div>
    </Card>
  );
}
