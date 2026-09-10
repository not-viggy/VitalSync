import React, { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Cookie, 
  AlertTriangle, 
  X, 
  CheckCircle2, 
  ExternalLink,
  Printer
} from 'lucide-react';
import { LEGAL_DOCUMENTS, LegalTabType } from '../data/legalPolicies';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: LegalTabType;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  isOpen,
  onClose,
  initialTab = 'privacy',
}) => {
  const [activeTab, setActiveTab] = useState<LegalTabType>(initialTab);

  // Sync initialTab when modal opens with a different target
  React.useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const currentDoc = LEGAL_DOCUMENTS[activeTab];

  const tabConfigs: { id: LegalTabType; label: string; icon: React.ReactNode }[] = [
    { id: 'privacy', label: 'Privacy Policy', icon: <Shield className="w-4 h-4" /> },
    { id: 'terms', label: 'Terms & Conditions', icon: <FileText className="w-4 h-4" /> },
    { id: 'cookies', label: 'Cookie & Storage', icon: <Cookie className="w-4 h-4" /> },
    { id: 'disclaimer', label: 'Medical Disclaimer', icon: <AlertTriangle className="w-4 h-4" /> },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2f3430]/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        id="legal-modal-container"
        className="bg-[#ffffff] rounded-2xl max-w-3xl w-full ambient-shadow max-h-[90vh] flex flex-col overflow-hidden border border-[#afb3ae]/20"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#afb3ae]/15 flex items-center justify-between bg-[#faf9f6]">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-[#ffffff] shadow-sm text-[#2f3430]">
              <Shield className="w-5 h-5 text-[#5f5e61]" />
            </span>
            <div>
              <h3 className="font-serif text-xl md:text-2xl text-[#2f3430] font-normal">
                Legal &amp; Compliance Center
              </h3>
              <p className="text-xs text-[#777c77]">
                Transparency, user privacy, and medical safety disclosures
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#55514c] hover:text-[#2f3430] hover:bg-[#edeeea] rounded-lg transition-colors"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#777c77] hover:text-[#2f3430] rounded-xl hover:bg-[#f4f4f0] transition-colors"
              aria-label="Close legal modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#afb3ae]/15 bg-[#f4f4f0] px-4 py-2 gap-1 overflow-x-auto">
          {tabConfigs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#ffffff] text-[#2f3430] shadow-sm font-semibold'
                    : 'text-[#635e59] hover:text-[#2f3430] hover:bg-[#ffffff]/60'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Document Body */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-6">
          {/* Document Title Header */}
          <div className="border-b border-[#afb3ae]/15 pb-4 space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl md:text-3xl text-[#2f3430] font-normal">
                {currentDoc.title}
              </h2>
              <span className="text-[11px] font-mono text-[#777c77] bg-[#f4f4f0] px-2.5 py-1 rounded-md">
                Last updated: {currentDoc.lastUpdated}
              </span>
            </div>
            <p className="text-xs md:text-sm text-[#635e59] leading-relaxed">
              {currentDoc.subtitle}
            </p>
          </div>

          {/* Document Sections */}
          <div className="space-y-6 text-xs md:text-sm text-[#55514c] font-sans leading-relaxed">
            {currentDoc.sections.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="font-serif text-lg text-[#2f3430] font-medium">
                  {section.heading}
                </h3>
                {section.content.map((paragraph, pIdx) => (
                  <p key={pIdx} className="leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Quick Notice Banner */}
          {activeTab === 'disclaimer' && (
            <div className="p-4 rounded-xl bg-[#fff8e6] border border-[#f5c66b]/40 text-[#7a5200] text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-semibold">
                <AlertTriangle className="w-4 h-4 text-[#e08900]" />
                <span>Critical Safety Notice</span>
              </div>
              <p>
                If you experience chest pain, severe dizziness, irregular heartbeat, or acute joint pain during any workout, stop immediately and seek emergency medical care.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#afb3ae]/15 bg-[#faf9f6] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] text-[#777c77]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#55514c]" />
            <span>VitalSync Compliance Standards</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2 bg-[#5f5e61] hover:bg-[#535255] text-[#faf7fb] text-xs font-semibold rounded-xl transition-all scale-98-tactile-press"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
};
