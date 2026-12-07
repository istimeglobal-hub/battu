import React from 'react';
import { Compass, CalendarDays, Coins } from 'lucide-react';
import { SupportedLang, t } from '../utils/i18n.ts';

interface MobileBottomNavProps {
  activeTab: 'bazi' | 'calendar' | 'iching';
  setActiveTab: (tab: 'bazi' | 'calendar' | 'iching') => void;
  currentLang?: SupportedLang;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  currentLang = 'vi'
}) => {
  const tabs = [
    {
      id: 'bazi' as const,
      label: t('nav_bazi', currentLang),
      subLabel: t('nav_11_topics', currentLang),
      icon: Compass,
      activeColor: 'text-[#991B1B]',
      activeBg: 'bg-[#991B1B]/10',
      activeIndicator: 'bg-[#991B1B]'
    },
    {
      id: 'calendar' as const,
      label: t('nav_calendar', currentLang),
      subLabel: t('nav_ngoc_hap', currentLang),
      icon: CalendarDays,
      activeColor: 'text-[#B45309]',
      activeBg: 'bg-[#B45309]/10',
      activeIndicator: 'bg-[#B45309]'
    },
    {
      id: 'iching' as const,
      label: t('nav_iching', currentLang),
      subLabel: t('nav_gieo_que', currentLang),
      icon: Coins,
      activeColor: 'text-[#991B1B]',
      activeBg: 'bg-[#991B1B]/10',
      activeIndicator: 'bg-[#991B1B]'
    }
  ];

  return (
    <nav
      aria-label="Điều hướng di động"
      className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E7DEC8] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-3 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                // Haptic feedback if supported
                if ('vibrate' in navigator) {
                  try {
                    navigator.vibrate(10);
                  } catch {}
                }
              }}
              className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-sm transition-all cursor-pointer select-none active:scale-95 ${
                isActive ? 'text-[#1C1917]' : 'text-[#78716C] hover:text-[#1C1917]'
              }`}
            >
              {/* Active Pill Indicator on Top */}
              {isActive && (
                <span
                  className={`absolute top-0 w-8 h-0.5 rounded-full ${tab.activeIndicator}`}
                />
              )}

              {/* Icon Container with subtle background when active */}
              <div
                className={`w-9 h-7 rounded-sm flex items-center justify-center transition-transform ${
                  isActive ? `${tab.activeBg} scale-105` : ''
                }`}
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? tab.activeColor : 'text-[#78716C]'
                  }`}
                  strokeWidth={isActive ? 2.3 : 1.8}
                />
              </div>

              {/* Label */}
              <span
                className={`text-[11px] font-medium leading-tight mt-0.5 ${
                  isActive ? 'font-bold text-[#1C1917]' : 'text-[#78716C]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
