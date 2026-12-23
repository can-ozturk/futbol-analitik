import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { FOOTBALL_DATA } from './data/footballData';
import type {
  CrossSelection,
  GlobalFilters,
  GoalPeriodKey,
  InspectorPayload,
  OutcomeFilter,
  TabId,
  VenueFilter,
} from './types/dashboard';
import {
  buildFilterSubtitle,
  computeFilteredOverview,
  DEFAULT_FILTERS,
  ERA_RANGE_LABEL,
} from './utils/filterEngine';
import {
  buildDecadeInspector,
  buildFeatureInspector,
  buildPeriodInspector,
  buildTurkeyOpponentInspector,
  buildVenueOutcomeInspector,
} from './utils/inspectorBuilders';
import { TopNavbar } from './components/layout/TopNavbar';
import { FilterBar } from './components/layout/FilterBar';
import { ChartInspectorDrawer } from './components/inspector/ChartInspectorDrawer';
import { OverviewTab } from './components/tabs/OverviewTab';
import { TurkeyTab } from './components/tabs/TurkeyTab';
import { ModelingTab } from './components/tabs/ModelingTab';

const PAGE_TITLES: Record<TabId, string> = {
  overview: 'Genel Bakış | Futbol Analitik — 1872–2026 Uluslararası Maç Analizi',
  turkey: 'Türkiye & Takımlar | Futbol Analitik — A Milli Takım Performansı',
  modeling: 'Modelleme & ML | Futbol Analitik — LightGBM & Logistic Regression',
};

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [filters, setFilters] = useState<GlobalFilters>(DEFAULT_FILTERS);
  const [crossSelection, setCrossSelection] = useState<CrossSelection | null>(null);
  const [inspectorPayload, setInspectorPayload] = useState<InspectorPayload | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[activeTab];
  }, [activeTab]);

  const overviewSnapshot = useMemo(
    () => computeFilteredOverview(filters, crossSelection),
    [filters, crossSelection]
  );

  const subtitle = useMemo(() => {
    if (activeTab === 'modeling') {
      return 'Modern Dönem (1950–2026) • 37.405 eğitim / 9.352 kronolojik test maçı üzerinde LightGBM ve Logistic Regression karşılaştırması';
    }
    if (activeTab === 'turkey') {
      return `Türkiye A Milli Futbol Takımı • ${ERA_RANGE_LABEL[filters.era]} dönemi ikili rekabet ve tarihsel performans incelemesi`;
    }
    return buildFilterSubtitle(filters, crossSelection);
  }, [activeTab, filters, crossSelection]);

  const handleUpdateFilters = useCallback((patch: Partial<GlobalFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleResetAll = useCallback(() => {
    setFilters((prev) => ({
      ...DEFAULT_FILTERS,
      showAnnotations: prev.showAnnotations,
      clickMode: prev.clickMode,
    }));
    setCrossSelection(null);
  }, []);

  const handleTabChange = useCallback((tab: TabId) => {
    setActiveTab(tab);
    setCrossSelection(null);
  }, []);

  const handleInspectActiveCrossSelection = useCallback(() => {
    if (!crossSelection) return;
    switch (crossSelection.type) {
      case 'decade': {
        const row = overviewSnapshot.decades.find(
          (d) => d.label === crossSelection.value
        );
        if (row) setInspectorPayload(buildDecadeInspector(row, overviewSnapshot));
        break;
      }
      case 'venue':
        setInspectorPayload(
          buildVenueOutcomeInspector(
            crossSelection.value as VenueFilter,
            null,
            overviewSnapshot
          )
        );
        break;
      case 'outcome':
        setInspectorPayload(
          buildVenueOutcomeInspector(
            'home',
            crossSelection.value as OutcomeFilter,
            overviewSnapshot
          )
        );
        break;
      case 'period':
        setInspectorPayload(
          buildPeriodInspector(
            crossSelection.value as GoalPeriodKey,
            overviewSnapshot
          )
        );
        break;
      case 'opponent': {
        const op = FOOTBALL_DATA.turkey.opponents.find(
          (o) => o.opponent === crossSelection.value
        );
        if (op) setInspectorPayload(buildTurkeyOpponentInspector(op));
        break;
      }
      case 'feature': {
        const feat = FOOTBALL_DATA.modeling.features.find(
          (f) => f.columnName === crossSelection.value
        );
        if (feat) setInspectorPayload(buildFeatureInspector(feat));
        break;
      }
      default:
        break;
    }
  }, [crossSelection, overviewSnapshot]);

  const handleApplyFromInspector = useCallback(
    (action: NonNullable<InspectorPayload['applyFilterAction']>) => {
      if (Object.keys(action.patch).length > 0) {
        setFilters((prev) => ({ ...prev, ...action.patch }));
      }
      if (action.crossSelection !== undefined) {
        setCrossSelection(action.crossSelection);
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        inert={inspectorPayload ? true : undefined}
        className="min-h-dvh bg-[#08090C] text-[#F8FAFC] flex flex-col"
      >
        <TopNavbar
          activeTab={activeTab}
          onTabChange={handleTabChange}
          totalMatchesBadge={overviewSnapshot.totalMatches}
          eraLabel={ERA_RANGE_LABEL[filters.era]}
        />

        <FilterBar
          activeTab={activeTab}
          subtitle={subtitle}
          filters={filters}
          crossSelection={crossSelection}
          onUpdateFilters={handleUpdateFilters}
          onClearCrossSelection={() => setCrossSelection(null)}
          onResetAll={handleResetAll}
          onInspectCrossSelection={
            crossSelection ? handleInspectActiveCrossSelection : undefined
          }
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-12 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {activeTab === 'overview' && (
                <OverviewTab
                  filters={filters}
                  crossSelection={crossSelection}
                  onSelectCross={setCrossSelection}
                  onOpenInspector={setInspectorPayload}
                />
              )}
              {activeTab === 'turkey' && (
                <TurkeyTab
                  filters={filters}
                  crossSelection={crossSelection}
                  onSelectCross={setCrossSelection}
                  onOpenInspector={setInspectorPayload}
                />
              )}
              {activeTab === 'modeling' && (
                <ModelingTab
                  filters={filters}
                  crossSelection={crossSelection}
                  onSelectCross={setCrossSelection}
                  onOpenInspector={setInspectorPayload}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-[#1E222E] bg-[#0A0C11] py-4">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 text-[11.5px] text-[#64748B] sm:flex-row sm:px-6 lg:px-8">
            <span>
              Futbol Analitik • Kaggle Uluslararası Futbol Sonuçları (1872–2026) Analiz Raporu
            </span>
            <span className="tabular-nums">
              50.093 Maç • 47.914 Gol Kaydı • 734 Penaltı Serisi • %100 İstemci Taraflı
            </span>
          </div>
        </footer>
      </div>

      <ChartInspectorDrawer
        payload={inspectorPayload}
        onClose={() => setInspectorPayload(null)}
        onApplyFilter={handleApplyFromInspector}
      />
    </MotionConfig>
  );
}

export default App;
