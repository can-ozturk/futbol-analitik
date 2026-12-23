import { motion } from 'framer-motion';
import { BarChart3, BrainCircuit, Flag, Sparkles } from 'lucide-react';
import type { TabId } from '../../types/dashboard';
import { formatTrInt } from '../../utils/formatters';

interface TopNavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  totalMatchesBadge: number;
  eraLabel: string;
}

const NAV_ITEMS: Array<{ id: TabId; label: string; icon: typeof BarChart3 }> = [
  { id: 'overview', label: 'Genel Bakış', icon: BarChart3 },
  { id: 'turkey', label: 'Türkiye & Takımlar', icon: Flag },
  { id: 'modeling', label: 'Modelleme & ML', icon: BrainCircuit },
];

export function TopNavbar({
  activeTab,
  onTabChange,
  totalMatchesBadge,
  eraLabel,
}: TopNavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#1E222E] bg-[#08090C]/85 backdrop-blur-md">
      <a
        href="#ana-icerik"
        className="visually-hidden focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#6366F1] focus:px-3.5 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Ana içeriğe geç
      </a>

      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6 lg:gap-8 min-w-0">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onTabChange('overview')}
            className="pressable flex items-center gap-2.5 shrink-0 rounded-lg py-1 text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#6366F1] to-[#4F46E5] shadow-[0_0_20px_rgba(99,102,241,0.35)] ring-1 ring-white/15">
              <Sparkles className="h-4 w-4 text-white" aria-hidden="true" />
            </span>
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#F8FAFC]">
              Futbol Analitik
            </span>
          </button>

          {/* Tabs */}
          <nav aria-label="Ana analiz sekmeleri" className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
            <div role="tablist" aria-label="Gösterge paneli sekmeleri" className="flex items-center gap-1 sm:gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`tab-${item.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${item.id}`}
                    onClick={() => onTabChange(item.id)}
                    className={`pressable relative flex h-14 items-center gap-2 px-3 text-[13px] font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#F8FAFC]'
                        : 'text-[#8B949E] hover:text-[#CBD5E1]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 transition-colors ${
                        isActive ? 'text-[#6E77FF]' : 'text-[#64748B]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="active-nav-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-[#6366F1] shadow-[0_0_10px_rgba(99,102,241,0.8)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>

        {/* Right Dataset Badge */}
        <div className="hidden md:flex items-center gap-2 rounded-full border border-[#1E222E] bg-[#11131A] px-3 py-1.5 text-[12px] text-[#94A3B8] shrink-0 tabular-nums">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" aria-hidden="true" />
          <span className="font-medium text-[#E2E8F0]">{eraLabel}</span>
          <span className="text-[#475569]">•</span>
          <span>{formatTrInt(totalMatchesBadge)} Maç</span>
        </div>
      </div>
    </header>
  );
}
