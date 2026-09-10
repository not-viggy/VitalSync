import React, { useState, useRef } from 'react';
import { UserProfile, PhysiqueEntry } from '../types';
import { 
  ShieldCheck, 
  Camera, 
  Plus, 
  Trash2, 
  Calendar, 
  Save, 
  RotateCcw, 
  Download, 
  Building2, 
  Activity, 
  Dumbbell, 
  Minus, 
  UserCheck,
  Sparkles,
  Check,
  Shield,
  FileText,
  Cookie,
  AlertTriangle,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { LegalTabType } from '../data/legalPolicies';

interface SettingsScreenProps {
  userProfile: UserProfile;
  onSaveProfile: (updated: UserProfile) => void;
  onExportData: () => void;
  onResetData: () => void;
  onOpenLegal: (tab?: LegalTabType) => void;
  legalAgreedAt?: string | null;
  onReopenConsent?: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  userProfile,
  onSaveProfile,
  onExportData,
  onResetData,
  onOpenLegal,
  legalAgreedAt,
  onReopenConsent,
}) => {
  const [profile, setProfile] = useState<UserProfile>({ ...userProfile });
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [newWeight, setNewWeight] = useState(userProfile.currentWeightKg.toString());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableCuisines = ['Indian', 'Eastern', 'Western', 'Mediterranean', 'Nordic'];

  const toggleCuisine = (cuisine: string) => {
    if (profile.dietary.cuisines.includes(cuisine)) {
      setProfile({
        ...profile,
        dietary: {
          ...profile.dietary,
          cuisines: profile.dietary.cuisines.filter((c) => c !== cuisine),
        },
      });
    } else {
      setProfile({
        ...profile,
        dietary: {
          ...profile.dietary,
          cuisines: [...profile.dietary.cuisines, cuisine],
        },
      });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(profile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handlePhysiqueUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        const newEntry: PhysiqueEntry = {
          id: `doc-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          imageUrl: result,
          notes: newNote.trim() || 'Mid-cycle physical assessment entry.',
          weightKg: parseFloat(newWeight) || profile.currentWeightKg,
        };
        const updated = {
          ...profile,
          physiquePhotos: [newEntry, ...profile.physiquePhotos],
        };
        setProfile(updated);
        onSaveProfile(updated);
        setNewNote('');
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = (id: string) => {
    const updated = {
      ...profile,
      physiquePhotos: profile.physiquePhotos.filter((p) => p.id !== id),
    };
    setProfile(updated);
    onSaveProfile(updated);
  };

  return (
    <div className="space-y-12 pb-16 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#afb3ae]/15 pb-4">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-[#2f3430] font-normal">
            Settings &amp; Profile
          </h2>
          <p className="text-[#635e59] text-sm md:text-base">
            Personal goals, dietary preferences, equipment inventory, and privacy settings.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {savedSuccess && (
            <span className="text-xs text-[#2f3430] bg-[#e6e9e4] px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 animate-fade-in">
              <Check className="w-3.5 h-3.5" /> Profile Updated
            </span>
          )}
          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-[#5f5e61] text-[#faf7fb] text-xs font-semibold rounded-xl flex items-center gap-2 scale-98-tactile-press hover:opacity-95"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-10">
        {/* Identity & Physical Baseline */}
        <div className="bg-[#ffffff] p-6 md:p-8 rounded-2xl ambient-shadow space-y-6">
          <h3 className="font-serif text-2xl text-[#2f3430] font-normal border-b border-[#afb3ae]/15 pb-2">
            Personal Information &amp; Goals
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#5c605c]">Full Name</label>
              <input
                type="text"
                value={profile.fullName}
                onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#5c605c]">Primary Goal / Daily Focus</label>
              <input
                type="text"
                value={profile.dailyGoal}
                onChange={(e) => setProfile({ ...profile, dailyGoal: e.target.value })}
                className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#5c605c]">Current Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={profile.currentWeightKg}
                onChange={(e) =>
                  setProfile({ ...profile, currentWeightKg: parseFloat(e.target.value) || 0 })
                }
                className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-[#5c605c]">Target Weight (kg)</label>
              <input
                type="number"
                step="0.1"
                value={profile.targetWeightKg}
                onChange={(e) =>
                  setProfile({ ...profile, targetWeightKg: parseFloat(e.target.value) || 0 })
                }
                className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 text-sm focus:ring-1 focus:ring-[#5f5e61]"
              />
            </div>
          </div>
        </div>

        {/* Dietary Curations */}
        <div className="bg-[#ffffff] p-6 md:p-8 rounded-2xl ambient-shadow space-y-6">
          <h3 className="font-serif text-2xl text-[#2f3430] font-normal border-b border-[#afb3ae]/15 pb-2">
            Dietary Curations
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer select-none">
              <span className="text-sm font-medium text-[#2f3430]">Vegan</span>
              <input
                type="checkbox"
                checked={profile.dietary.vegan}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    dietary: { ...profile.dietary, vegan: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer select-none">
              <span className="text-sm font-medium text-[#2f3430]">Halal</span>
              <input
                type="checkbox"
                checked={profile.dietary.halal}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    dietary: { ...profile.dietary, halal: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer select-none">
              <span className="text-sm font-medium text-[#2f3430]">No Beef</span>
              <input
                type="checkbox"
                checked={profile.dietary.noBeef}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    dietary: { ...profile.dietary, noBeef: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
            </label>
          </div>

          <div className="space-y-2 pt-2">
            <label className="text-xs font-medium text-[#5c605c]">Cuisine Preferences</label>
            <div className="flex flex-wrap gap-2">
              {availableCuisines.map((c) => {
                const active = profile.dietary.cuisines.includes(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCuisine(c)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                      active ? 'bg-[#5f5e61] text-[#faf7fb]' : 'bg-[#f4f4f0] text-[#55514c]'
                    }`}
                  >
                    {c} {active && '✓'}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Equipment Inventory */}
        <div className="bg-[#ffffff] p-6 md:p-8 rounded-2xl ambient-shadow space-y-6">
          <h3 className="font-serif text-2xl text-[#2f3430] font-normal border-b border-[#afb3ae]/15 pb-2">
            Equipment Inventory
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] cursor-pointer">
              <input
                type="checkbox"
                checked={profile.equipment.gym}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    equipment: { ...profile.equipment, gym: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
              <Building2 className="w-5 h-5 text-[#535255]" />
              <span className="text-sm text-[#2f3430]">Full Gym Access</span>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] cursor-pointer">
              <input
                type="checkbox"
                checked={profile.equipment.treadmill}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    equipment: { ...profile.equipment, treadmill: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
              <Activity className="w-5 h-5 text-[#535255]" />
              <span className="text-sm text-[#2f3430]">Treadmill</span>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] cursor-pointer">
              <input
                type="checkbox"
                checked={profile.equipment.dumbbells}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    equipment: { ...profile.equipment, dumbbells: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
              <Dumbbell className="w-5 h-5 text-[#535255]" />
              <span className="text-sm text-[#2f3430]">Dumbbells</span>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] cursor-pointer">
              <input
                type="checkbox"
                checked={profile.equipment.pullUpBar}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    equipment: { ...profile.equipment, pullUpBar: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
              <Minus className="w-5 h-5 text-[#535255]" />
              <span className="text-sm text-[#2f3430]">Pull-up Bar</span>
            </label>

            <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] cursor-pointer">
              <input
                type="checkbox"
                checked={profile.equipment.bodyweight}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    equipment: { ...profile.equipment, bodyweight: e.target.checked },
                  })
                }
                className="w-5 h-5 rounded text-[#5f5e61] accent-[#5f5e61]"
              />
              <UserCheck className="w-5 h-5 text-[#535255]" />
              <span className="text-sm text-[#2f3430]">Calisthenics / Bodyweight</span>
            </label>
          </div>
        </div>
      </form>

      {/* Physique Photos Gallery */}
      <section className="bg-[#ffffff] p-6 md:p-8 rounded-2xl ambient-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#afb3ae]/15 pb-2">
          <div>
            <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
              Physique Photos
            </h3>
            <p className="text-xs text-[#777c77]">
              Stored privately in your browser's local storage.
            </p>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 bg-[#e4e1e6] hover:bg-[#d6d3d7] text-[#2f3430] text-xs font-medium rounded-xl flex items-center gap-2 transition-colors scale-98-tactile-press"
          >
            <Camera className="w-4 h-4" />
            <span>Upload New Photo</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhysiqueUpload}
            className="hidden"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {profile.physiquePhotos.map((entry) => (
            <div
              key={entry.id}
              className="bg-[#f4f4f0] rounded-xl overflow-hidden group flex flex-col justify-between"
            >
              <div className="aspect-[4/5] relative bg-cover bg-center" style={{ backgroundImage: `url('${entry.imageUrl}')` }}>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => removePhoto(entry.id)}
                    className="p-1.5 bg-[#ffffff]/90 rounded-full text-[#9e422c] hover:bg-[#ffffff]"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-1 text-xs">
                <div className="flex items-center justify-between text-[#777c77] font-mono">
                  <span>{entry.date}</span>
                  {entry.weightKg && <span>{entry.weightKg} kg</span>}
                </div>
                {entry.notes && (
                  <p className="text-[#635e59] italic text-[11px] leading-relaxed">
                    "{entry.notes}"
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Legal, Privacy & Compliance Section */}
      <section className="bg-[#ffffff] border border-[#afb3ae]/20 p-6 md:p-8 rounded-2xl ambient-shadow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#afb3ae]/15 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#777c77]">
              <ShieldCheck className="w-4 h-4 text-[#5f5e61]" />
              <span>Legal, Privacy &amp; Compliance Center</span>
            </div>
            <h3 className="font-serif text-2xl text-[#2f3430] font-normal">
              Platform Terms &amp; Medical Disclosures
            </h3>
            <p className="text-xs text-[#635e59] max-w-2xl leading-relaxed">
              Review our commitments to local data sovereignty, zero commercial tracking, and physical safety standards.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {legalAgreedAt ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#e6e9e4] text-[#2f3430] border border-[#afb3ae]/20">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#55514c]" />
                <span>Agreed: {new Date(legalAgreedAt).toLocaleDateString()}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#f4f4f0] text-[#777c77]">
                <span>Status: Active Session</span>
              </span>
            )}
          </div>
        </div>

        {/* 4 Interactive Document Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Privacy Policy */}
          <div className="p-4 rounded-xl bg-[#faf9f6] border border-[#afb3ae]/20 space-y-3 flex flex-col justify-between hover:border-[#5f5e61]/40 transition-colors">
            <div className="space-y-1.5">
              <div className="p-2 w-fit rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                <Shield className="w-4 h-4 text-[#5f5e61]" />
              </div>
              <h4 className="font-serif text-base text-[#2f3430] font-medium">Privacy Policy</h4>
              <p className="text-[11px] text-[#635e59] leading-relaxed">
                Local-first data storage, zero ad-trackers, and immediate deletion rights.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="w-full py-2 px-3 bg-[#ffffff] hover:bg-[#f4f4f0] border border-[#afb3ae]/30 text-[#2f3430] text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1"
            >
              <span>View Policy</span>
              <ExternalLink className="w-3 h-3 text-[#777c77]" />
            </button>
          </div>

          {/* 2. Terms and Conditions */}
          <div className="p-4 rounded-xl bg-[#faf9f6] border border-[#afb3ae]/20 space-y-3 flex flex-col justify-between hover:border-[#5f5e61]/40 transition-colors">
            <div className="space-y-1.5">
              <div className="p-2 w-fit rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                <FileText className="w-4 h-4 text-[#5f5e61]" />
              </div>
              <h4 className="font-serif text-base text-[#2f3430] font-medium">Terms of Use</h4>
              <p className="text-[11px] text-[#635e59] leading-relaxed">
                Personal use guidelines, community free quotas, and acceptable conduct.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="w-full py-2 px-3 bg-[#ffffff] hover:bg-[#f4f4f0] border border-[#afb3ae]/30 text-[#2f3430] text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1"
            >
              <span>View Terms</span>
              <ExternalLink className="w-3 h-3 text-[#777c77]" />
            </button>
          </div>

          {/* 3. Cookie & Storage Policy */}
          <div className="p-4 rounded-xl bg-[#faf9f6] border border-[#afb3ae]/20 space-y-3 flex flex-col justify-between hover:border-[#5f5e61]/40 transition-colors">
            <div className="space-y-1.5">
              <div className="p-2 w-fit rounded-lg bg-[#ffffff] text-[#2f3430] shadow-2xs">
                <Cookie className="w-4 h-4 text-[#5f5e61]" />
              </div>
              <h4 className="font-serif text-base text-[#2f3430] font-medium">Cookie &amp; Storage</h4>
              <p className="text-[11px] text-[#635e59] leading-relaxed">
                Essential HTML5 LocalStorage operations without marketing tracking.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="w-full py-2 px-3 bg-[#ffffff] hover:bg-[#f4f4f0] border border-[#afb3ae]/30 text-[#2f3430] text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1"
            >
              <span>View Policy</span>
              <ExternalLink className="w-3 h-3 text-[#777c77]" />
            </button>
          </div>

          {/* 4. Health & Medical Disclaimer */}
          <div className="p-4 rounded-xl bg-[#fffdfa] border border-[#f5c66b]/40 space-y-3 flex flex-col justify-between hover:border-[#f5c66b] transition-colors">
            <div className="space-y-1.5">
              <div className="p-2 w-fit rounded-lg bg-[#ffffff] text-[#e08900] shadow-2xs border border-[#f5c66b]/30">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <h4 className="font-serif text-base text-[#7a5200] font-medium">Medical Disclaimer</h4>
              <p className="text-[11px] text-[#855e0a] leading-relaxed">
                Non-clinical advisory: AI insights are informational; consult a doctor.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="w-full py-2 px-3 bg-[#ffffff] hover:bg-[#fff9ed] border border-[#f5c66b]/40 text-[#7a5200] text-xs font-medium rounded-lg transition-all flex items-center justify-center gap-1"
            >
              <span>View Disclaimer</span>
              <ExternalLink className="w-3 h-3 text-[#a06f00]" />
            </button>
          </div>
        </div>

        {/* Data Tools: Export, Reset, Re-consent */}
        <div className="pt-4 border-t border-[#afb3ae]/15 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExportData}
              className="px-5 py-2.5 bg-[#ffffff] border border-[#afb3ae]/30 text-[#2f3430] text-xs font-medium rounded-xl hover:bg-[#faf9f6] flex items-center gap-2 transition-all scale-98-tactile-press"
            >
              <Download className="w-4 h-4" />
              <span>Export Complete Data (JSON)</span>
            </button>

            {onReopenConsent && (
              <button
                type="button"
                onClick={onReopenConsent}
                className="px-4 py-2.5 bg-[#f4f4f0] text-[#55514c] hover:text-[#2f3430] text-xs font-medium rounded-xl hover:bg-[#edeeea] transition-all"
              >
                Re-review Consent Agreement
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onResetData}
            className="px-4 py-2.5 text-xs text-[#9e422c] hover:bg-[#fe8b70]/20 rounded-xl transition-colors font-medium"
          >
            Reset All Local Data
          </button>
        </div>
      </section>
    </div>
  );
};
