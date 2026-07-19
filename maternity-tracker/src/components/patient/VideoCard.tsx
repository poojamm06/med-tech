// ═══════════════════════════════════════════════════════
// VIDEO CARD — Video consultation card for patient
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Video, PhoneCall } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Loader from '../ui/Loader';

interface VideoCardProps {
  onStartCall?: () => void;
}

export default function VideoCard({ onStartCall }: VideoCardProps) {
  const [isWaiting, setIsWaiting] = useState(false);

  const handleStartConsultation = () => {
    if (onStartCall) {
      onStartCall();
    } else {
      setIsWaiting(true);
    }
  };

  return (
    <Card variant="gradient" padding="lg">
      <div className="flex flex-col items-center text-center">
        {!isWaiting ? (
          <>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4"
            >
              <Video className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-lg font-bold text-text-primary mb-2">Video Consultation</h3>
            <p className="text-sm text-text-secondary mb-6 max-w-xs">
              Connect with your assigned doctor through a secure video call for your regular checkup.
            </p>
            <Button
              onClick={handleStartConsultation}
              size="lg"
              icon={<PhoneCall className="w-4 h-4" />}
            >
              Start Video Consultation
            </Button>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-8"
          >
            <div className="relative mb-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center"
                >
                  <PhoneCall className="w-7 h-7 text-primary" />
                </motion.div>
              </motion.div>
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">Waiting for Doctor...</h3>
            <p className="text-sm text-text-secondary mb-4">
              Your doctor will join the call shortly. Please stay on this screen.
            </p>
            <Loader variant="dots" size="md" />
            <Button
              variant="outline"
              onClick={() => setIsWaiting(false)}
              className="mt-6"
              size="sm"
            >
              Cancel
            </Button>
          </motion.div>
        )}
      </div>
    </Card>
  );
}
