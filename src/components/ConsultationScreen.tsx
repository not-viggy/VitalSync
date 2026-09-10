import React, { useState, useRef, useEffect } from 'react';
import { 
  UserProfile, 
  ConsultationResult, 
  PrescribedKineticProtocol 
} from '../types';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  ShieldCheck, 
  Activity, 
  Dumbbell, 
  Utensils, 
  Compass, 
  CheckCircle2, 
  AlertCircle, 
  History, 
  ArrowRight, 
  RotateCcw, 
  FileText, 
  Download,
  Eye,
  Info,
  Lock,
  Clock,
  Shield
} from 'lucide-react';

interface QuotaInfo {
  dailyLimit: number;
  usedToday: number;
  remainingToday: number;
  resetsAt: string;
  isFreeTierProtected: boolean;
  maxPerMinute?: number;
}

interface ConsultationScreenProps {
  userProfile: UserProfile;
  consultations: ConsultationResult[];
  onSaveConsultation: (consultation: ConsultationResult) => void;
}

export const ConsultationScreen: React.FC<ConsultationScreenProps> = ({
  userProfile,
  consultations,
  onSaveConsultation,
}) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(
    userProfile.physiquePhotos[0]?.imageUrl || null
  );
  const [userNotes, setUserNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeConsultation, setActiveConsultation] = useState<ConsultationResult | null>(
    consultations[0] || null
  );
  const [dragOver, setDragOver] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [quotaInfo, setQuotaInfo] = useState<QuotaInfo>({
    dailyLimit: 50,
    usedToday: 0,
    remainingToday: 50,
    resetsAt: '',
    isFreeTierProtected: true,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Fetch free-tier quota safeguard status
  const fetchQuotaStatus = async () => {
    try {
      const res = await fetch('/api/quota-status');
      if (res.ok) {
        const data = await res.json();
        setQuotaInfo(data);
      }
    } catch (e) {
      console.warn('Could not fetch quota status:', e);
    }
  };

  useEffect(() => {
    fetchQuotaStatus();
  }, []);

  const analysisSteps = [
    'Processing mirror photo...',
    'Evaluating posture and alignment...',
    'Checking muscle balance and available equipment...',
    'Personalizing workout and nutrition suggestions...',
    'Finalizing your consultation report...',
  ];

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please upload a valid image format (JPEG, PNG, WebP).');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageFile(file);
    }
  };

  const handleRequestConsultation = async () => {
    if (!selectedImage) {
      setError('Please upload or select a mirror self-portrait first.');
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysisStep(0);

    // Step ticker for visual scholarly feedback
    const interval = setInterval(() => {
      setAnalysisStep((prev) => (prev < analysisSteps.length - 1 ? prev + 1 : prev));
    }, 2200);

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageBase64: selectedImage,
          userProfile,
          userNotes: userNotes.trim(),
        }),
      });

      clearInterval(interval);

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      if (data.quota) {
        setQuotaInfo(data.quota);
      }
      if (data.success && data.consultation) {
        const newResult: ConsultationResult = {
          ...data.consultation,
          imageUrl: selectedImage,
        };
        setActiveConsultation(newResult);
        onSaveConsultation(newResult);
      } else {
        throw new Error('Incomplete consultation payload received.');
      }
    } catch (err: any) {
      console.error(err);
      fetchQuotaStatus();
      setError(
        err.message || 'An error occurred while communicating with the Atheneum Consultation service.'
      );
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 pb-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="border-b border-[#afb3ae]/15 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#777c77] flex items-center gap-1.5 mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#5f5e61]" />
            Physique &amp; Posture &bull; Gemini Vision
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-[#2f3430] font-normal">
            Mirror Physique Consultation
          </h2>
          <p className="text-[#635e59] text-sm md:text-base max-w-3xl mt-1">
            Upload a mirror picture showing your physique to get AI feedback on posture, muscle balance, tailored exercises for your equipment, and nutrition recommendations.
          </p>
        </div>

        {consultations.length > 0 && (
          <div className="flex items-center gap-2 text-xs text-[#777c77] bg-[#f4f4f0] px-3 py-1.5 rounded-xl">
            <History className="w-3.5 h-3.5" />
            <span>{consultations.length} Saved {consultations.length === 1 ? 'Report' : 'Reports'}</span>
          </div>
        )}
      </div>

      {/* Main interactive grid: Upload/Config on left, Showcase on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Image Upload & Consultation Settings (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#ffffff] p-6 rounded-2xl ambient-shadow space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl text-[#2f3430] font-normal">
                1. Mirror Photo
              </h3>
              <span className="text-[11px] text-[#777c77] font-mono">Private &amp; Secure</span>
            </div>

            {/* Dropzone & Preview */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative rounded-xl overflow-hidden cursor-pointer transition-all border-2 border-dashed ${
                dragOver
                  ? 'border-[#5f5e61] bg-[#edeeea]'
                  : 'border-[#afb3ae]/30 hover:border-[#5f5e61]/60 bg-[#f4f4f0]'
              } ${selectedImage ? 'p-2' : 'p-8 text-center'}`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />

              {selectedImage ? (
                <div className="space-y-3">
                  <div className="relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-[#2f3430]">
                    <img
                      src={selectedImage}
                      alt="Mirror physique portrait preview"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px]">
                      <span className="bg-black/40 backdrop-blur px-2 py-1 rounded flex items-center gap-1 font-mono">
                        <ShieldCheck className="w-3 h-3 text-[#bad8be]" /> Private Photo
                      </span>
                      <span className="underline hover:text-[#d3d5d1]">Change Photo</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-center text-[#777c77]">
                    Click or drag a new image to replace.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 py-6">
                  <div className="w-12 h-12 rounded-full bg-[#ffffff] ambient-shadow flex items-center justify-center mx-auto text-[#5f5e61]">
                    <Camera className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#2f3430]">
                      Upload or Drop Mirror Photo
                    </p>
                    <p className="text-xs text-[#777c77] mt-1">
                      Full body or torso in neutral stance. PNG, JPEG, or WebP.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="px-4 py-1.5 bg-[#ffffff] border border-[#afb3ae]/30 text-xs text-[#2f3430] font-medium rounded-lg"
                  >
                    Browse Files
                  </button>
                </div>
              )}
            </div>

            {/* Quick selector from previously documented photos in profile */}
            {userProfile.physiquePhotos.length > 0 && (
              <div className="space-y-2 pt-1">
                <label className="text-xs font-medium text-[#5c605c] flex items-center justify-between">
                  <span>Or choose from saved photos:</span>
                  <span className="font-mono text-[11px] text-[#777c77]">
                    {userProfile.physiquePhotos.length} available
                  </span>
                </label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {userProfile.physiquePhotos.map((photo) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedImage(photo.imageUrl)}
                      className={`relative w-14 h-18 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                        selectedImage === photo.imageUrl
                          ? 'border-[#5f5e61] ring-2 ring-[#5f5e61]/20 scale-105'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.imageUrl}
                        alt="Saved physique photo"
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-[9px] text-white text-center py-0.5 font-mono">
                        {photo.date.slice(5)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Specific Inquiries / Focus */}
            <div className="space-y-1.5 pt-2">
              <label className="text-xs font-medium text-[#5c605c] flex items-center justify-between">
                <span>Specific Questions or Focus Areas (Optional)</span>
                <span className="text-[10px] text-[#777c77]">e.g. posture, shoulder balance</span>
              </label>
              <textarea
                value={userNotes}
                onChange={(e) => setUserNotes(e.target.value)}
                placeholder="e.g. Please check my shoulder alignment and recommend dumbbell-friendly exercises."
                rows={2}
                className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-xs text-[#2f3430] placeholder:text-[#9ea39e] focus:ring-1 focus:ring-[#5f5e61] resize-none"
              />
            </div>

            {/* Profile parameters */}
            <div className="p-3.5 bg-[#f4f4f0] rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#777c77]">
                <Info className="w-3.5 h-3.5" />
                <span>Active Profile Constraints</span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="bg-[#ffffff] px-2 py-0.5 rounded text-[#2f3430]">
                  {userProfile.currentWeightKg} kg &rarr; {userProfile.targetWeightKg} kg
                </span>
                {userProfile.dietary.vegan && (
                  <span className="bg-[#ffffff] px-2 py-0.5 rounded text-[#2f3430]">Vegan</span>
                )}
                {userProfile.dietary.halal && (
                  <span className="bg-[#ffffff] px-2 py-0.5 rounded text-[#2f3430]">Halal</span>
                )}
                {userProfile.dietary.noBeef && (
                  <span className="bg-[#ffffff] px-2 py-0.5 rounded text-[#2f3430]">No Beef</span>
                )}
                <span className="bg-[#ffffff] px-2 py-0.5 rounded text-[#2f3430]">
                  {Object.entries(userProfile.equipment)
                    .filter(([_, v]) => v)
                    .map(([k]) => k)
                    .join(', ') || 'Calisthenics'}
                </span>
              </div>
            </div>

            {/* Zero-Billing Risk & Free Tier Quota Safeguard */}
            <div className="p-4 bg-[#f4f4f0] rounded-xl space-y-3 text-xs border border-[#afb3ae]/15">
              <div className="flex items-center justify-between">
                <span className="font-semibold uppercase tracking-wider text-[10px] text-[#5f5e61] flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#5f5e61]" />
                  Zero Billing Risk Shield
                </span>
                <span className="bg-[#e6e9e4] text-[#2f3430] font-mono text-[10px] px-2 py-0.5 rounded font-medium">
                  Free Tier Only
                </span>
              </div>

              {/* Progress bar of free tier limit */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#55514c]">
                  <span>Global Daily Free Quota:</span>
                  <span className="font-mono font-medium text-[#2f3430]">
                    {quotaInfo.usedToday} / {quotaInfo.dailyLimit} used
                  </span>
                </div>
                <div className="w-full bg-[#d6d8d4] h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all rounded-full ${
                      quotaInfo.remainingToday === 0
                        ? 'bg-[#9e422c]'
                        : quotaInfo.usedToday > quotaInfo.dailyLimit * 0.8
                        ? 'bg-[#d97706]'
                        : 'bg-[#5f5e61]'
                    }`}
                    style={{
                      width: `${Math.min(
                        100,
                        (quotaInfo.usedToday / (quotaInfo.dailyLimit || 50)) * 100
                      )}%`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#777c77]">
                  <span>{quotaInfo.remainingToday} free consultations remaining across all users</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Resets 00:00 UTC
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-[#635e59] leading-relaxed">
                Hard Cap Enforced: This application enforces strict zero-cost boundaries. Once the daily free limit is reached across all users, further requests are locked so you are never charged for API credits.
              </p>
            </div>

            {/* Error banner */}
            {error && (
              <div className="p-3 bg-[#fe8b70]/15 text-[#9e422c] rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Quota Exceeded Banner */}
            {quotaInfo.remainingToday === 0 && (
              <div className="p-3.5 bg-[#e4e1e6] rounded-xl text-xs text-[#2f3430] space-y-1 border border-[#afb3ae]/30">
                <div className="font-medium flex items-center gap-1.5 text-[#5f5e61]">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Daily Free Quota Limit Reached</span>
                </div>
                <p className="text-[11px] text-[#635e59]">
                  All {quotaInfo.dailyLimit} free consultations for today have been utilized across users. To guarantee you are never charged, requests will automatically reopen at midnight UTC.
                </p>
              </div>
            )}

            {/* Primary Action Button */}
            <button
              type="button"
              disabled={loading || !selectedImage || quotaInfo.remainingToday === 0}
              onClick={handleRequestConsultation}
              className={`w-full py-3.5 rounded-xl font-medium text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 ${
                loading || !selectedImage || quotaInfo.remainingToday === 0
                  ? 'bg-[#afb3ae]/40 text-[#777c77] cursor-not-allowed'
                  : 'bg-[#5f5e61] hover:bg-[#525154] text-[#faf7fb] shadow-md scale-98-tactile-press'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {loading
                  ? 'Analyzing Photo...'
                  : quotaInfo.remainingToday === 0
                  ? 'Daily Free Limit Reached'
                  : 'Get AI Consultation'}
              </span>
            </button>
          </div>

          {/* Previous Consultations Selector */}
          {consultations.length > 1 && (
            <div className="bg-[#ffffff] p-5 rounded-2xl ambient-shadow space-y-3">
              <h4 className="font-serif text-base text-[#2f3430] font-normal flex items-center gap-1.5">
                <History className="w-4 h-4 text-[#777c77]" />
                Saved Reports
              </h4>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {consultations.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setActiveConsultation(c)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs transition-colors flex items-center justify-between ${
                      activeConsultation?.id === c.id
                        ? 'bg-[#f4f4f0] font-medium text-[#2f3430]'
                        : 'hover:bg-[#faf9f6] text-[#635e59]'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <p className="truncate font-serif text-[13px]">{c.headline}</p>
                      <p className="text-[10px] text-[#777c77]">{new Date(c.date).toLocaleDateString()}</p>
                    </div>
                    <span className="text-[10px] bg-[#ffffff] px-2 py-0.5 rounded shrink-0 border border-[#afb3ae]/20">
                      {c.readinessVerdict}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: The Consultation Showcase (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {loading ? (
            /* Loading State */
            <div className="bg-[#ffffff] p-8 md:p-12 rounded-2xl ambient-shadow text-center space-y-6 animate-pulse">
              <div className="w-16 h-16 rounded-2xl bg-[#f4f4f0] flex items-center justify-center mx-auto text-[#5f5e61]">
                <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <h3 className="font-serif text-2xl text-[#2f3430]">
                  Analyzing Physique &amp; Movement
                </h3>
                <p className="text-xs text-[#635e59] min-h-[40px]">
                  {analysisSteps[analysisStep]}
                </p>
              </div>

              {/* Step indicator bar */}
              <div className="max-w-xs mx-auto flex items-center justify-between gap-2 pt-4">
                {analysisSteps.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all ${
                      i <= analysisStep ? 'bg-[#5f5e61]' : 'bg-[#e4e1e6]'
                    }`}
                  />
                ))}
              </div>
            </div>
          ) : activeConsultation ? (
            /* Completed Consultation Monograph */
            <div className="bg-[#ffffff] p-6 md:p-10 rounded-2xl ambient-shadow space-y-8 relative overflow-hidden">
              {/* Paper watermark effect */}
              <div className="absolute top-4 right-4 opacity-5 pointer-events-none select-none text-[80px] font-serif">
                VS
              </div>

              {/* Report Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#afb3ae]/15 pb-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#e6e9e4] text-[#2f3430] text-[11px] font-mono font-medium flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5f5e61]" /> Analysis Report
                  </span>
                  <span className="text-[11px] text-[#777c77] font-mono">
                    {new Date(activeConsultation.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>

                <div className="text-xs font-serif italic text-[#55514c] bg-[#f4f4f0] px-3 py-1 rounded-lg">
                  {activeConsultation.readinessVerdict}
                </div>
              </div>

              {/* Report Title */}
              <div className="space-y-2">
                <h3 className="font-serif text-2xl md:text-3xl text-[#2f3430] font-normal leading-tight">
                  {activeConsultation.headline}
                </h3>
                <p className="text-xs text-[#777c77] font-mono uppercase tracking-wider">
                  Member: {userProfile.fullName} &bull; Target: {userProfile.targetWeightKg} kg
                </p>
              </div>

              {/* Paired image thumbnail if available */}
              {activeConsultation.imageUrl && (
                <div className="flex items-center gap-4 p-3 bg-[#f4f4f0] rounded-xl">
                  <div className="w-14 h-18 rounded-lg overflow-hidden shrink-0 bg-[#2f3430]">
                    <img
                      src={activeConsultation.imageUrl}
                      alt="Consultation reference"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-xs text-[#635e59]">
                    <span className="font-medium text-[#2f3430] block">
                      Reference Photo
                    </span>
                    <span className="text-[11px] text-[#777c77]">
                      Posture and movement feedback evaluated against this image.
                    </span>
                  </div>
                </div>
              )}

              {/* Overall Assessment Narrative */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777c77] flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-[#5f5e61]" />
                  Physique &amp; Posture Assessment
                </h4>
                <div className="text-xs md:text-sm text-[#3d423e] leading-relaxed space-y-2 whitespace-pre-line font-sans">
                  {activeConsultation.overallAssessment}
                </div>
              </div>

              {/* Key Postural Observations */}
              {activeConsultation.posturalObservations?.length > 0 && (
                <div className="space-y-3 bg-[#faf9f6] p-5 rounded-xl border border-[#afb3ae]/15">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777c77] flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-[#5f5e61]" />
                    Posture &amp; Alignment Notes
                  </h4>
                  <ul className="space-y-2">
                    {activeConsultation.posturalObservations.map((obs, idx) => (
                      <li key={idx} className="text-xs text-[#55514c] flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#5f5e61] mt-1.5 shrink-0" />
                        <span>{obs}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Prescribed Kinetic Protocols */}
              {activeConsultation.prescribedKineticProtocols?.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777c77] flex items-center gap-1.5">
                    <Dumbbell className="w-3.5 h-3.5 text-[#5f5e61]" />
                    Recommended Exercises (Matched to Your Equipment)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {activeConsultation.prescribedKineticProtocols.map((protocol, idx) => (
                      <div
                        key={idx}
                        className="bg-[#f4f4f0] p-4 rounded-xl space-y-2 hover:bg-[#edeeea] transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#2f3430]">
                            {protocol.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#777c77] bg-[#ffffff] px-2 py-0.5 rounded">
                            {protocol.equipment}
                          </span>
                        </div>
                        <p className="text-xs font-mono text-[#5f5e61]">{protocol.setsReps}</p>
                        <p className="text-[11px] text-[#635e59] leading-relaxed">
                          "{protocol.biomechanicalRationale}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nutritional Guidance */}
              <div className="bg-[#f4f4f0] p-5 rounded-xl space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777c77] flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#5f5e61]" />
                  Nutrition Recommendations
                </h4>
                <p className="text-xs md:text-sm text-[#55514c] leading-relaxed">
                  {activeConsultation.nutritionalPartitioning}
                </p>
              </div>

              {/* Key Action Recommendation */}
              <div className="bg-[#e4e1e6]/40 p-5 rounded-xl space-y-1.5 border-l-4 border-[#5f5e61]">
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#5f5e61] font-semibold">
                  Action Recommendation
                </span>
                <p className="text-xs md:text-sm text-[#2f3430] font-medium leading-relaxed">
                  {activeConsultation.curatorsPrescription}
                </p>
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between pt-4 border-t border-[#afb3ae]/15 text-xs text-[#777c77]">
                <span className="font-mono text-[11px]">Report ID: {activeConsultation.id}</span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-[#f4f4f0] hover:bg-[#edeeea] text-[#2f3430] rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>
          ) : (
            /* Empty State */
            <div className="bg-[#ffffff] p-12 rounded-2xl ambient-shadow text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#f4f4f0] flex items-center justify-center mx-auto text-[#777c77]">
                <Camera className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl text-[#2f3430]">
                Ready for Analysis
              </h3>
              <p className="text-xs text-[#635e59] max-w-md mx-auto leading-relaxed">
                Upload or select a mirror picture on the left to get your customized posture, workout, and nutrition consultation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
