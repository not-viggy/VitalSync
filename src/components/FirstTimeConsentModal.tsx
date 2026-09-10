import React, { useState } from 'react';
import { 
  Shield, 
  FileText, 
  Cookie, 
  AlertTriangle, 
  Check, 
  ExternalLink, 
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { LegalTabType } from '../data/legalPolicies';

interface FirstTimeConsentModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onOpenPolicyDocument: (tab: LegalTabType) => void;
}

export const FirstTimeConsentModal: React.FC<FirstTimeConsentModalProps> = ({
  isOpen,
  onAccept,
  onOpenPolicyDocument,
}) => {
  const [agreeTermsAndPrivacy, setAgreeTermsAndPrivacy] = useState(false);
  const [agreeMedicalDisclaimer, setAgreeMedicalDisclaimer] = useState(false);
  const [expandedSection, setExpandedSection] = useState<LegalTabType | null>(null);

  if (!isOpen) return null;

  const toggleSection = (tab: LegalTabType) => {
    setExpandedSection(expandedSection === tab ? null : tab);
  };

  const allAccepted = agreeTermsAndPrivacy && agreeMedicalDisclaimer;

  const handleAcceptAll = () => {
    setAgreeTermsAndPrivacy(true);
    setAgreeMedicalDisclaimer(true);
    onAccept();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#2f3430]/70 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        id="first-time-consent-card"
        className="bg-[#ffffff] rounded-2xl max-w-2xl w-full ambient-shadow max-h-[92vh] flex flex-col overflow-hidden border border-[#afb3ae]/25 animate-fade-in"
      >
        {/* Header */}
        <div className="px-6 md:px-8 py-6 bg-[#faf9f6] border-b border-[#afb3ae]/15 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5f5e61]">
            <span className="w-2 h-2 rounded-full bg-[#5f5e61]"></span>
            <span>First-Time User Consent &amp; Transparency</span>
          </div>

          <h2 className="font-serif text-2xl md:text-3xl text-[#2f3430] font-normal">
            Welcome to VitalSync
          </h2>

          <p className="text-xs md:text-sm text-[#635e59] leading-relaxed">
            Before beginning your fitness journey, please review and accept our platform terms, data privacy protections, and medical safety notices. Once accepted, you will continue to your profile setup.
          </p>
        </div>

        {/* Policy Highlights Accordion */}
        <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-4 text-xs md:text-sm text-[#55514c]">
          {/* Card 1: Privacy Policy */}
          <div className="border border-[#afb3ae]/20 rounded-xl overflow-hidden bg-[#faf9f6]">
            <div 
              onClick={() => toggleSection('privacy')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#f4f4f0] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                  <Shield className="w-4 h-4 text-[#5f5e61]" />
                </span>
                <div>
                  <h3 className="font-medium text-[#2f3430]">1. Privacy Policy &amp; Local Sovereignty</h3>
                  <p className="text-[11px] text-[#777c77]">
                    Zero ad-tracking • Local-first storage • No photos sold or permanently stored
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPolicyDocument('privacy');
                  }}
                  className="text-[11px] text-[#5f5e61] underline hover:text-[#2f3430]"
                >
                  Full Text
                </button>
                {expandedSection === 'privacy' ? <ChevronUp className="w-4 h-4 text-[#777c77]" /> : <ChevronDown className="w-4 h-4 text-[#777c77]" />}
              </div>
            </div>

            {expandedSection === 'privacy' && (
              <div className="p-4 pt-2 border-t border-[#afb3ae]/15 bg-[#ffffff] text-xs text-[#635e59] space-y-2">
                <p>
                  VitalSync operates locally. All workouts, meals, weights, and daily habits remain in your browser's local storage. Physique photos uploaded for AI form and mirror consultation are transmitted over TLS strictly to generate analysis, never retained, and never sold to advertisers.
                </p>
              </div>
            )}
          </div>

          {/* Card 2: Terms & Conditions */}
          <div className="border border-[#afb3ae]/20 rounded-xl overflow-hidden bg-[#faf9f6]">
            <div 
              onClick={() => toggleSection('terms')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#f4f4f0] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                  <FileText className="w-4 h-4 text-[#5f5e61]" />
                </span>
                <div>
                  <h3 className="font-medium text-[#2f3430]">2. Terms and Conditions</h3>
                  <p className="text-[11px] text-[#777c77]">
                    Fair personal use • Free-tier quotas • Responsible usage standards
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPolicyDocument('terms');
                  }}
                  className="text-[11px] text-[#5f5e61] underline hover:text-[#2f3430]"
                >
                  Full Text
                </button>
                {expandedSection === 'terms' ? <ChevronUp className="w-4 h-4 text-[#777c77]" /> : <ChevronDown className="w-4 h-4 text-[#777c77]" />}
              </div>
            </div>

            {expandedSection === 'terms' && (
              <div className="p-4 pt-2 border-t border-[#afb3ae]/15 bg-[#ffffff] text-xs text-[#635e59] space-y-2">
                <p>
                  By using this application, you agree to personal, non-commercial use. AI consultation features operate within a community daily free quota to ensure zero cost for all users. Services are provided "as-is" with transparent limitations of liability.
                </p>
              </div>
            )}
          </div>

          {/* Card 3: Cookie & Storage Policy */}
          <div className="border border-[#afb3ae]/20 rounded-xl overflow-hidden bg-[#faf9f6]">
            <div 
              onClick={() => toggleSection('cookies')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#f4f4f0] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                  <Cookie className="w-4 h-4 text-[#5f5e61]" />
                </span>
                <div>
                  <h3 className="font-medium text-[#2f3430]">3. Cookie &amp; Storage Policy</h3>
                  <p className="text-[11px] text-[#777c77]">
                    No advertising cookies • Essential local storage for records only
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPolicyDocument('cookies');
                  }}
                  className="text-[11px] text-[#5f5e61] underline hover:text-[#2f3430]"
                >
                  Full Text
                </button>
                {expandedSection === 'cookies' ? <ChevronUp className="w-4 h-4 text-[#777c77]" /> : <ChevronDown className="w-4 h-4 text-[#777c77]" />}
              </div>
            </div>

            {expandedSection === 'cookies' && (
              <div className="p-4 pt-2 border-t border-[#afb3ae]/15 bg-[#ffffff] text-xs text-[#635e59] space-y-2">
                <p>
                  We do NOT set marketing or third-party cookies. We strictly utilize HTML5 LocalStorage to maintain your exercises, sets, weights, meals, and consultation history across visits without requiring account passwords.
                </p>
              </div>
            )}
          </div>

          {/* Card 4: Medical & Health Disclaimer */}
          <div className="border border-[#f5c66b]/40 rounded-xl overflow-hidden bg-[#fffdfa]">
            <div 
              onClick={() => toggleSection('disclaimer')}
              className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#fff9ed] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-lg bg-[#ffffff] text-[#e08900] shadow-2xs border border-[#f5c66b]/30">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-medium text-[#7a5200]">4. Medical &amp; Exercise Safety Disclaimer</h3>
                  <p className="text-[11px] text-[#a06f00]">
                    Not medical advice • AI suggestions are informational • Consult a physician
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenPolicyDocument('disclaimer');
                  }}
                  className="text-[11px] text-[#a06f00] underline hover:text-[#7a5200]"
                >
                  Full Text
                </button>
                {expandedSection === 'disclaimer' ? <ChevronUp className="w-4 h-4 text-[#777c77]" /> : <ChevronDown className="w-4 h-4 text-[#777c77]" />}
              </div>
            </div>

            {expandedSection === 'disclaimer' && (
              <div className="p-4 pt-2 border-t border-[#f5c66b]/30 bg-[#ffffff] text-xs text-[#635e59] space-y-2">
                <p>
                  VitalSync and Google Gemini AI are not licensed physicians, dieticians, or physical therapists. AI form guidance, posture reviews, and calorie recommendations do NOT replace professional medical diagnosis. Consult a physician before embarking on any physical exercise or caloric restriction plan.
                </p>
              </div>
            )}
          </div>

          {/* Mandatory Checkboxes */}
          <div className="pt-2 space-y-3 border-t border-[#afb3ae]/15">
            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreeTermsAndPrivacy}
                onChange={(e) => setAgreeTermsAndPrivacy(e.target.checked)}
                className="mt-0.5 rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-4 w-4 accent-[#5f5e61]"
              />
              <span className="text-xs text-[#2f3430] leading-relaxed">
                I have read and agree to the{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicyDocument('terms');
                  }}
                  className="underline font-semibold hover:text-[#000]"
                >
                  Terms &amp; Conditions
                </button>
                ,{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicyDocument('privacy');
                  }}
                  className="underline font-semibold hover:text-[#000]"
                >
                  Privacy Policy
                </button>
                , and{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicyDocument('cookies');
                  }}
                  className="underline font-semibold hover:text-[#000]"
                >
                  Cookie &amp; Storage Policy
                </button>
                .
              </span>
            </label>

            <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#fffdfa] border border-[#f5c66b]/30 hover:bg-[#fff9ed] transition-colors cursor-pointer select-none">
              <input
                type="checkbox"
                checked={agreeMedicalDisclaimer}
                onChange={(e) => setAgreeMedicalDisclaimer(e.target.checked)}
                className="mt-0.5 rounded border-[#f5c66b] text-[#5f5e61] focus:ring-[#5f5e61] h-4 w-4 accent-[#5f5e61]"
              />
              <span className="text-xs text-[#7a5200] leading-relaxed">
                I understand the{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicyDocument('disclaimer');
                  }}
                  className="underline font-semibold hover:text-[#4d3300]"
                >
                  Health &amp; Medical Disclaimer
                </button>
                : VitalSync and AI advice are not medical or therapeutic diagnoses, and I voluntarily assume all risks associated with physical exercise.
              </span>
            </label>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 md:px-8 py-4 bg-[#faf9f6] border-t border-[#afb3ae]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleAcceptAll}
            className="text-xs text-[#5f5e61] hover:text-[#2f3430] underline font-medium"
          >
            Agree to all terms &amp; continue
          </button>

          <button
            type="button"
            disabled={!allAccepted}
            onClick={onAccept}
            className={`w-full sm:w-auto px-8 py-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all scale-98-tactile-press ${
              allAccepted
                ? 'bg-[#5f5e61] hover:bg-[#535255] text-[#faf7fb] shadow-sm cursor-pointer'
                : 'bg-[#e4e1e6] text-[#777c77] cursor-not-allowed opacity-60'
            }`}
          >
            <span>Accept &amp; Continue</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
