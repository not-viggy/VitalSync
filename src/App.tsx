import React, { useState, useEffect } from 'react';
import { 
  UserProfile, 
  DailyProtocolItem, 
  MealLogItem, 
  WorkoutSession,
  ConsultationResult 
} from './types';
import { 
  INITIAL_USER_PROFILE, 
  INITIAL_PROTOCOLS, 
  INITIAL_MEALS, 
  INITIAL_WORKOUT,
  INITIAL_CONSULTATIONS 
} from './data/initialData';
import { Sidebar, NavTab } from './components/Sidebar';
import { Header } from './components/Header';
import { OnboardingScreen } from './components/OnboardingScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { NutritionScreen } from './components/NutritionScreen';
import { FitnessScreen } from './components/FitnessScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { LegalModal } from './components/LegalModal';
import { FirstTimeConsentModal } from './components/FirstTimeConsentModal';
import { ExportModal } from './components/ExportModal';
import { LegalTabType } from './data/legalPolicies';

export default function App() {
  // Local persistence states
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_profile');
      return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
    } catch {
      return INITIAL_USER_PROFILE;
    }
  });

  const [protocols, setProtocols] = useState<DailyProtocolItem[]>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_protocols');
      return saved ? JSON.parse(saved) : INITIAL_PROTOCOLS;
    } catch {
      return INITIAL_PROTOCOLS;
    }
  });

  const [meals, setMeals] = useState<MealLogItem[]>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_meals');
      return saved ? JSON.parse(saved) : INITIAL_MEALS;
    } catch {
      return INITIAL_MEALS;
    }
  });

  const [workout, setWorkout] = useState<WorkoutSession>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_workout');
      return saved ? JSON.parse(saved) : INITIAL_WORKOUT;
    } catch {
      return INITIAL_WORKOUT;
    }
  });

  const [consultations, setConsultations] = useState<ConsultationResult[]>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_consultations');
      return saved ? JSON.parse(saved) : INITIAL_CONSULTATIONS;
    } catch {
      return INITIAL_CONSULTATIONS;
    }
  });

  // Mandatory Legal Compliance & First-time Agreement State
  const [legalAgreedAt, setLegalAgreedAt] = useState<string | null>(() => {
    try {
      return localStorage.getItem('vitalsync_legal_agreed_at');
    } catch {
      return null;
    }
  });

  const [showFirstTimeConsent, setShowFirstTimeConsent] = useState<boolean>(() => {
    try {
      const agreed = localStorage.getItem('vitalsync_legal_agreed');
      return agreed !== 'true';
    } catch {
      return true;
    }
  });

  // Legal Modal Viewer state
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState<LegalTabType>('privacy');

  // UI Navigation states: default to onboarding if not yet completed
  const [viewMode, setViewMode] = useState<'app' | 'onboarding'>(() => {
    try {
      const saved = localStorage.getItem('vitalsync_profile');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.onboardingCompleted) {
          return 'app';
        }
      }
      return 'onboarding';
    } catch {
      return 'onboarding';
    }
  });
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);

  // Sync state changes to local storage
  useEffect(() => {
    try {
      localStorage.setItem('vitalsync_profile', JSON.stringify(userProfile));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [userProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('vitalsync_protocols', JSON.stringify(protocols));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [protocols]);

  useEffect(() => {
    try {
      localStorage.setItem('vitalsync_meals', JSON.stringify(meals));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [meals]);

  useEffect(() => {
    try {
      localStorage.setItem('vitalsync_workout', JSON.stringify(workout));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [workout]);

  useEffect(() => {
    try {
      localStorage.setItem('vitalsync_consultations', JSON.stringify(consultations));
    } catch (e) {
      console.warn('LocalStorage save failed', e);
    }
  }, [consultations]);

  // Legal Acceptance Handler
  const handleAcceptLegal = () => {
    const timestamp = new Date().toISOString();
    setLegalAgreedAt(timestamp);
    setShowFirstTimeConsent(false);
    try {
      localStorage.setItem('vitalsync_legal_agreed', 'true');
      localStorage.setItem('vitalsync_legal_agreed_at', timestamp);
    } catch (e) {
      console.warn('LocalStorage legal consent save failed', e);
    }
    // Continue directly to the original welcome page where user info is requested
    if (!userProfile.onboardingCompleted) {
      setViewMode('onboarding');
    }
  };

  const handleOpenLegalModal = (tab: LegalTabType = 'privacy') => {
    setLegalModalTab(tab);
    setLegalModalOpen(true);
  };

  // Protocol toggle handler
  const handleToggleProtocol = (id: string) => {
    setProtocols((prev) =>
      prev.map((p) => (p.id === id ? { ...p, completed: !p.completed } : p))
    );
  };

  const handleAddProtocol = (
    title: string,
    category: 'hydration' | 'movement' | 'nutrition' | 'recovery'
  ) => {
    const newP: DailyProtocolItem = {
      id: `p-${Date.now()}`,
      title,
      description: 'Daily healthy habit and wellness routine.',
      category,
      completed: false,
      timeEstimate: '15 min',
    };
    setProtocols((prev) => [newP, ...prev]);
  };

  // Nutrition handlers
  const handleAddMeal = (newMeal: Omit<MealLogItem, 'id'>) => {
    const item: MealLogItem = {
      ...newMeal,
      id: `m-${Date.now()}`,
    };
    setMeals((prev) => [item, ...prev]);
  };

  const handleRemoveMeal = (id: string) => {
    setMeals((prev) => prev.filter((m) => m.id !== id));
  };

  // Workout handlers
  const handleToggleSet = (exerciseId: string, setIndex: number) => {
    setWorkout((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        const newSets = [...ex.sets];
        newSets[setIndex] = {
          ...newSets[setIndex],
          completed: !newSets[setIndex].completed,
        };
        return { ...ex, sets: newSets };
      }),
    }));
  };

  const handleUpdateSet = (
    exerciseId: string,
    setIndex: number,
    reps: number,
    weightKg: number
  ) => {
    setWorkout((prev) => ({
      ...prev,
      exercises: prev.exercises.map((ex) => {
        if (ex.id !== exerciseId) return ex;
        const newSets = [...ex.sets];
        newSets[setIndex] = {
          ...newSets[setIndex],
          reps,
          weightKg,
        };
        return { ...ex, sets: newSets };
      }),
    }));
  };

  const handleUpdateWeight = (newWeight: number) => {
    setUserProfile((prev) => ({
      ...prev,
      currentWeightKg: newWeight,
    }));
  };

  const handleResetData = () => {
    if (window.confirm('Reset all records and return to initial setup?')) {
      setUserProfile(INITIAL_USER_PROFILE);
      setProtocols(INITIAL_PROTOCOLS);
      setMeals(INITIAL_MEALS);
      setWorkout(INITIAL_WORKOUT);
      setConsultations([]);
      localStorage.clear();
      // Reset consent and onboarding state
      setLegalAgreedAt(null);
      setShowFirstTimeConsent(true);
      setViewMode('onboarding');
    }
  };

  // If user navigated to onboarding / welcome view
  if (viewMode === 'onboarding') {
    return (
      <>
        <OnboardingScreen
          userProfile={userProfile}
          onSave={(updated) => {
            const completedProfile = { ...updated, onboardingCompleted: true };
            setUserProfile(completedProfile);
            try {
              localStorage.setItem('vitalsync_profile', JSON.stringify(completedProfile));
            } catch (e) {
              console.warn(e);
            }
            setViewMode('app');
          }}
          onSkipToDashboard={() => {
            const completedProfile = { ...userProfile, onboardingCompleted: true };
            setUserProfile(completedProfile);
            try {
              localStorage.setItem('vitalsync_profile', JSON.stringify(completedProfile));
            } catch (e) {
              console.warn(e);
            }
            setViewMode('app');
          }}
          onOpenLegal={handleOpenLegalModal}
        />

        {/* Mandatory First-Time Legal & Medical Consent Dialog */}
        <FirstTimeConsentModal
          isOpen={showFirstTimeConsent}
          onAccept={handleAcceptLegal}
          onOpenPolicyDocument={(tab) => handleOpenLegalModal(tab)}
        />

        {/* Legal Viewer Modal */}
        <LegalModal
          isOpen={legalModalOpen}
          initialTab={legalModalTab}
          onClose={() => setLegalModalOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#2f3430] font-sans flex flex-col md:flex-row antialiased selection:bg-[#e4e1e6]">
      {/* Desktop Sidebar */}
      <div className="hidden md:block shrink-0">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
          }}
          onExportClick={() => setExportOpen(true)}
          onPrivacyClick={() => handleOpenLegalModal('privacy')}
          onOpenOnboarding={() => setViewMode('onboarding')}
        />
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#2f3430]/40 backdrop-blur-sm flex">
          <div className="w-64 bg-[#faf9f6] h-full p-4 flex flex-col justify-between">
            <Sidebar
              activeTab={activeTab}
              onSelectTab={(tab) => {
                setActiveTab(tab);
                setMobileMenuOpen(false);
              }}
              onExportClick={() => {
                setExportOpen(true);
                setMobileMenuOpen(false);
              }}
              onPrivacyClick={() => {
                handleOpenLegalModal('privacy');
                setMobileMenuOpen(false);
              }}
              onOpenOnboarding={() => {
                setViewMode('onboarding');
                setMobileMenuOpen(false);
              }}
            />
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Main Content Pane */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Glass-Header */}
        <Header
          userProfile={userProfile}
          activeTab={activeTab}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onOpenOnboarding={() => setViewMode('onboarding')}
          mobileMenuOpen={mobileMenuOpen}
        />

        {/* Screen Switcher Body */}
        <main className="flex-1 px-6 md:px-10 py-8 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardScreen
              userProfile={userProfile}
              protocols={protocols}
              meals={meals}
              workout={workout}
              onToggleProtocol={handleToggleProtocol}
              onAddProtocol={handleAddProtocol}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onUpdateWeight={handleUpdateWeight}
            />
          )}

          {activeTab === 'nutrition' && (
            <NutritionScreen
              userProfile={userProfile}
              meals={meals}
              onAddMeal={handleAddMeal}
              onRemoveMeal={handleRemoveMeal}
            />
          )}

          {activeTab === 'fitness' && (
            <FitnessScreen
              userProfile={userProfile}
              workout={workout}
              onToggleSet={handleToggleSet}
              onUpdateSet={handleUpdateSet}
              consultations={consultations}
              onSaveConsultation={(newC) => setConsultations((prev) => [newC, ...prev])}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsScreen
              userProfile={userProfile}
              onSaveProfile={(updated) => setUserProfile(updated)}
              onExportData={() => setExportOpen(true)}
              onResetData={handleResetData}
              onOpenLegal={handleOpenLegalModal}
              legalAgreedAt={legalAgreedAt}
              onReopenConsent={() => setShowFirstTimeConsent(true)}
            />
          )}
        </main>
      </div>

      {/* Mandatory First-Time Legal & Medical Consent Dialog */}
      <FirstTimeConsentModal
        isOpen={showFirstTimeConsent}
        onAccept={handleAcceptLegal}
        onOpenPolicyDocument={(tab) => handleOpenLegalModal(tab)}
      />

      {/* Comprehensive Legal Documents Viewer Modal */}
      <LegalModal
        isOpen={legalModalOpen}
        initialTab={legalModalTab}
        onClose={() => setLegalModalOpen(false)}
      />

      {/* Export Data Modal */}
      <ExportModal
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        userProfile={userProfile}
        protocols={protocols}
        meals={meals}
        workout={workout}
        consultations={consultations}
      />
    </div>
  );
}
