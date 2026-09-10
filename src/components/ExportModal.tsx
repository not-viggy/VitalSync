import React, { useState } from 'react';
import { Download, Copy, Check, X, FileText } from 'lucide-react';
import { UserProfile, DailyProtocolItem, MealLogItem, WorkoutSession, ConsultationResult } from '../types';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  protocols: DailyProtocolItem[];
  meals: MealLogItem[];
  workout: WorkoutSession;
  consultations?: ConsultationResult[];
}

export const ExportModal: React.FC<ExportModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  protocols,
  meals,
  workout,
  consultations = [],
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const exportPayload = {
    metadata: {
      framework: 'The Scholarly Wellness Framework',
      app: 'VitalSync',
      exportedAt: new Date().toISOString(),
      version: '2.4-Atheneum',
    },
    userProfile,
    dailyProtocols: protocols,
    mealsLogged: meals,
    activeWorkout: workout,
    consultationsArchived: consultations,
  };

  const jsonString = JSON.stringify(exportPayload, null, 2);

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vitalsync-atheneum-dossier-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2f3430]/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#ffffff] rounded-2xl p-6 md:p-8 max-w-2xl w-full ambient-shadow space-y-6 max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between border-b border-[#afb3ae]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#f4f4f0] text-[#2f3430]">
              <FileText className="w-5 h-5 text-[#5f5e61]" />
            </span>
            <div>
              <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
                Export Atheneum Dossier
              </h3>
              <p className="text-xs text-[#777c77]">
                Machine-readable JSON schema of all biometric and nutritional records
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#777c77] hover:text-[#2f3430] rounded-lg hover:bg-[#f4f4f0] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col space-y-2">
          <label className="text-xs font-medium text-[#5c605c]">JSON Payload Preview</label>
          <pre className="flex-1 bg-[#f4f4f0] p-4 rounded-xl text-[11px] font-mono text-[#2f3430] overflow-y-auto max-h-80 border border-[#afb3ae]/10">
            {jsonString}
          </pre>
        </div>

        <div className="pt-4 border-t border-[#afb3ae]/15 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="px-4 py-2 bg-[#f4f4f0] hover:bg-[#edeeea] text-[#2f3430] text-xs font-medium rounded-xl flex items-center gap-2 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#5f5e61]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied to Clipboard' : 'Copy JSON'}</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs text-[#635e59] hover:bg-[#f4f4f0] rounded-xl"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="px-6 py-2.5 bg-[#5f5e61] text-[#faf7fb] text-xs font-semibold rounded-xl flex items-center gap-2 scale-98-tactile-press hover:opacity-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .JSON</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
