import { useId, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, Maximize2, Search, X } from 'lucide-react';
import type { EChartsCoreOption, ECElementEvent } from 'echarts';
import { FOOTBALL_DATA } from '../../data/footballData';
import type {
  CrossSelection,
  GlobalFilters,
  InspectorPayload,
  RivalryStatus,
  TurkeyOpponentItem,
} from '../../types/dashboard';
import { computeFilteredTurkey } from '../../utils/filterEngine';
import { buildTurkeyOpponentInspector } from '../../utils/inspectorBuilders';
import { formatTrInt, formatTrPercent } from '../../utils/formatters';
import { ChartCard } from '../common/ChartCard';
import { DARK_TOOLTIP_BASE, EChart } from '../common/EChart';
import { KpiSparklineCard } from '../common/KpiSparklineCard';

interface TurkeyTabProps {
  filters: GlobalFilters;
  crossSelection: CrossSelection | null;
  onSelectCross: (sel: CrossSelection | null) => void;
  onOpenInspector: (payload: InspectorPayload) => void;
}

type StatusFilter = 'all' | RivalryStatus;
type SortKey = 'totalMatches' | 'wins' | 'draws' | 'losses' | 'winRate' | 'opponent';

const STATUS_PILLS: Array<{ id: StatusFilter; label: string }> = [
  { id: 'all', label: 'Tümü' },
  { id: 'Üstün', label: 'Galibiyet Üstünlüğü' },
  { id: 'Dengeli', label: 'Dengeli' },
  { id: 'Geride', label: 'Mağlubiyet Üstünlüğü' },
];

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.34,
      delay: Math.min(i * 0.045, 0.24),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function MiniFormSparkline({ form }: { form: number[] }) {
  const width = 64;
  const height = 20;
  const step = form.length > 1 ? width / (form.length - 1) : width;
  const points = form
    .map((v, i) => {
      const x = i * step;
      const y = v === 2 ? 3 : v === 1 ? 10 : 17;
      return `${x},${y}`;
    })
    .join(' ');

  const last = form[form.length - 1] ?? 1;
  const stroke = last === 2 ? '#10B981' : last === 1 ? '#F59E0B' : '#F43F5E';

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
      {form.map((v, i) => (
        <circle
          key={i}
          cx={i * step}
          cy={v === 2 ? 3 : v === 1 ? 10 : 17}
          r={2}
          fill={v === 2 ? '#10B981' : v === 1 ? '#F59E0B' : '#F43F5E'}
        />
      ))}
    </svg>
  );
}

export function TurkeyTab({
  filters,
  crossSelection,
  onSelectCross,
  onOpenInspector,
}: TurkeyTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [chartView, setChartView] = useState<'bar' | 'bubble'>('bar');
  const [sortKey, setSortKey] = useState<SortKey>('totalMatches');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const searchInputId = useId();

  const turkeyData = useMemo(() => computeFilteredTurkey(filters), [filters]);

  const filteredOpponents = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return turkeyData.opponents.filter((op) => {
      if (statusFilter !== 'all' && op.status !== statusFilter) return false;
      if (q && !op.opponent.toLocaleLowerCase('tr-TR').includes(q)) return false;
      return true;
    });
  }, [turkeyData.opponents, searchQuery, statusFilter]);

  const top10Opponents = useMemo(
    () => filteredOpponents.slice(0, 10),
    [filteredOpponents]
  );

  const sortedTableOpponents = useMemo(() => {
    const copy = [...filteredOpponents];
    copy.sort((a, b) => {
      const mult = sortDir === 'asc' ? 1 : -1;
      if (sortKey === 'opponent') {
        return a.opponent.localeCompare(b.opponent, 'tr-TR') * mult;
      }
      return (a[sortKey] - b[sortKey]) * mult;
    });
    return copy;
  }, [filteredOpponents, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'desc' ? 'asc' : 'desc'));
    } else {
      setSortKey(key);
      setSortDir(key === 'opponent' ? 'asc' : 'desc');
    }
  };

  const selectedOpponentName =
    crossSelection?.type === 'opponent' ? crossSelection.value : null;

  const handleOpponentInteract = (op: TurkeyOpponentItem) => {
    const sel: CrossSelection = {
      type: 'opponent',
      value: op.opponent,
      label: `Rakip: ${op.opponent}`,
      color: op.status === 'Üstün' ? '#10B981' : op.status === 'Dengeli' ? '#F59E0B' : '#F43F5E',
    };
    if (filters.clickMode === 'direct-inspect') {
      onSelectCross(sel);
      onOpenInspector(buildTurkeyOpponentInspector(op));
      return;
    }
    const isSame = selectedOpponentName === op.opponent;
    onSelectCross(isSame ? null : sel);
  };

  // --- CHART: Grouped Bar OR Bubble Analysis ---
  const mainChartOption = useMemo<EChartsCoreOption>(() => {
    if (chartView === 'bar') {
      const names = top10Opponents.map((o) => o.opponent);

      return {
        tooltip: {
          ...DARK_TOOLTIP_BASE,
          trigger: 'axis',
          axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.08)' } },
          formatter: (params: unknown) => {
            const arr = Array.isArray(params) ? params : [params];
            const idx = (arr[0] as { dataIndex?: number })?.dataIndex ?? 0;
            const op = top10Opponents[idx];
            if (!op) return '';
            return `
              <div style="font-weight:600;color:#F8FAFC;margin-bottom:6px;">Türkiye vs. ${op.opponent} <span style="color:#8B949E;font-weight:400;">(${op.totalMatches} maç)</span></div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;"><span style="color:#34D399;">● Galibiyet</span><strong style="font-variant-numeric:tabular-nums;">${op.wins}</strong></div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:2px;"><span style="color:#FBBF24;">● Beraberlik</span><strong style="font-variant-numeric:tabular-nums;">${op.draws}</strong></div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:2px;"><span style="color:#FB7185;">● Mağlubiyet</span><strong style="font-variant-numeric:tabular-nums;">${op.losses}</strong></div>
              <div style="margin-top:6px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.08);font-size:11.5px;color:#A5B4FC;">
                Galibiyet Oranı: <strong>${formatTrPercent(op.winRate, 1)}</strong> • Gol: ${op.goalsFor}–${op.goalsAgainst}
              </div>
            `;
          },
        },
        legend: {
          top: 0,
          left: 0,
          itemWidth: 10,
          itemHeight: 10,
          icon: 'roundRect',
          textStyle: { color: '#94A3B8', fontSize: 11.5 },
        },
        grid: { left: 10, right: 20, top: 36, bottom: 16, containLabel: true },
        xAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
          axisLabel: { color: '#8B949E', fontSize: 11 },
        },
        yAxis: {
          type: 'category',
          inverse: true,
          data: names,
          axisLine: { lineStyle: { color: '#1E222E' } },
          axisTick: { show: false },
          axisLabel: { color: '#E2E8F0', fontSize: 11.5, fontWeight: 500 },
        },
        series: [
          {
            name: 'Galibiyet',
            type: 'bar',
            stack: 'h2h',
            barMaxWidth: 20,
            universalTransition: true,
            data: top10Opponents.map((o) => ({
              value: o.wins,
              itemStyle: {
                color: '#10B981',
                borderRadius: [4, 0, 0, 4],
                opacity:
                  selectedOpponentName && selectedOpponentName !== o.opponent ? 0.35 : 1,
              },
            })),
          },
          {
            name: 'Beraberlik',
            type: 'bar',
            stack: 'h2h',
            barMaxWidth: 20,
            universalTransition: true,
            data: top10Opponents.map((o) => ({
              value: o.draws,
              itemStyle: {
                color: '#F59E0B',
                opacity:
                  selectedOpponentName && selectedOpponentName !== o.opponent ? 0.35 : 1,
              },
            })),
          },
          {
            name: 'Mağlubiyet',
            type: 'bar',
            stack: 'h2h',
            barMaxWidth: 20,
            universalTransition: true,
            data: top10Opponents.map((o) => ({
              value: o.losses,
              itemStyle: {
                color: '#F43F5E',
                borderRadius: [0, 4, 4, 0],
                opacity:
                  selectedOpponentName && selectedOpponentName !== o.opponent ? 0.35 : 1,
              },
            })),
          },
        ],
      };
    }

    // Bubble Scatter Plot: X = Total Matches, Y = Turkey Win Rate %, Size = Total Goals, Color = Rivalry Status
    const statusColor: Record<RivalryStatus, string> = {
      Üstün: '#10B981',
      Dengeli: '#F59E0B',
      Geride: '#F43F5E',
    };

    const grouped: Record<RivalryStatus, TurkeyOpponentItem[]> = {
      Üstün: filteredOpponents.filter((o) => o.status === 'Üstün'),
      Dengeli: filteredOpponents.filter((o) => o.status === 'Dengeli'),
      Geride: filteredOpponents.filter((o) => o.status === 'Geride'),
    };

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'item',
        formatter: (params: unknown) => {
          const p = params as { data?: { op?: TurkeyOpponentItem } };
          const op = p.data?.op;
          if (!op) return '';
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:5px;">Türkiye vs. ${op.opponent}</div>
            <div style="color:#CBD5E1;font-size:12px;">Toplam Maç: <strong>${op.totalMatches}</strong> • Galibiyet: <strong style="color:#34D399;">${formatTrPercent(op.winRate, 1)}</strong></div>
            <div style="color:#94A3B8;font-size:11.5px;margin-top:3px;">Toplam Gol: ${op.goalsFor + op.goalsAgainst} (${op.goalsFor} atılan / ${op.goalsAgainst} yenilen)</div>
            <div style="color:#A5B4FC;font-size:11px;margin-top:4px;">Durum: ${op.status} • İncelemek için tıklayın</div>
          `;
        },
      },
      legend: {
        top: 0,
        left: 0,
        itemWidth: 10,
        itemHeight: 10,
        icon: 'circle',
        textStyle: { color: '#94A3B8', fontSize: 11.5 },
      },
      grid: { left: 16, right: 24, top: 40, bottom: 34, containLabel: true },
      xAxis: {
        type: 'value',
        name: 'Toplam Maç Sayısı',
        nameLocation: 'middle',
        nameGap: 24,
        nameTextStyle: { color: '#64748B', fontSize: 11 },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: { color: '#8B949E', fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: 'Galibiyet Oranı (%)',
        nameTextStyle: { color: '#64748B', fontSize: 11 },
        max: 80,
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (v: number) => `%${v}`,
        },
      },
      series: (['Üstün', 'Dengeli', 'Geride'] as RivalryStatus[]).map((status) => ({
        name: status,
        type: 'scatter',
        universalTransition: true,
        symbolSize: (val: [number, number, number]) =>
          Math.max(16, Math.min(44, Math.sqrt(val[2]) * 4.6)),
        data: grouped[status].map((op) => ({
          name: op.opponent,
          value: [op.totalMatches, op.winRate, op.goalsFor + op.goalsAgainst],
          op,
          itemStyle: {
            color: `${statusColor[status]}CC`,
            borderColor: statusColor[status],
            borderWidth: selectedOpponentName === op.opponent ? 2.5 : 1.2,
            opacity:
              selectedOpponentName && selectedOpponentName !== op.opponent ? 0.32 : 0.9,
            shadowBlur: selectedOpponentName === op.opponent ? 18 : 8,
            shadowColor: `${statusColor[status]}66`,
          },
        })),
        label: {
          show: true,
          formatter: (p: { name: string }) => p.name,
          position: 'top',
          color: '#CBD5E1',
          fontSize: 10.5,
        },
      })),
    };
  }, [chartView, top10Opponents, filteredOpponents, selectedOpponentName]);

  const handleMainChartClick = (params: ECElementEvent) => {
    if (chartView === 'bar') {
      const op = top10Opponents[params.dataIndex];
      if (op) handleOpponentInteract(op);
    } else {
      const op = (params.data as { op?: TurkeyOpponentItem })?.op;
      if (op) handleOpponentInteract(op);
    }
  };

  return (
    <div id="panel-turkey" role="tabpanel" aria-labelledby="tab-turkey" className="space-y-5">
      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <motion.div custom={0} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Toplam Milli Maç"
            tooltipText="Türkiye A Milli Futbol Takımı'nın 1923'ten günümüze uluslararası karşılaşma toplamı."
            value={turkeyData.totalMatches}
            formatter={formatTrInt}
            badgeText="A Milli Takım"
            badgeTone="indigo"
            caption="Tarihsel uluslararası karşılaşma"
            sparklineData={FOOTBALL_DATA.turkey.decadeVolumeSparkline}
            sparklineColor="#6366F1"
          />
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Galibiyet Oranı"
            tooltipText="Türkiye A Milli Takımı'nın seçili dönemdeki toplam galibiyet oranı ve on yıllık yükseliş trendi."
            value={turkeyData.winRate}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={`${formatTrInt(turkeyData.wins)} galibiyet`}
            badgeTone="positive"
            caption="Modern dönemde artış eğilimi"
            sparklineData={FOOTBALL_DATA.turkey.decadeWinRateSparkline}
            sparklineColor="#10B981"
          />
        </motion.div>

        <motion.div custom={2} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Beraberlik Oranı"
            tooltipText="Türkiye A Milli Takımı'nın beraberlikle sonuçlanan karşılaşmalarının tüm maçlara oranı."
            value={turkeyData.drawRate}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={`${formatTrInt(turkeyData.draws)} beraberlik`}
            badgeTone="warning"
            caption="Global ortalamayla (%22,68) uyumlu"
            sparklineData={FOOTBALL_DATA.turkey.decadeDrawRateSparkline}
            sparklineColor="#F59E0B"
          />
        </motion.div>

        <motion.div custom={3} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Mağlubiyet Oranı"
            tooltipText="Türkiye A Milli Takımı'nın mağlubiyet oranı; 1990 sonrasında belirgin gerileme gözleniyor."
            value={turkeyData.lossRate}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={`${formatTrInt(turkeyData.losses)} mağlubiyet`}
            badgeTone="negative"
            caption="1990 sonrası düşüş trendi"
            sparklineData={FOOTBALL_DATA.turkey.decadeLossRateSparkline}
            sparklineColor="#F43F5E"
          />
        </motion.div>
      </div>

      {/* Interactive Search & Rivalry Filter Bar */}
      <div className="obsidian-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-[300px]">
          <label htmlFor={searchInputId} className="visually-hidden">
            Rakip ülke ara
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rakip ülke ara..."
            className="w-full rounded-lg border border-[#1E222E] bg-[#0D1017] py-2 pl-9 pr-8 text-[13px] text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#6366F1] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64748B] hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label="Rekabet dengesi filtresi"
          className="flex flex-wrap items-center gap-2"
        >
          {STATUS_PILLS.map((pill) => {
            const active = statusFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(pill.id)}
                className={`pressable rounded-full border px-3 py-1.5 text-[12px] font-medium transition-colors ${
                  active
                    ? 'border-[#6366F1] bg-[#1D2238] text-[#F8FAFC]'
                    : 'border-[#1E222E] bg-[#181C26] text-[#94A3B8] hover:border-[#2E3446] hover:text-[#E2E8F0]'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 1: 58% / 42% Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-7"
        >
          <ChartCard
            title="Türkiye'nin En Çok Karşılaştığı İlk 10 Rakibe Karşı Performansı"
            subtitle={
              chartView === 'bar'
                ? 'Galibiyet, beraberlik ve mağlubiyet dağılımı • Detaylı ikili rekabet için bir rakibe tıklayın'
                : 'X: Toplam Maç • Y: Galibiyet Oranı (%) • Boyut: Toplam Gol • Renk: Rekabet Dengesi'
            }
            activeChip={
              selectedOpponentName
                ? {
                    label: selectedOpponentName,
                    color: crossSelection?.color,
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            headerRight={
              <div
                role="group"
                aria-label="Rakip analiz görünümü"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setChartView('bar')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    chartView === 'bar'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Gruplu Bar
                </button>
                <button
                  type="button"
                  onClick={() => setChartView('bubble')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    chartView === 'bubble'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Kabarcık Analizi
                </button>
              </div>
            }
            onInspect={() => {
              const target =
                filteredOpponents.find((o) => o.opponent === selectedOpponentName) ??
                filteredOpponents[0];
              if (target) onOpenInspector(buildTurkeyOpponentInspector(target));
            }}
            inspectPrompt={
              selectedOpponentName
                ? {
                    onClick: () => {
                      const target = filteredOpponents.find(
                        (o) => o.opponent === selectedOpponentName
                      );
                      if (target) onOpenInspector(buildTurkeyOpponentInspector(target));
                    },
                  }
                : null
            }
          >
            {filteredOpponents.length === 0 ? (
              <div className="flex h-[340px] flex-col items-center justify-center text-center text-[#8B949E]">
                <p className="text-[13.5px] font-medium text-[#CBD5E1]">
                  Arama kriterine uygun rakip bulunamadı.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="pressable mt-3 rounded-lg border border-[#262C3D] bg-[#181C26] px-3 py-1.5 text-[12px] text-[#E2E8F0] hover:border-[#6366F1]"
                >
                  Filtreyi Temizle
                </button>
              </div>
            ) : (
              <div className="h-[340px] w-full">
                <EChart
                  option={mainChartOption}
                  notMerge
                  onClick={handleMainChartClick}
                  onDoubleClick={(p) => {
                    const op =
                      chartView === 'bar'
                        ? top10Opponents[p.dataIndex]
                        : (p.data as { op?: TurkeyOpponentItem })?.op;
                    if (op) onOpenInspector(buildTurkeyOpponentInspector(op));
                  }}
                  ariaLabel="Türkiye'nin en çok karşılaştığı ilk 10 rakibe karşı performansı"
                />
              </div>
            )}
          </ChartCard>
        </motion.div>

        {/* Right: Öne Çıkan Rekabetler (Compact Scrollable Card List) */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-5"
        >
          <ChartCard
            title="Öne Çıkan Rekabetler"
            subtitle="Hızlı ikili karşılaştırma için satırdaki İncele düğmesine tıklayın"
          >
            <div className="max-h-[340px] space-y-2 overflow-y-auto pr-1">
              {filteredOpponents.slice(0, 12).map((op) => {
                const isSelected = selectedOpponentName === op.opponent;
                return (
                  <div
                    key={op.opponent}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 transition-colors ${
                      isSelected
                        ? 'border-[#6366F1] bg-[#1D2238]/75'
                        : 'border-[#1E222E] bg-[#0D1017]/90 hover:border-[#2E3446]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => onOpenInspector(buildTurkeyOpponentInspector(op))}
                        aria-label={`${op.opponent} rekabetini incele`}
                        className="pressable inline-flex items-center gap-1 rounded-md border border-[#262C3D] bg-[#181C26] px-2 py-1 text-[11px] font-medium text-[#CBD5E1] hover:border-[#6366F1]/70 hover:bg-[#1D2238] hover:text-white shrink-0"
                      >
                        <Maximize2 className="h-2.5 w-2.5 text-[#818CF8]" aria-hidden="true" />
                        <span>İncele</span>
                      </button>

                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold text-[#F8FAFC]">
                          {op.opponent}
                        </div>
                        <div className="text-[11px] text-[#8B949E] tabular-nums">
                          {op.totalMatches} maç • {op.firstMatchYear}–{op.lastMatchYear}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 text-[11px] font-semibold tabular-nums">
                      <span
                        className="rounded-md bg-[#10B981]/14 px-2 py-0.5 text-[#34D399] border border-[#10B981]/25"
                        title="Galibiyet"
                      >
                        {op.wins}G
                      </span>
                      <span
                        className="rounded-md bg-[#F59E0B]/14 px-2 py-0.5 text-[#FBBF24] border border-[#F59E0B]/25"
                        title="Beraberlik"
                      >
                        {op.draws}B
                      </span>
                      <span
                        className="rounded-md bg-[#F43F5E]/14 px-2 py-0.5 text-[#FB7185] border border-[#F43F5E]/25"
                        title="Mağlubiyet"
                      >
                        {op.losses}M
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </ChartCard>
        </motion.div>
      </div>

      {/* Row 2: Full-Width Sortable Data Table */}
      <motion.div custom={6} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
        <ChartCard
          title="Tüm Rakip Ülkelere Göre Performans Tablosu"
          subtitle={`Listelenen ${formatTrInt(sortedTableOpponents.length)} rakip ülke • Sütun başlıklarına tıklayarak sıralayabilirsiniz`}
        >
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-[12.5px]">
              <caption className="visually-hidden">
                Türkiye A Milli Takımı rakip ülkelere göre performans tablosu
              </caption>
              <thead>
                <tr className="border-b border-[#1E222E] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#64748B]">
                  <th scope="col" className="pb-3 pr-3">İşlem</th>
                  <th scope="col" className="pb-3 pr-3">
                    <button
                      type="button"
                      onClick={() => handleSort('opponent')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Rakip Ülke</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('totalMatches')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Toplam Maç</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('wins')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Galibiyet</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('draws')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Beraberlik</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('losses')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Mağlubiyet</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-4 w-[160px]">
                    <button
                      type="button"
                      onClick={() => handleSort('winRate')}
                      className="inline-flex items-center gap-1 hover:text-[#E2E8F0]"
                    >
                      <span>Galibiyet %</span>
                      <ArrowUpDown className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </th>
                  <th scope="col" className="pb-3 pr-4">Form Trendi</th>
                  <th scope="col" className="pb-3 text-right">Genel Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1E29]">
                {sortedTableOpponents.map((op) => {
                  const statusBadge =
                    op.status === 'Üstün'
                      ? 'bg-[#10B981]/14 text-[#34D399] border-[#10B981]/30'
                      : op.status === 'Dengeli'
                        ? 'bg-[#F59E0B]/14 text-[#FBBF24] border-[#F59E0B]/30'
                        : 'bg-[#F43F5E]/14 text-[#FB7185] border-[#F43F5E]/30';
                  const barColor =
                    op.status === 'Üstün'
                      ? '#10B981'
                      : op.status === 'Dengeli'
                        ? '#F59E0B'
                        : '#F43F5E';
                  return (
                    <tr
                      key={op.opponent}
                      className={`group transition-colors hover:bg-[#171B26]/75 ${
                        selectedOpponentName === op.opponent ? 'bg-[#1D2238]/55' : ''
                      }`}
                    >
                      <td className="py-2.5 pr-3">
                        <button
                          type="button"
                          onClick={() => onOpenInspector(buildTurkeyOpponentInspector(op))}
                          aria-label={`${op.opponent} istatistiklerini incele`}
                          className="pressable inline-flex items-center gap-1 rounded-md border border-[#232838] bg-[#181C26] px-2 py-1 text-[11px] font-medium text-[#CBD5E1] group-hover:border-[#6366F1]/60 group-hover:bg-[#1D2238] group-hover:text-white"
                        >
                          <Maximize2 className="h-2.5 w-2.5 text-[#818CF8]" aria-hidden="true" />
                          <span>İncele</span>
                        </button>
                      </td>
                      <td className="py-2.5 pr-3 font-semibold text-[#F8FAFC]">
                        {op.opponent}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-semibold text-[#E2E8F0] tabular-nums">
                        {formatTrInt(op.totalMatches)}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-medium text-[#34D399] tabular-nums">
                        {formatTrInt(op.wins)}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-medium text-[#FBBF24] tabular-nums">
                        {formatTrInt(op.draws)}
                      </td>
                      <td className="py-2.5 pr-3 text-right font-medium text-[#FB7185] tabular-nums">
                        {formatTrInt(op.losses)}
                      </td>
                      <td className="py-2.5 pr-4">
                        <div className="flex items-center gap-2.5">
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#1C2130]">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${Math.min(100, op.winRate)}%`,
                                backgroundColor: barColor,
                              }}
                            />
                          </div>
                          <span className="w-[46px] text-right font-semibold text-[#E2E8F0] tabular-nums">
                            {formatTrPercent(op.winRate, 1)}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 pr-4">
                        <MiniFormSparkline form={op.recentForm} />
                      </td>
                      <td className="py-2.5 text-right">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge}`}
                        >
                          {op.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </ChartCard>
      </motion.div>
    </div>
  );
}
