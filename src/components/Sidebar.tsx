import React from 'react';
import { LayoutGrid, Utensils, Dumbbell, Settings, Download, ShieldCheck, Sparkles } from 'lucide-react';

export type NavTab = 'dashboard' | 'fitness' | 'nutrition' | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onExportClick: () => void;
  onPrivacyClick: () => void;
  onOpenOnboarding: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onExportClick,
  onPrivacyClick,
  onOpenOnboarding,
}) => {
  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }> }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'fitness', label: 'Fitness & Form', icon: Dumbbell },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#f4f4f0] md:bg-[#faf9f6] flex flex-col justify-between h-screen border-r border-[#afb3ae]/15 p-6 select-none shrink-0 sticky top-0">
      {/* Brand Header */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div
            onClick={() => onSelectTab('dashboard')}
            className="cursor-pointer font-serif text-2xl text-[#292524] tracking-tight font-normal hover:opacity-80 transition-opacity"
          >
            VitalSync
          </div>
          <button
            onClick={onOpenOnboarding}
            title="Review Onboarding"
            className="text-[11px] font-sans text-[#777c77] hover:text-[#2f3430] p-1 rounded hover:bg-[#edeeea] transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#777c77]" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left ${
                  isActive
                    ? 'bg-[#e4e1e6] text-[#2f3430] font-semibold'
                    : 'text-[#635e59] hover:bg-[#edeeea] hover:text-[#2f3430]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#2f3430]' : 'text-[#777c77]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Area */}
      <div className="space-y-6 pt-6 border-t border-[#afb3ae]/15">
        <button
          type="button"
          onClick={onExportClick}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-[#f4f4f0] border border-[#afb3ae]/30 hover:border-[#afb3ae]/60 text-[#2f3430] text-xs font-medium rounded-xl hover:bg-[#ffffff] transition-all scale-98-tactile-press"
        >
          <Download className="w-3.5 h-3.5 text-[#5f5e61]" />
          <span>Export Data</span>
        </button>

        <div className="flex items-center justify-between text-[10px] text-[#777c77] tracking-widest uppercase font-sans">
          <button
            type="button"
            onClick={onPrivacyClick}
            className="hover:text-[#2f3430] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ShieldCheck className="w-3 h-3 text-[#777c77]" />
            <span>PRIVACY</span>
          </button>
          <span className="text-[#afb3ae]">v2.4</span>
        </div>
      </div>
    </aside>
  );
};
