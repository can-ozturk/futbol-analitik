import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Eye,
  Filter,
  MousePointerClick,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type {
  ClickMode,
  CrossSelection,
  EraFilter,
  GlobalFilters,
  OutcomeFilter,
  TabId,
  TournamentFilter,
  VenueFilter,
} from '../../types/dashboard';
import { countActiveGlobalFilters } from '../../utils/filterEngine';

interface FilterBarProps {
  activeTab: TabId;
  subtitle: string;
  filters: GlobalFilters;
  crossSelection: CrossSelection | null;
  onUpdateFilters: (patch: Partial<GlobalFilters>) => void;
  onClearCrossSelection: () => void;
  onResetAll: () => void;
  onInspectCrossSelection?: () => void;
}

const TAB_TITLES: Record<TabId, string> = {
  overview: 'Genel Bakış',
  turkey: 'Türkiye & Takımlar',
  modeling: 'Modelleme & ML',
};

const ERA_OPTIONS: Array<{ id: EraFilter; label: string }> = [
  { id: 'all', label: 'Tümü' },
  { id: '1950+', label: '1950+' },
  { id: '1990+', label: '1990+' },
  { id: '2000+', label: '2000+' },
  { id: '2010+', label: '2010+' },
];

const VENUE_OPTIONS: Array<{ id: VenueFilter; label: string }> = [
  { id: 'home', label: 'İç Saha' },
  { id: 'neutral', label: 'Tarafsız Saha' },
];

const TOURNAMENT_OPTIONS: Array<{ id: TournamentFilter; label: string }> = [
  { id: 'official', label: 'Resmi Turnuva' },
  { id: 'friendly', label: 'Hazırlık (Friendly)' },
];

const OUTCOME_OPTIONS: Array<{ id: OutcomeFilter; label: string; dot: string }> = [
  { id: 'H', label: 'Ev Sahibi (H)', dot: '#10B981' },
  { id: 'D', label: 'Beraberlik (D)', dot: '#F59E0B' },
  { id: 'A', label: 'Deplasman (A)', dot: '#F43F5E' },
];

function toggleArrayItem<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function FilterBar({
  activeTab,
  subtitle,
  filters,
  crossSelection,
  onUpdateFilters,
  onClearCrossSelection,
  onResetAll,
  onInspectCrossSelection,
}: FilterBarProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const popoverButtonRef = useRef<HTMLButtonElement | null>(null);
  const popoverId = useId();

  const dropdownFilterCount =
    filters.venues.length + filters.tournaments.length + filters.outcomes.length;
  const totalActiveCount = countActiveGlobalFilters(filters, crossSelection);

  useEffect(() => {
    if (!popoverOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        popoverButtonRef.current &&
        !popoverButtonRef.current.contains(target)
      ) {
        setPopoverOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPopoverOpen(false);
        popoverButtonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [popoverOpen]);

  const setClickMode = (mode: ClickMode) => {
    onUpdateFilters({ clickMode: mode });
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-6 pb-4 sm:px-6 lg:px-8">
      {/* Row 1: Title + Subtitle + Utility Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <h1
            id="ana-icerik"
            tabIndex={-1}
            className="text-[26px] sm:text-[28px] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-tight outline-none"
          >
            {TAB_TITLES[activeTab]}
          </h1>
          <p className="mt-1 text-[13px] text-[#8B949E] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Right Utility Controls */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Click Mode Segmented Toggle */}
          <div
            role="group"
            aria-label="Grafik tıklama modu"
            className="inline-flex items-center rounded-lg border border-[#1E222E] bg-[#11131A] p-0.5 text-[12px]"
          >
            <span className="hidden xl:inline-flex items-center px-2.5 text-[11px] font-medium text-[#64748B]">
              Tıklama Modu:
            </span>
            <button
              type="button"
              onClick={() => setClickMode('cross-filter')}
              aria-pressed={filters.clickMode === 'cross-filter'}
              className={`pressable relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                filters.clickMode === 'cross-filter'
                  ? 'text-[#F8FAFC]'
                  : 'text-[#8B949E] hover:text-[#CBD5E1]'
              }`}
            >
              {filters.clickMode === 'cross-filter' && (
                <motion.span
                  layoutId="click-mode-bg"
                  transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  className="absolute inset-0 rounded-md border border-[#6366F1]/60 bg-[#1D2238]"
                />
              )}
              <MousePointerClick className="relative z-10 h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
              <span className="relative z-10">Çapraz Filtre</span>
            </button>

            <button
              type="button"
              onClick={() => setClickMode('direct-inspect')}
              aria-pressed={filters.clickMode === 'direct-inspect'}
              className={`pressable relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
                filters.clickMode === 'direct-inspect'
                  ? 'text-[#F8FAFC]'
                  : 'text-[#8B949E] hover:text-[#CBD5E1]'
              }`}
            >
              {filters.clickMode === 'direct-inspect' && (
                <motion.span
                  layoutId="click-mode-bg"
                  transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  className="absolute inset-0 rounded-md border border-[#6366F1]/60 bg-[#1D2238]"
                />
              )}
              <Eye className="relative z-10 h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
              <span className="relative z-10">Direkt İncele</span>
            </button>
          </div>

          {/* Active Filter Status Pill (İnceleme İpucu) */}
          <div
            className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[12px] font-medium tabular-nums transition-colors ${
              totalActiveCount > 0
                ? 'border-[#6366F1]/40 bg-[#1D2238]/70 text-[#C7D2FE]'
                : 'border-[#1E222E] bg-[#11131A] text-[#8B949E]'
            }`}
            title="Grafik dilimlerine tıklayarak anlık çapraz filtreleme yapabilir veya İncele panelini açabilirsiniz"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6E77FF]" aria-hidden="true" />
            <span>
              İnceleme İpucu:{' '}
              <strong className="font-semibold text-[#F8FAFC]">
                {totalActiveCount === 0 ? 'Filtre yok' : `${totalActiveCount} aktif filtre`}
              </strong>
            </span>
          </div>

          {/* Reset Button */}
          <button
            type="button"
            onClick={onResetAll}
            disabled={totalActiveCount === 0}
            className="pressable inline-flex items-center gap-1.5 rounded-lg border border-[#1E222E] bg-[#181C26] px-3 py-1.5 text-[12px] font-medium text-[#E2E8F0] hover:border-[#2E3446] hover:bg-[#1F2433] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sıfırla</span>
          </button>
        </div>
      </div>

      {/* Row 2: Global Filter Control Strip */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Segmented Era Selector */}
          <div
            role="group"
            aria-label="Dönem filtresi"
            className="inline-flex items-center rounded-lg border border-[#1E222E] bg-[#11131A] p-0.5"
          >
            {ERA_OPTIONS.map((era) => {
              const isActive = filters.era === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => onUpdateFilters({ era: era.id })}
                  aria-pressed={isActive}
                  className={`pressable relative rounded-md px-3 py-1.5 text-[12.5px] font-medium tabular-nums transition-colors ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="era-pill-active"
                      transition={{ type: 'spring', stiffness: 480, damping: 35 }}
                      className="absolute inset-0 rounded-md border border-[#6366F1] bg-[#1D2238]"
                    />
                  )}
                  <span className="relative z-10">{era.label}</span>
                </button>
              );
            })}
          </div>

          {/* Filtreler Popover Trigger & Dropdown */}
          <div className="relative">
            <button
              ref={popoverButtonRef}
              type="button"
              aria-expanded={popoverOpen}
              aria-controls={popoverId}
              onClick={() => setPopoverOpen((prev) => !prev)}
              className={`pressable inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                popoverOpen || dropdownFilterCount > 0
                  ? 'border-[#6366F1] bg-[#1D2238] text-[#F8FAFC]'
                  : 'border-[#1E222E] bg-[#181C26] text-[#CBD5E1] hover:border-[#2E3446]'
              }`}
            >
              <Filter className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
              <span>Filtreler</span>
              {dropdownFilterCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#6366F1] px-1 text-[10.5px] font-semibold text-white tabular-nums">
                  {dropdownFilterCount}
                </span>
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#8B949E] transition-transform duration-200 ${
                  popoverOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {popoverOpen && (
                <motion.div
                  ref={popoverRef}
                  id={popoverId}
                  initial={{ opacity: 0, scale: 0.96, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -4 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'top left' }}
                  className="obsidian-glass absolute left-0 top-[calc(100%+8px)] z-50 w-[320px] sm:w-[376px] rounded-xl p-4"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                    <span className="text-[13px] font-semibold text-[#F8FAFC]">
                      Gelişmiş Veri Filtreleri
                    </span>
                    {dropdownFilterCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateFilters({ venues: [], tournaments: [], outcomes: [] })
                        }
                        className="text-[11.5px] font-medium text-[#818CF8] hover:text-[#A5B4FC]"
                      >
                        Seçimleri Temizle
                      </button>
                    )}
                  </div>

                  <div className="mt-3.5 space-y-4">
                    {/* Venue Group */}
                    <div>
                      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B949E]">
                        Saha Durumu
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {VENUE_OPTIONS.map((opt) => {
                          const active = filters.venues.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                onUpdateFilters({
                                  venues: toggleArrayItem(filters.venues, opt.id),
                                })
                              }
                              className={`pressable rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                                active
                                  ? 'border-[#6366F1] bg-[#1D2238] text-[#F8FAFC]'
                                  : 'border-[#252A3A] bg-[#181C26] text-[#94A3B8] hover:border-[#363E54] hover:text-[#E2E8F0]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tournament Group */}
                    <div>
                      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B949E]">
                        Turnuva Tipi
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {TOURNAMENT_OPTIONS.map((opt) => {
                          const active = filters.tournaments.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                onUpdateFilters({
                                  tournaments: toggleArrayItem(filters.tournaments, opt.id),
                                })
                              }
                              className={`pressable rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                                active
                                  ? 'border-[#6366F1] bg-[#1D2238] text-[#F8FAFC]'
                                  : 'border-[#252A3A] bg-[#181C26] text-[#94A3B8] hover:border-[#363E54] hover:text-[#E2E8F0]'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Outcome Group */}
                    <div>
                      <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8B949E]">
                        Maç Sonucu
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {OUTCOME_OPTIONS.map((opt) => {
                          const active = filters.outcomes.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                onUpdateFilters({
                                  outcomes: toggleArrayItem(filters.outcomes, opt.id),
                                })
                              }
                              className={`pressable inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium transition-colors ${
                                active
                                  ? 'border-[#6366F1] bg-[#1D2238] text-[#F8FAFC]'
                                  : 'border-[#252A3A] bg-[#181C26] text-[#94A3B8] hover:border-[#363E54] hover:text-[#E2E8F0]'
                              }`}
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: opt.dot }}
                                aria-hidden="true"
                              />
                              <span>{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-white/[0.07] pt-3 text-[11.5px] text-[#8B949E]">
                    Seçilen filtreler tüm grafik ve KPI kartlarını anlık günceller.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Dönüm Noktaları (Annotations) Toggle Switch */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            role="switch"
            aria-checked={filters.showAnnotations}
            onClick={() => onUpdateFilters({ showAnnotations: !filters.showAnnotations })}
            className="pressable inline-flex items-center gap-2.5 rounded-lg border border-[#1E222E] bg-[#11131A] px-3 py-1.5 text-[12.5px] font-medium text-[#CBD5E1] hover:border-[#2E3446]"
          >
            <span
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                filters.showAnnotations ? 'bg-[#6366F1]' : 'bg-[#252B3B]'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-white shadow transition-transform duration-200 ${
                  filters.showAnnotations ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
            <span>Dönüm Noktaları</span>
          </button>
        </div>
      </div>

      {/* Row 3: Animated Active Selection & Removable Filter Chip Strip */}
      <AnimatePresence>
        {(crossSelection || dropdownFilterCount > 0 || filters.era !== 'all') && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 flex flex-wrap items-center gap-2"
          >
            <span className="text-[11.5px] font-medium text-[#64748B]">Aktif Seçimler:</span>

            {filters.era !== 'all' && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ era: 'all' })}
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#6366F1]/45 bg-[#1D2238] px-2.5 py-0.5 text-[11.5px] font-medium text-[#E0E7FF] hover:border-[#818CF8]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Dönem: {filters.era}</span>
              </button>
            )}

            {filters.venues.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() =>
                  onUpdateFilters({ venues: filters.venues.filter((x) => x !== v) })
                }
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/45 bg-[#06B6D4]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[#67E8F9] hover:border-[#22D3EE]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>{v === 'home' ? 'İç Saha' : 'Tarafsız Saha'}</span>
              </button>
            ))}

            {filters.tournaments.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    tournaments: filters.tournaments.filter((x) => x !== t),
                  })
                }
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/45 bg-[#8B5CF6]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[#DDD6FE] hover:border-[#A78BFA]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>{t === 'official' ? 'Resmi Turnuva' : 'Hazırlık (Friendly)'}</span>
              </button>
            ))}

            {filters.outcomes.map((o) => (
              <button
                key={o}
                type="button"
                onClick={() =>
                  onUpdateFilters({
                    outcomes: filters.outcomes.filter((x) => x !== o),
                  })
                }
                className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/12 px-2.5 py-0.5 text-[11.5px] font-medium text-[#6EE7B7] hover:border-[#34D399]"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>
                  {o === 'H' ? 'Ev Sahibi (H)' : o === 'D' ? 'Beraberlik (D)' : 'Deplasman (A)'}
                </span>
              </button>
            ))}

            {crossSelection && (
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onClearCrossSelection}
                  style={{
                    borderColor: `${crossSelection.color}70`,
                    backgroundColor: `${crossSelection.color}1C`,
                  }}
                  className="pressable inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium text-[#F8FAFC]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>{crossSelection.label}</span>
                </button>

                {onInspectCrossSelection && (
                  <button
                    type="button"
                    onClick={onInspectCrossSelection}
                    className="pressable inline-flex items-center gap-1.5 rounded-full border border-[#6366F1] bg-[#6366F1]/20 px-3 py-0.5 text-[11.5px] font-semibold text-[#C7D2FE] hover:bg-[#6366F1]/30"
                  >
                    <span>Bu Bölümü Detaylı İncele</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
