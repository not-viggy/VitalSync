import React from 'react';
import { Shield, BookOpen, Lock, Sparkles, X } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#2f3430]/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#ffffff] rounded-2xl p-6 md:p-10 max-w-2xl w-full ambient-shadow space-y-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#afb3ae]/15 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#f4f4f0] text-[#2f3430]">
              <Shield className="w-5 h-5 text-[#5f5e61]" />
            </span>
            <div>
              <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
                Digital Atheneum Charter
              </h3>
              <p className="text-xs text-[#777c77]">
                Sovereign biometric confidentiality &amp; academic ethical protocols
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

        <div className="space-y-4 text-xs md:text-sm text-[#635e59] leading-relaxed font-sans">
          <div className="space-y-1.5">
            <h4 className="font-serif text-lg text-[#2f3430] font-medium flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#5f5e61]" />
              Article I: Absolute Local Sovereignty
            </h4>
            <p>
              VitalSync is architected as a local-first repository. All physical documentation, anthropometric measurements, and meal records are stored directly within your local browser storage engine. No unrequested cloud relays or tracking pixels are embedded.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-serif text-lg text-[#2f3430] font-medium flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#5f5e61]" />
              Article II: The Scholarly Philosophy
            </h4>
            <p>
              Unlike conventional commercial fitness platforms that exploit dopamine triggers, flashing red badges, or predatory notifications, the Digital Atheneum approaches physical wellness with the serenity of a library archive. We present data with biological context, mathematical step ratios, and lithic color harmony.
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-serif text-lg text-[#2f3430] font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#5f5e61]" />
              Article III: Uncompromised Exportability
            </h4>
            <p>
              Your health timeline belongs exclusively to you. You may generate an open, machine-readable JSON or tabular summary at any moment without proprietary paywalls or friction.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#afb3ae]/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#5f5e61] text-[#faf7fb] text-xs font-semibold rounded-xl scale-98-tactile-press"
          >
            Acknowledged
          </button>
        </div>
      </div>
    </div>
  );
};
