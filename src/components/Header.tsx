import React from 'react';
import { UserProfile } from '../types';
import { Calendar, Heart, Menu, X, Sparkles, BookOpen } from 'lucide-react';
import { NavTab } from './Sidebar';

interface HeaderProps {
  userProfile: UserProfile;
  activeTab: NavTab;
  onOpenMobileMenu?: () => void;
  onOpenOnboarding: () => void;
  mobileMenuOpen?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  userProfile,
  activeTab,
  onOpenMobileMenu,
  onOpenOnboarding,
  mobileMenuOpen,
}) => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const tabTitles: Record<NavTab, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Daily Overview',
      subtitle: userProfile.fullName ? `Today's wellness tracking for ${userProfile.fullName}` : "Today's wellness tracking & daily progress",
    },
    nutrition: {
      title: 'Nutrition',
      subtitle: 'Calorie and macronutrient tracking',
    },
    fitness: {
      title: 'Fitness & Form',
      subtitle: 'Workouts, exercise logging, and mirror physique analysis',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Personal profile, equipment inventory, and data preferences',
    },
  };

  const currentInfo = tabTitles[activeTab];

  return (
    <header className="sticky top-0 z-30 glass-header flex items-center justify-between px-6 md:px-10 h-20 w-full border-b border-[#afb3ae]/10">
      {/* Title / Breadcrumb */}
      <div className="flex items-center gap-4">
        {onOpenMobileMenu && (
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-lg bg-[#f4f4f0] text-[#2f3430] hover:bg-[#edeeea] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        )}
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-serif text-2xl md:text-3xl text-[#2f3430] font-normal tracking-tight">
              {currentInfo.title}
            </h1>
          </div>
          <p className="text-xs md:text-sm text-[#635e59] hidden sm:block">
            {currentInfo.subtitle}
          </p>
        </div>
      </div>

      {/* Right controls: Date, Readiness, User pill */}
      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#f4f4f0] text-xs text-[#55514c] font-medium">
          <Calendar className="w-3.5 h-3.5 text-[#777c77]" />
          <span>{currentDate}</span>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#e8e1db] text-xs text-[#423f3a] font-medium">
          <Heart className="w-3.5 h-3.5 text-[#5f5e61] fill-[#5f5e61]" />
          <span>Readiness: <strong className="font-semibold text-[#2f3430]">92%</strong></span>
        </div>

        <button
          onClick={onOpenOnboarding}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#e4e1e6] hover:bg-[#d6d3d7] transition-all text-xs font-medium text-[#2f3430] scale-98-tactile-press"
          title="Review Profile"
        >
          <div className="w-6 h-6 rounded-full bg-[#5f5e61] text-[#faf7fb] flex items-center justify-center text-xs font-semibold uppercase">
            {userProfile.fullName?.trim() ? userProfile.fullName.trim().charAt(0) : 'U'}
          </div>
          <span className="hidden md:inline font-sans">{userProfile.fullName?.trim() ? userProfile.fullName.trim().split(' ')[0] : 'Profile'}</span>
          <Sparkles className="w-3.5 h-3.5 text-[#5f5e61]" />
        </button>
      </div>
    </header>
  );
};
