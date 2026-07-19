// ═══════════════════════════════════════════════════════
// VIDEO CONSULTATION COMPONENT — Live Jitsi Telemedicine
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { motion } from 'framer-motion';
import { PhoneOff, Send, FileText, ClipboardList, MessageSquare } from 'lucide-react';
import type { PatientInQueue } from '../../types';
import Button from '../ui/Button';
import JitsiMeet from '../ui/JitsiMeet';

interface VideoConsultationProps {
  patient: PatientInQueue;
  doctorName: string;
  jitsiRoom: string;
  onEndCall: () => void;
}

export default function VideoConsultation({ patient, doctorName, jitsiRoom, onEndCall }: VideoConsultationProps) {
  const [activePanel, setActivePanel] = useState<'chat' | 'notes' | 'prescription'>('notes');
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'doctor' | 'patient'; text: string; time: string }>>([
    { sender: 'patient', text: 'Hello Doctor, I have been feeling slightly dizzy today.', time: '10:02 AM' },
    { sender: 'doctor', text: 'Hello. Let us check your vitals and latest reports first.', time: '10:03 AM' },
  ]);
  const [medicalNotes, setMedicalNotes] = useState(
    `Patient at Week ${patient.pregnancyWeek}.\nReports dizziness in the morning. BP stable at 118/78.\nNo contractions or bleeding.\nRecommended increasing fluid intake.`
  );
  const [prescription, setPrescription] = useState(
    `1. Iron Supplements (60mg) - 1 tablet daily after lunch\n2. Calcium (500mg) - 1 tablet twice daily\n3. ORS - 1 sachet in 1L water daily`
  );

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, {
      sender: 'doctor', text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setChatInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-140px)] overflow-hidden">

      {/* ── Live Jitsi Video (Left 8 cols) ── */}
      <div className="lg:col-span-8 flex flex-col h-full bg-gray-950 rounded-2xl p-3">
        {/* Jitsi fills the space */}
        <div className="flex-1 rounded-xl overflow-hidden">
          <JitsiMeet
            roomName={jitsiRoom}
            displayName={`Dr. ${doctorName}`}
            onReadyToClose={onEndCall}
          />
        </div>

        {/* End Call bar */}
        <div className="mt-3 flex justify-center">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onEndCall}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-7 py-2.5 rounded-full text-sm font-semibold shadow-lg transition-colors"
          >
            <PhoneOff className="w-4 h-4" /> End Consultation
          </motion.button>
        </div>
      </div>

      {/* ── Side Panels (Right 4 cols) ── */}
      <div className="lg:col-span-4 flex flex-col bg-white border border-gray-100 rounded-2xl shadow-card h-full overflow-hidden">

        {/* Tab switcher */}
        <div className="flex border-b border-gray-100">
          {([
            { id: 'notes', label: 'Notes', Icon: ClipboardList },
            { id: 'prescription', label: 'Rx', Icon: FileText },
            { id: 'chat', label: 'Chat', Icon: MessageSquare },
          ] as const).map(({ id, label, Icon }) => (
            <button key={id} onClick={() => setActivePanel(id)}
              className={`flex-1 py-3 text-xs font-semibold border-b-2 flex items-center justify-center gap-1.5 transition-colors
                ${activePanel === id ? 'border-primary text-primary bg-accent/20' : 'border-transparent text-text-secondary hover:text-primary'}`}
            >
              <Icon className="w-3.5 h-3.5" />{label}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 min-h-0">

          {activePanel === 'notes' && (
            <>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Consultation Notes</label>
              <textarea value={medicalNotes} onChange={e => setMedicalNotes(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl p-3 text-sm resize-none focus:ring-primary/10 focus:border-primary min-h-[200px]"
                placeholder="Symptoms, vitals, findings..." />
              <Button onClick={() => alert('Notes saved!')} className="w-full">Save Notes</Button>
            </>
          )}

          {activePanel === 'prescription' && (
            <>
              <label className="text-xs font-bold text-text-secondary uppercase tracking-wider">Prescriptions</label>
              <textarea value={prescription} onChange={e => setPrescription(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl p-3 text-sm font-mono resize-none focus:ring-primary/10 focus:border-primary min-h-[200px]"
                placeholder="Medicine, dosage, schedule..." />
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => alert('Exporting PDF...')}>Export PDF</Button>
                <Button className="flex-1" onClick={() => alert('Saved!')}>Save</Button>
              </div>
            </>
          )}

          {activePanel === 'chat' && (
            <div className="flex flex-col h-full">
              <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1 min-h-[180px]">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex flex-col max-w-[85%] ${msg.sender === 'doctor' ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                    <div className={`px-3 py-2 rounded-2xl text-sm ${msg.sender === 'doctor' ? 'bg-primary text-white rounded-tr-none' : 'bg-gray-100 text-text-primary rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-text-muted mt-1 px-1">{msg.time}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-gray-100 pt-3">
                <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)}
                  placeholder="Message patient..."
                  className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/30" />
                <Button variant="primary" type="submit" className="px-3 rounded-xl">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
