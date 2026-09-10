import React, { useState, useRef } from 'react';
import { UserProfile, DietaryPreferences, EquipmentInventory } from '../types';
import { Building2, Activity, Dumbbell, Minus, UserCheck, Camera, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { LegalTabType } from '../data/legalPolicies';

interface OnboardingScreenProps {
  userProfile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
  onSkipToDashboard?: () => void;
  isModalOrEdit?: boolean;
  onClose?: () => void;
  onOpenLegal?: (tab?: LegalTabType) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  userProfile,
  onSave,
  onSkipToDashboard,
  isModalOrEdit = false,
  onClose,
  onOpenLegal,
}) => {
  const [fullName, setFullName] = useState(userProfile.fullName || '');
  const [dailyGoal, setDailyGoal] = useState(userProfile.dailyGoal || '');
  const [currentWeight, setCurrentWeight] = useState(
    userProfile.currentWeightKg > 0 ? userProfile.currentWeightKg.toString() : ''
  );
  const [targetWeight, setTargetWeight] = useState(
    userProfile.targetWeightKg > 0 ? userProfile.targetWeightKg.toString() : ''
  );
  const [heightCm, setHeightCm] = useState(
    userProfile.heightCm > 0 ? userProfile.heightCm.toString() : ''
  );

  const [dietary, setDietary] = useState<DietaryPreferences>({
    vegan: userProfile.dietary?.vegan || false,
    halal: userProfile.dietary?.halal || false,
    noBeef: userProfile.dietary?.noBeef || false,
    cuisines: userProfile.dietary?.cuisines || [],
  });
  const [equipment, setEquipment] = useState<EquipmentInventory>({
    gym: userProfile.equipment?.gym || false,
    treadmill: userProfile.equipment?.treadmill || false,
    dumbbells: userProfile.equipment?.dumbbells || false,
    pullUpBar: userProfile.equipment?.pullUpBar || false,
    bodyweight: userProfile.equipment?.bodyweight || false,
  });
  
  const [previewImage, setPreviewImage] = useState<string | null>(
    userProfile.physiquePhotos[0]?.imageUrl || null
  );
  const [imageUploaded, setImageUploaded] = useState(userProfile.physiquePhotos.length > 0);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableCuisines = ['Indian', 'Eastern', 'Western', 'Mediterranean', 'Nordic'];

  const toggleCuisine = (cuisine: string) => {
    if (dietary.cuisines.includes(cuisine)) {
      setDietary({
        ...dietary,
        cuisines: dietary.cuisines.filter((c) => c !== cuisine),
      });
    } else {
      setDietary({
        ...dietary,
        cuisines: [...dietary.cuisines, cuisine],
      });
    }
  };

  const handleFileUpload = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewImage(result);
        setImageUploaded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UserProfile = {
      ...userProfile,
      fullName: fullName.trim() || 'Member',
      dailyGoal: dailyGoal.trim() || 'Daily Health & Consistency',
      currentWeightKg: parseFloat(currentWeight) || 0,
      targetWeightKg: parseFloat(targetWeight) || 0,
      heightCm: parseFloat(heightCm) || 0,
      dietary,
      equipment,
      onboardingCompleted: true,
      physiquePhotos: previewImage
        ? [
            {
              id: `doc-${Date.now()}`,
              date: new Date().toISOString().split('T')[0],
              imageUrl: previewImage,
              notes: 'Baseline physical assessment.',
              weightKg: parseFloat(currentWeight) || 0,
            },
            ...userProfile.physiquePhotos.filter((p) => p.imageUrl !== previewImage),
          ]
        : userProfile.physiquePhotos,
    };
    onSave(updated);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2f3430] font-sans selection:bg-[#e4e1e6]">
      {/* Top Header Shell */}
      <header className="sticky top-0 z-50 glass-header flex justify-between items-center px-8 h-16 w-full border-b border-[#afb3ae]/10">
        <div className="font-serif italic text-2xl text-[#292524] tracking-tight flex items-center gap-2">
          <span>VitalSync</span>
          <span className="text-[10px] font-sans not-italic uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#e8e1db] text-[#55514c] font-medium">
            Welcome
          </span>
        </div>
        
        <div className="flex items-center gap-3">
          {onSkipToDashboard && (
            <button
              type="button"
              onClick={onSkipToDashboard}
              className="text-xs font-medium text-[#635e59] hover:text-[#2f3430] px-3 py-1.5 rounded-lg hover:bg-[#edeeea] transition-colors"
            >
              Enter Dashboard →
            </button>
          )}
          {isModalOrEdit && onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-[#635e59] hover:text-[#2f3430] px-3 py-1.5 rounded-lg hover:bg-[#edeeea] transition-colors"
            >
              Close
            </button>
          )}
        </div>
      </header>

      {/* Main Onboarding Canvas */}
      <main className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 py-12 md:py-20 relative">
        <div className="w-full max-w-xl space-y-12">
          {/* Header Section */}
          <div className="space-y-4 text-center md:text-left">
            <h1 className="font-serif text-4xl md:text-5xl text-[#2f3430] leading-tight font-normal">
              Welcome to <span className="italic font-normal">VitalSync.</span>
            </h1>
            <p className="text-[#635e59] text-lg leading-relaxed max-w-md">
              Set up your profile, fitness goals, equipment, and nutrition preferences.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Section: Identity */}
            <div className="space-y-6">
              <h2 className="font-serif text-2xl border-b border-[#afb3ae]/15 pb-2 text-[#2f3430] font-normal">
                Personal Identity
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#5c605c] font-sans">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Morgan"
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-4 focus:ring-1 focus:ring-[#5f5e61] focus:bg-[#ffffff] text-[#2f3430] placeholder:text-[#afb3ae]/60 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#5c605c] font-sans">
                    Daily Goal
                  </label>
                  <input
                    type="text"
                    value={dailyGoal}
                    onChange={(e) => setDailyGoal(e.target.value)}
                    placeholder="e.g. Consistency over intensity"
                    className="w-full bg-[#f4f4f0] border-none rounded-xl p-4 focus:ring-1 focus:ring-[#5f5e61] focus:bg-[#ffffff] text-[#2f3430] placeholder:text-[#afb3ae]/60 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* Physical baseline parameters */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#5c605c]">Current Weight</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={currentWeight}
                      onChange={(e) => setCurrentWeight(e.target.value)}
                      placeholder="e.g. 72.5"
                      className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 pr-8 focus:ring-1 focus:ring-[#5f5e61] focus:bg-[#ffffff] text-[#2f3430] text-sm"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#777c77]">kg</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#5c605c]">Target Weight</label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.1"
                      value={targetWeight}
                      onChange={(e) => setTargetWeight(e.target.value)}
                      placeholder="e.g. 70.0"
                      className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 pr-8 focus:ring-1 focus:ring-[#5f5e61] focus:bg-[#ffffff] text-[#2f3430] text-sm"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#777c77]">kg</span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#5c605c]">Height</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={heightCm}
                      onChange={(e) => setHeightCm(e.target.value)}
                      placeholder="e.g. 178"
                      className="w-full bg-[#f4f4f0] border-none rounded-xl p-3 pr-8 focus:ring-1 focus:ring-[#5f5e61] focus:bg-[#ffffff] text-[#2f3430] text-sm"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#777c77]">cm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Dietary Preferences (Checkboxes & Select) */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl border-b border-[#afb3ae]/15 pb-2 text-[#2f3430] font-normal">
                Dietary Preferences
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Vegan Toggle */}
                <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer group select-none">
                  <span className="font-sans text-[#2f3430] text-sm font-medium">Vegan</span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietary.vegan}
                      onChange={(e) => setDietary({ ...dietary, vegan: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#afb3ae]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5f5e61]"></div>
                  </div>
                </label>

                {/* Halal Toggle */}
                <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer group select-none">
                  <span className="font-sans text-[#2f3430] text-sm font-medium">Halal</span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietary.halal}
                      onChange={(e) => setDietary({ ...dietary, halal: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#afb3ae]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5f5e61]"></div>
                  </div>
                </label>

                {/* No Beef Toggle */}
                <label className="flex items-center justify-between p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#edeeea] transition-colors cursor-pointer group select-none">
                  <span className="font-sans text-[#2f3430] text-sm font-medium">No Beef</span>
                  <div className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dietary.noBeef}
                      onChange={(e) => setDietary({ ...dietary, noBeef: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-[#afb3ae]/30 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#5f5e61]"></div>
                  </div>
                </label>
              </div>

              {/* Cuisine Preferences */}
              <div className="space-y-3 mt-6">
                <label className="text-sm font-medium text-[#5c605c] font-sans block">
                  Cuisine Preferences
                </label>

                {/* Interactive Pills */}
                <div className="flex flex-wrap gap-2 mb-2">
                  {availableCuisines.map((cuisine) => {
                    const isSelected = dietary.cuisines.includes(cuisine);
                    return (
                      <button
                        key={cuisine}
                        type="button"
                        onClick={() => toggleCuisine(cuisine)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          isSelected
                            ? 'bg-[#5f5e61] text-[#faf7fb] shadow-sm'
                            : 'bg-[#f4f4f0] text-[#55514c] hover:bg-[#edeeea]'
                        }`}
                      >
                        {cuisine}
                        {isSelected && <Check className="inline-block ml-1.5 w-3.5 h-3.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Multiple select as featured in the mockup */}
                <select
                  multiple
                  value={dietary.cuisines}
                  onChange={(e) => {
                    const selected = Array.from(e.target.selectedOptions, (option: HTMLOptionElement) => option.value);
                    setDietary({ ...dietary, cuisines: selected });
                  }}
                  className="w-full bg-[#f4f4f0] border-none rounded-xl p-4 focus:ring-1 focus:ring-[#5f5e61] text-[#2f3430] font-sans h-32"
                >
                  <option className="py-1.5 px-1 rounded" value="Indian">
                    Indian
                  </option>
                  <option className="py-1.5 px-1 rounded" value="Eastern">
                    Eastern
                  </option>
                  <option className="py-1.5 px-1 rounded" value="Western">
                    Western
                  </option>
                  <option className="py-1.5 px-1 rounded" value="Mediterranean">
                    Mediterranean
                  </option>
                </select>
                <p className="text-[11px] text-[#777c77]">
                  Hold Ctrl/Cmd to select multiple or tap the chips above.
                </p>
              </div>
            </div>

            {/* Section: Equipment (Toggles) */}
            <div className="space-y-4">
              <h2 className="font-serif text-2xl border-b border-[#afb3ae]/15 pb-2 text-[#2f3430] font-normal">
                Available Equipment
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#e6e9e4] transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={equipment.gym}
                    onChange={(e) => setEquipment({ ...equipment, gym: e.target.checked })}
                    className="rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-5 w-5 accent-[#5f5e61]"
                  />
                  <Building2 className="w-5 h-5 text-[#535255]" />
                  <span className="font-sans text-[#2f3430] text-sm">Access to a gym</span>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#e6e9e4] transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={equipment.treadmill}
                    onChange={(e) => setEquipment({ ...equipment, treadmill: e.target.checked })}
                    className="rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-5 w-5 accent-[#5f5e61]"
                  />
                  <Activity className="w-5 h-5 text-[#535255]" />
                  <span className="font-sans text-[#2f3430] text-sm">Treadmill</span>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#e6e9e4] transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={equipment.dumbbells}
                    onChange={(e) => setEquipment({ ...equipment, dumbbells: e.target.checked })}
                    className="rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-5 w-5 accent-[#5f5e61]"
                  />
                  <Dumbbell className="w-5 h-5 text-[#535255]" />
                  <span className="font-sans text-[#2f3430] text-sm">Dumbbells</span>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#e6e9e4] transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={equipment.pullUpBar}
                    onChange={(e) => setEquipment({ ...equipment, pullUpBar: e.target.checked })}
                    className="rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-5 w-5 accent-[#5f5e61]"
                  />
                  <Minus className="w-5 h-5 text-[#535255]" />
                  <span className="font-sans text-[#2f3430] text-sm">Pull-up Bar</span>
                </label>

                <label className="flex items-center gap-3 p-4 rounded-xl bg-[#f4f4f0] hover:bg-[#e6e9e4] transition-colors cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={equipment.bodyweight}
                    onChange={(e) => setEquipment({ ...equipment, bodyweight: e.target.checked })}
                    className="rounded border-[#afb3ae] text-[#5f5e61] focus:ring-[#5f5e61] h-5 w-5 accent-[#5f5e61]"
                  />
                  <UserCheck className="w-5 h-5 text-[#535255]" />
                  <span className="font-sans text-[#2f3430] text-sm">Bodyweight Only</span>
                </label>
              </div>
            </div>

            {/* Section: File Upload (Physique Photos) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#afb3ae]/15 pb-2">
                <h2 className="font-serif text-2xl text-[#2f3430] font-normal">
                  Physique Photo (Optional)
                </h2>
                {imageUploaded && (
                  <span className="text-xs text-[#55514c] bg-[#e8e1db] px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#5f5e61]" /> Uploaded
                  </span>
                )}
              </div>

              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`group relative flex flex-col items-center justify-center w-full h-52 rounded-xl bg-[#f4f4f0] border-2 border-dashed transition-all overflow-hidden cursor-pointer ${
                  dragActive
                    ? 'border-[#5f5e61] bg-[#edeeea]'
                    : 'border-[#afb3ae]/30 hover:border-[#5f5e61]/50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />

                <div className="z-10 text-center space-y-2 px-4 py-3 bg-[#faf9f6]/85 backdrop-blur-sm rounded-xl max-w-sm">
                  <div className="flex justify-center">
                    <span className="p-3 bg-[#e4e1e6]/60 rounded-full text-[#535255]">
                      <Camera className="w-6 h-6" />
                    </span>
                  </div>
                  <p className="font-sans text-sm text-[#635e59]">
                    Drop your physique photo here or{' '}
                    <span className="text-[#5f5e61] font-semibold underline decoration-[#5f5e61]/20">
                      browse files
                    </span>
                  </p>
                  <p className="text-[10px] text-[#777c77] uppercase tracking-widest">
                    Stored Locally in Browser
                  </p>
                </div>

                {/* Background artistic image decoration */}
                {previewImage && (
                  <div
                    className="absolute inset-0 opacity-15 group-hover:opacity-25 transition-opacity bg-cover bg-center"
                    style={{ backgroundImage: `url('${previewImage}')` }}
                  />
                )}
              </div>
            </div>

            {/* Footer Action */}
            <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-xs text-[#777c77] font-sans max-w-sm leading-relaxed space-y-1">
                <p>
                  By saving your profile, you confirm your agreement to our{' '}
                  {onOpenLegal ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onOpenLegal('terms')}
                        className="underline text-[#5f5e61] hover:text-[#2f3430]"
                      >
                        Terms
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('privacy')}
                        className="underline text-[#5f5e61] hover:text-[#2f3430]"
                      >
                        Privacy Policy
                      </button>
                      ,{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('cookies')}
                        className="underline text-[#5f5e61] hover:text-[#2f3430]"
                      >
                        Cookie Policy
                      </button>
                      , and{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('disclaimer')}
                        className="underline text-[#5f5e61] hover:text-[#2f3430]"
                      >
                        Medical Disclaimer
                      </button>
                    </>
                  ) : (
                    <span>Terms, Privacy, Cookies, and Medical Disclaimers</span>
                  )}
                  .
                </p>
                <p className="text-[11px] text-[#afb3ae]">
                  All health and fitness records are stored locally in your browser.
                </p>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-10 py-4 bg-gradient-to-br from-[#5f5e61] to-[#535255] text-[#faf7fb] font-sans font-semibold rounded-xl scale-98-tactile-press hover:opacity-95 shadow-sm transition-all"
              >
                Complete Profile &amp; Enter VitalSync
              </button>
            </div>
          </form>
        </div>

        {/* Decorative Asymmetric Element from original mockup */}
        <div className="hidden lg:block fixed right-12 bottom-12 w-64 opacity-25 pointer-events-none">
          <div className="aspect-[3/4] rounded-full bg-[#e8e1db] blur-3xl"></div>
        </div>
      </main>

      {/* Bottom Shell Padding for Mobile */}
      <div className="h-12 md:hidden"></div>
    </div>
  );
};
