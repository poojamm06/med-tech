// ═══════════════════════════════════════════════════════
// CONSULTATION NOTES COMPONENT — Custom note editor for doctor
// ═══════════════════════════════════════════════════════

import { useState } from 'react';
import { Download, Save, Check } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function ConsultationNotes() {
  const [patientName, setPatientName] = useState('Ananya Verma');
  const [diagnosis, setDiagnosis] = useState('Normal gestational progress, Week 32.');
  const [prescription, setPrescription] = useState('1. Calcium tablets 500mg daily\n2. Iron supplements 100mg once daily\n3. Continue mild exercises & hydration');
  const [generalNotes, setGeneralNotes] = useState('BP: 118/76 | HR: 74 bpm | Fetal movements active. Patient reported minor fatigue which is expected at this stage. Advised regular walks.');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    // TODO: Connect Database — Save notes
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 1000);
  };

  const handleExportPDF = () => {
    // TODO: Export PDF API
    alert('Generating PDF document...');
  };

  return (
    <Card variant="default" padding="lg">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-text-primary">Create Consultation Note</h3>
            <p className="text-xs text-text-secondary mt-1">Record diagnosis and prescriptions for current consultation</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportPDF}
              icon={<Download className="w-4 h-4" />}
            >
              Export PDF
            </Button>
            <Button
              variant={saved ? 'success' : 'primary'}
              size="sm"
              onClick={handleSave}
              loading={isSaving}
              icon={saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            >
              {saved ? 'Saved' : 'Save Note'}
            </Button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Patient Name</label>
            <input
              type="text"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-primary/10 focus:border-primary focus:outline-none"
              placeholder="e.g. Ananya Verma"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Diagnosis / Title</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:ring-primary/10 focus:border-primary focus:outline-none"
              placeholder="e.g. Normal gestational progress"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col">
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Clinical Notes</label>
            <textarea
              value={generalNotes}
              onChange={(e) => setGeneralNotes(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:ring-primary/10 focus:border-primary focus:outline-none resize-none"
              placeholder="Record clinical summary, symptoms, vitals..."
            />
          </div>
          <div className="flex flex-col">
            <label className="block text-xs font-bold text-text-secondary uppercase tracking-wider mb-2">Prescription</label>
            <textarea
              value={prescription}
              onChange={(e) => setPrescription(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-mono focus:ring-primary/10 focus:border-primary focus:outline-none resize-none"
              placeholder="Dosages, frequencies, instructions..."
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
