import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Maximize2, Table2 } from 'lucide-react';
import type { EChartsCoreOption, ECElementEvent } from 'echarts';
import { FOOTBALL_DATA, GOAL_PERIOD_KEYS } from '../../data/footballData';
import type {
  CrossSelection,
  GlobalFilters,
  GoalPeriodKey,
  InspectorPayload,
  OutcomeFilter,
  VenueFilter,
} from '../../types/dashboard';
import {
  computeFilteredCountries,
  computeFilteredOverview,
  computeFilteredScorers,
  ERA_RANGE_LABEL,
} from '../../utils/filterEngine';
import {
  buildCountryInspector,
  buildDecadeInspector,
  buildPeriodInspector,
  buildScorerInspector,
  buildVenueOutcomeInspector,
} from '../../utils/inspectorBuilders';
import {
  formatTrDecimal,
  formatTrInt,
  formatTrPercent,
  formatTrSignedPoints,
} from '../../utils/formatters';
import { ChartCard } from '../common/ChartCard';
import { DARK_TOOLTIP_BASE, EChart } from '../common/EChart';
import { KpiSparklineCard } from '../common/KpiSparklineCard';

interface OverviewTabProps {
  filters: GlobalFilters;
  crossSelection: CrossSelection | null;
  onSelectCross: (sel: CrossSelection | null) => void;
  onOpenInspector: (payload: InspectorPayload) => void;
}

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

export function OverviewTab({
  filters,
  crossSelection,
  onSelectCross,
  onOpenInspector,
}: OverviewTabProps) {
  const [goalTrendMode, setGoalTrendMode] = useState<'split' | 'overall'>('split');
  const [venueUnitMode, setVenueUnitMode] = useState<'count' | 'pct'>('count');
  const [periodViewMode, setPeriodViewMode] = useState<'bars' | 'heatmap'>('bars');
  const [leaderCategory, setLeaderCategory] = useState<'countries' | 'scorers'>('countries');
  const [leaderViewMode, setLeaderViewMode] = useState<'table' | 'chart'>('table');
  const [hoveredDonut, setHoveredDonut] = useState<{
    label: string;
    count: number;
    pct: number;
    color: string;
  } | null>(null);

  const overview = useMemo(
    () => computeFilteredOverview(filters, crossSelection),
    [filters, crossSelection]
  );

  const filteredCountries = useMemo(
    () => computeFilteredCountries(filters, crossSelection),
    [filters, crossSelection]
  );

  const filteredScorers = useMemo(
    () => computeFilteredScorers(filters, crossSelection),
    [filters, crossSelection]
  );

  const toggleOrInspect = (
    selection: CrossSelection,
    inspectorBuilder: () => InspectorPayload
  ) => {
    const isSame =
      crossSelection?.type === selection.type &&
      crossSelection?.value === selection.value;
    if (filters.clickMode === 'direct-inspect') {
      onSelectCross(selection);
      onOpenInspector(inspectorBuilder());
      return;
    }
    onSelectCross(isSame ? null : selection);
  };

  // --- CHART 1: Decade Goal Trend ---
  const decadeTrendOption = useMemo<EChartsCoreOption>(() => {
    const labels = overview.decades.map((d) => d.label);
    const selectedDecade =
      crossSelection?.type === 'decade' ? crossSelection.value : null;

    const visibleAnnotations = filters.showAnnotations
      ? FOOTBALL_DATA.overview.annotations.filter((a) =>
          labels.includes(a.decadeLabel)
        )
      : [];

    const markLineData = visibleAnnotations.map((a) => ({
      xAxis: a.decadeLabel,
      name: a.shortLabel,
      lineStyle: { color: a.color, type: 'dashed', width: 1.2, opacity: 0.75 },
      label: {
        show: true,
        formatter: a.shortLabel,
        color: '#E2E8F0',
        backgroundColor: '#151822',
        borderColor: `${a.color}66`,
        borderWidth: 1,
        borderRadius: 4,
        padding: [3, 6],
        fontSize: 10,
        position: 'insideEndTop',
      },
    }));

    const baseAxis = {
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: labels,
        axisLine: { lineStyle: { color: '#1E222E' } },
        axisTick: { show: false },
        axisLabel: { color: '#8B949E', fontSize: 11, margin: 10 },
      },
      yAxis: {
        type: 'value',
        name: 'Gol / Maç',
        nameTextStyle: { color: '#64748B', fontSize: 10.5, padding: [0, 0, 4, 0] },
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (v: number) => formatTrDecimal(v, 1),
        },
      },
      grid: { left: 14, right: 18, top: 36, bottom: 28, containLabel: true },
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: {
          type: 'line',
          lineStyle: { color: '#6366F1', width: 1, type: 'dashed' },
        },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const first = arr[0] as { dataIndex?: number };
          const d = overview.decades[first?.dataIndex ?? 0];
          if (!d) return '';
          const annot = FOOTBALL_DATA.overview.annotations.find(
            (a) => a.decadeLabel === d.label
          );
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:6px;">${d.label} <span style="color:#8B949E;font-weight:400;">(${formatTrInt(d.totalMatches)} maç)</span></div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;">
              <span style="color:#CBD5E1;">Toplam Gol / Maç</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrDecimal(d.avgGoalsPerMatch, 2)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:3px;">
              <span style="color:#818CF8;">● Ev Sahibi Golleri</span>
              <strong style="color:#E0E7FF;font-variant-numeric:tabular-nums;">${formatTrDecimal(d.avgHomeGoals, 2)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:2px;">
              <span style="color:#2DD4BF;">● Deplasman Golleri</span>
              <strong style="color:#CCFBF1;font-variant-numeric:tabular-nums;">${formatTrDecimal(d.avgAwayGoals, 2)}</strong>
            </div>
            ${
              annot && filters.showAnnotations
                ? `<div style="margin-top:8px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);font-size:11px;color:#A5B4FC;">★ ${annot.title}</div>`
                : ''
            }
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
    };

    if (goalTrendMode === 'overall') {
      return {
        ...baseAxis,
        series: [
          {
            name: 'Maç Başına Ortalama Gol',
            type: 'line',
            smooth: 0.36,
            universalTransition: true,
            symbol: 'circle',
            symbolSize: (_val: unknown, p: { name: string }) =>
              selectedDecade === p.name ? 11 : 6,
            data: overview.decades.map((d) => ({
              value: d.avgGoalsPerMatch,
              itemStyle: {
                color: selectedDecade && selectedDecade !== d.label ? '#3B4263' : '#6366F1',
                borderColor: '#0D1017',
                borderWidth: 2,
              },
            })),
            lineStyle: { width: 2.6, color: '#6366F1' },
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: 'rgba(99, 102, 241, 0.34)' },
                  { offset: 1, color: 'rgba(99, 102, 241, 0.01)' },
                ],
              },
            },
            markLine:
              markLineData.length > 0
                ? { silent: true, symbol: 'none', data: markLineData }
                : undefined,
          },
        ],
      };
    }

    return {
      ...baseAxis,
      series: [
        {
          name: 'Deplasman Golleri',
          type: 'line',
          stack: 'goals',
          smooth: 0.36,
          universalTransition: true,
          symbol: 'circle',
          symbolSize: (_v: unknown, p: { name: string }) =>
            selectedDecade === p.name ? 9 : 4,
          data: overview.decades.map((d) => d.avgAwayGoals),
          lineStyle: { width: 2, color: '#14B8A6' },
          itemStyle: { color: '#14B8A6' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(20, 184, 166, 0.35)' },
                { offset: 1, color: 'rgba(20, 184, 166, 0.02)' },
              ],
            },
          },
        },
        {
          name: 'Ev Sahibi Golleri',
          type: 'line',
          stack: 'goals',
          smooth: 0.36,
          universalTransition: true,
          symbol: 'circle',
          symbolSize: (_v: unknown, p: { name: string }) =>
            selectedDecade === p.name ? 10 : 5,
          data: overview.decades.map((d) => d.avgHomeGoals),
          lineStyle: { width: 2.2, color: '#6366F1' },
          itemStyle: { color: '#6366F1' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(99, 102, 241, 0.42)' },
                { offset: 1, color: 'rgba(99, 102, 241, 0.04)' },
              ],
            },
          },
          markLine:
            markLineData.length > 0
              ? { silent: true, symbol: 'none', data: markLineData }
              : undefined,
        },
      ],
    };
  }, [overview.decades, goalTrendMode, filters.showAnnotations, crossSelection]);

  // --- CHART 2: Home vs Neutral Venue Outcomes ---
  const venueOption = useMemo<EChartsCoreOption>(() => {
    const hv = overview.venueOutcome.homeVenue;
    const nv = overview.venueOutcome.neutralVenue;
    const isPct = venueUnitMode === 'pct';

    const selectedVenue =
      crossSelection?.type === 'venue' ? (crossSelection.value as VenueFilter) : null;
    const selectedOutcome =
      crossSelection?.type === 'outcome' ? (crossSelection.value as OutcomeFilter) : null;

    const outcomes: OutcomeFilter[] = ['H', 'D', 'A'];
    const homeVals = isPct ? [hv.hPct, hv.dPct, hv.aPct] : [hv.h, hv.d, hv.a];
    const neutVals = isPct ? [nv.hPct, nv.dPct, nv.aPct] : [nv.h, nv.d, nv.a];

    const barOpacity = (venue: VenueFilter, out: OutcomeFilter) => {
      if (selectedVenue && selectedVenue !== venue) return 0.35;
      if (selectedOutcome && selectedOutcome !== out) return 0.35;
      return 1;
    };

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.07)' } },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const idx = (arr[0] as { dataIndex?: number })?.dataIndex ?? 0;
          const label = ['Ev Sahibi (H)', 'Beraberlik (D)', 'Deplasman (A)'][idx];
          const hvCount = [hv.h, hv.d, hv.a][idx];
          const hvP = [hv.hPct, hv.dPct, hv.aPct][idx];
          const nvCount = [nv.h, nv.d, nv.a][idx];
          const nvP = [nv.hPct, nv.dPct, nv.aPct][idx];
          const diff = hvP - nvP;
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:6px;">${label}</div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;">
              <span style="color:#818CF8;">● İç Saha</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(hvCount)} (${formatTrPercent(hvP, 2)})</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;margin-top:3px;">
              <span style="color:#22D3EE;">● Tarafsız Saha</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(nvCount)} (${formatTrPercent(nvP, 2)})</strong>
            </div>
            <div style="margin-top:7px;padding-top:6px;border-top:1px solid rgba(255,255,255,0.08);font-size:11.5px;color:${diff >= 0 ? '#34D399' : '#FB7185'};font-weight:600;">
              Fark: ${formatTrSignedPoints(diff, 2)}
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
      grid: { left: 12, right: 12, top: 40, bottom: 26, containLabel: true },
      xAxis: {
        type: 'category',
        data: ['Ev Sahibi (H)', 'Beraberlik (D)', 'Deplasman (A)'],
        axisLine: { lineStyle: { color: '#1E222E' } },
        axisTick: { show: false },
        axisLabel: { color: '#CBD5E1', fontSize: 11.5, fontWeight: 500 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (v: number) => (isPct ? `%${formatTrDecimal(v, 0)}` : formatTrInt(v)),
        },
      },
      series: [
        {
          name: 'İç Saha',
          type: 'bar',
          barMaxWidth: 36,
          barGap: '24%',
          universalTransition: true,
          data: homeVals.map((val, i) => ({
            value: val,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: '#6E77FF' },
                  { offset: 1, color: '#4F46E5' },
                ],
              },
              borderRadius: [6, 6, 0, 0],
              opacity: barOpacity('home', outcomes[i]),
            },
          })),
          label: {
            show: true,
            position: 'top',
            distance: 6,
            color: '#E2E8F0',
            fontSize: 10.5,
            fontWeight: 600,
            formatter: (p: { value: number }) =>
              isPct ? formatTrPercent(p.value, 2) : formatTrInt(p.value),
          },
        },
        {
          name: 'Tarafsız Saha',
          type: 'bar',
          barMaxWidth: 36,
          universalTransition: true,
          data: neutVals.map((val, i) => ({
            value: val,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: '#22D3EE' },
                  { offset: 1, color: '#0891B2' },
                ],
              },
              borderRadius: [6, 6, 0, 0],
              opacity: barOpacity('neutral', outcomes[i]),
            },
          })),
          label: {
            show: true,
            position: 'top',
            distance: 6,
            color: '#A5F3FC',
            fontSize: 10.5,
            fontWeight: 600,
            formatter: (p: { value: number }) =>
              isPct ? formatTrPercent(p.value, 2) : formatTrInt(p.value),
          },
        },
      ],
    };
  }, [overview.venueOutcome, venueUnitMode, crossSelection]);

  // --- CHART 3: 15-Minute Goal Distribution (Bars OR Indigo Matrix Heatmap) ---
  const periodOption = useMemo<EChartsCoreOption>(() => {
    const selectedPeriod =
      crossSelection?.type === 'period' ? (crossSelection.value as GoalPeriodKey) : null;

    if (periodViewMode === 'bars') {
      const maxVal = Math.max(...overview.periodTotals.map((p) => p.totalGoals), 1);

      return {
        tooltip: {
          ...DARK_TOOLTIP_BASE,
          trigger: 'axis',
          axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.08)' } },
          formatter: (params: unknown) => {
            const arr = Array.isArray(params) ? params : [params];
            const idx = (arr[0] as { dataIndex?: number })?.dataIndex ?? 0;
            const p = overview.periodTotals[idx];
            if (!p) return '';
            return `
              <div style="font-weight:600;color:#F8FAFC;margin-bottom:6px;">${p.period} Maç Periyodu</div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;">
                <span style="color:#CBD5E1;">Toplam Gol</span>
                <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(p.totalGoals)} (${formatTrPercent(p.sharePct, 2)})</strong>
              </div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:11.5px;margin-top:4px;color:#94A3B8;">
                <span>Akan Oyun / Normal</span>
                <span style="color:#E2E8F0;font-variant-numeric:tabular-nums;">${formatTrInt(p.normalGoals)}</span>
              </div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:11.5px;margin-top:2px;color:#94A3B8;">
                <span>Penaltı</span>
                <span style="color:#FBBF24;font-variant-numeric:tabular-nums;">${formatTrInt(p.penaltyGoals)}</span>
              </div>
              <div style="display:flex;justify-content:space-between;gap:18px;font-size:11.5px;margin-top:2px;color:#94A3B8;">
                <span>Kendi Kalesine</span>
                <span style="color:#FB7185;font-variant-numeric:tabular-nums;">${formatTrInt(p.ownGoals)}</span>
              </div>
            `;
          },
        },
        grid: { left: 16, right: 20, top: 34, bottom: 26, containLabel: true },
        xAxis: {
          type: 'category',
          data: overview.periodTotals.map((p) => p.period),
          axisLine: { lineStyle: { color: '#1E222E' } },
          axisTick: { show: false },
          axisLabel: { color: '#CBD5E1', fontSize: 12, fontWeight: 500 },
        },
        yAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
          axisLabel: {
            color: '#8B949E',
            fontSize: 11,
            formatter: (v: number) => formatTrInt(v),
          },
        },
        series: [
          {
            name: 'Gol Sayısı',
            type: 'bar',
            barMaxWidth: 68,
            universalTransition: true,
            data: overview.periodTotals.map((p) => {
              const isPeak = p.totalGoals === maxVal;
              const isDimmed = selectedPeriod !== null && selectedPeriod !== p.period;
              return {
                value: p.totalGoals,
                itemStyle: {
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 0,
                    y2: 1,
                    colorStops: isPeak
                      ? [
                          { offset: 0, color: '#818CF8' },
                          { offset: 0.55, color: '#6366F1' },
                          { offset: 1, color: '#4338CA' },
                        ]
                      : [
                          { offset: 0, color: '#5B62D6' },
                          { offset: 1, color: '#272D52' },
                        ],
                  },
                  borderRadius: [8, 8, 0, 0],
                  opacity: isDimmed ? 0.35 : 1,
                  shadowBlur: isPeak || selectedPeriod === p.period ? 20 : 0,
                  shadowColor: 'rgba(99, 102, 241, 0.45)',
                },
              };
            }),
            label: {
              show: true,
              position: 'top',
              distance: 8,
              color: '#F8FAFC',
              fontSize: 11.5,
              fontWeight: 600,
              formatter: (p: { dataIndex: number; value: number }) => {
                const share = overview.periodTotals[p.dataIndex]?.sharePct ?? 0;
                return `${formatTrInt(p.value)}  (${formatTrPercent(share, 1)})`;
              },
            },
          },
        ],
      };
    }

    // Matrix Heatmap (Modern Decades x 15-min Periods)
    const decadeLabels = Array.from(
      new Set(overview.periodMatrix.map((c) => c.decadeLabel))
    );
    const maxCell = Math.max(...overview.periodMatrix.map((c) => c.totalGoals), 1);
    const minCell = Math.min(...overview.periodMatrix.map((c) => c.totalGoals), 0);

    const heatmapData = overview.periodMatrix.map((c) => {
      const yIdx = decadeLabels.indexOf(c.decadeLabel);
      return {
        value: [c.periodIndex, yIdx, c.totalGoals],
        cellMeta: c,
        itemStyle: {
          opacity: selectedPeriod && selectedPeriod !== c.period ? 0.35 : 1,
        },
      };
    });

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        position: 'top',
        formatter: (params: unknown) => {
          const item = params as {
            data?: {
              cellMeta?: {
                decadeLabel: string;
                period: GoalPeriodKey;
                totalGoals: number;
                normalGoals: number;
                penaltyGoals: number;
                ownGoals: number;
              };
            };
          };
          const meta = item.data?.cellMeta;
          if (!meta) return '';
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:5px;">${meta.decadeLabel} • ${meta.period}</div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:12px;">
              <span style="color:#A5B4FC;">Toplam Gol</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(meta.totalGoals)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:18px;font-size:11.5px;margin-top:3px;color:#94A3B8;">
              <span>Normal / Penaltı / KK</span>
              <span style="color:#CBD5E1;font-variant-numeric:tabular-nums;">${formatTrInt(meta.normalGoals)} / ${formatTrInt(meta.penaltyGoals)} / ${formatTrInt(meta.ownGoals)}</span>
            </div>
          `;
        },
      },
      grid: { left: 68, right: 20, top: 12, bottom: 52 },
      xAxis: {
        type: 'category',
        data: GOAL_PERIOD_KEYS,
        splitArea: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#CBD5E1', fontSize: 11.5, fontWeight: 500 },
      },
      yAxis: {
        type: 'category',
        data: decadeLabels,
        splitArea: { show: false },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#94A3B8', fontSize: 11.5 },
      },
      visualMap: {
        min: minCell,
        max: maxCell,
        calculable: false,
        orient: 'horizontal',
        left: 'center',
        bottom: 4,
        itemWidth: 12,
        itemHeight: 160,
        text: ['Daha Fazla', 'Daha Az'],
        textStyle: { color: '#8B949E', fontSize: 11 },
        inRange: {
          color: ['#15182B', '#232957', '#384196', '#4F57D6', '#6366F1', '#818CF8'],
        },
      },
      series: [
        {
          name: 'Gol Matrisi',
          type: 'heatmap',
          data: heatmapData,
          label: {
            show: true,
            color: '#F8FAFC',
            fontSize: 11,
            fontWeight: 600,
            formatter: (p: { value: [number, number, number] }) =>
              formatTrInt(p.value[2]),
          },
          itemStyle: {
            borderColor: '#11131A',
            borderWidth: 3,
            borderRadius: 6,
          },
          emphasis: {
            itemStyle: {
              borderColor: '#A5B4FC',
              borderWidth: 1.5,
              shadowBlur: 14,
              shadowColor: 'rgba(99, 102, 241, 0.55)',
            },
          },
        },
      ],
    };
  }, [overview.periodTotals, overview.periodMatrix, periodViewMode, crossSelection]);

  // --- CHART 4: Outcome Distribution Donut ---
  const donutItems = useMemo(
    () => [
      {
        key: 'H' as OutcomeFilter,
        name: 'Ev Sahibi',
        fullName: 'Ev Sahibi (H)',
        value: overview.hCount,
        pct: overview.homeWinRate,
        color: '#10B981',
      },
      {
        key: 'A' as OutcomeFilter,
        name: 'Deplasman',
        fullName: 'Deplasman (A)',
        value: overview.aCount,
        pct: overview.awayWinRate,
        color: '#F43F5E',
      },
      {
        key: 'D' as OutcomeFilter,
        name: 'Beraberlik',
        fullName: 'Beraberlik (D)',
        value: overview.dCount,
        pct: overview.drawRate,
        color: '#F59E0B',
      },
    ],
    [overview]
  );

  const selectedDonutOutcome =
    crossSelection?.type === 'outcome'
      ? (crossSelection.value as OutcomeFilter)
      : null;

  const activeCenterInfo = useMemo(() => {
    if (hoveredDonut) return hoveredDonut;
    if (selectedDonutOutcome) {
      const found = donutItems.find((x) => x.key === selectedDonutOutcome);
      if (found) {
        return {
          label: found.name,
          count: found.value,
          pct: found.pct,
          color: found.color,
        };
      }
    }
    return {
      label: 'Toplam Maç',
      count: overview.totalMatches,
      pct: 100,
      color: '#F8FAFC',
    };
  }, [hoveredDonut, selectedDonutOutcome, donutItems, overview.totalMatches]);

  const donutOption = useMemo<EChartsCoreOption>(() => {
    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'item',
        formatter: (p: unknown) => {
          const item = p as { name: string; value: number; percent: number; color: string };
          return `
            <div style="display:flex;align-items:center;gap:8px;font-weight:600;color:#F8FAFC;margin-bottom:4px;">
              <span style="width:8px;height:8px;border-radius:999px;background:${item.color};display:inline-block;"></span>
              <span>${item.name}</span>
            </div>
            <div style="color:#CBD5E1;font-size:12px;font-variant-numeric:tabular-nums;">
              <strong>${formatTrInt(item.value)}</strong> maç (${formatTrPercent(item.percent, 2)})
            </div>
          `;
        },
      },
      series: [
        {
          name: 'Maç Sonuçları',
          type: 'pie',
          radius: ['58%', '82%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: true,
          selectedMode: 'single',
          selectedOffset: 10,
          universalTransition: true,
          padAngle: 2,
          itemStyle: {
            borderRadius: 6,
            borderColor: '#11131A',
            borderWidth: 2,
          },
          label: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 5,
          },
          data: donutItems.map((d) => ({
            value: d.value,
            name: d.name,
            outcomeKey: d.key,
            selected: selectedDonutOutcome === d.key,
            itemStyle: {
              color: d.color,
              opacity:
                selectedDonutOutcome && selectedDonutOutcome !== d.key ? 0.35 : 1,
            },
          })),
        },
      ],
    };
  }, [donutItems, selectedDonutOutcome]);

  // --- CHART 5: Leaderboard Horizontal Bar Chart Mode ---
  const leaderboardBarOption = useMemo<EChartsCoreOption>(() => {
    const isCountries = leaderCategory === 'countries';
    const labels = isCountries
      ? filteredCountries.map((c) => c.name)
      : filteredScorers.map((s) => `${s.name} (${s.country})`);
    const values = isCountries
      ? filteredCountries.map((c) => c.displayCount)
      : filteredScorers.map((s) => s.displayGoals);

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.08)' } },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const idx = (arr[0] as { dataIndex?: number })?.dataIndex ?? 0;
          if (isCountries) {
            const c = filteredCountries[idx];
            if (!c) return '';
            return `
              <div style="font-weight:600;color:#F8FAFC;margin-bottom:4px;">#${c.rank} ${c.name} (${c.confederation})</div>
              <div style="color:#CBD5E1;font-size:12px;">${c.displayLabel}: <strong style="color:#34D399;">${formatTrInt(c.displayCount)}</strong></div>
              <div style="color:#94A3B8;font-size:11.5px;margin-top:2px;">Oran: ${formatTrPercent(c.displayRatio, 1)} • ${formatTrInt(c.totalMatches)} maç</div>
            `;
          }
          const s = filteredScorers[idx];
          if (!s) return '';
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:4px;">#${s.rank} ${s.name} (${s.country})</div>
            <div style="color:#CBD5E1;font-size:12px;">Toplam Resmi Gol: <strong style="color:#A5B4FC;">${formatTrInt(s.displayGoals)}</strong></div>
            <div style="color:#94A3B8;font-size:11.5px;margin-top:2px;">Verimlilik: ${formatTrDecimal(s.goalsPerMatch, 2)} gol/maç • Zirve: ${s.peakPeriod}</div>
          `;
        },
      },
      grid: { left: 10, right: 44, top: 8, bottom: 8, containLabel: true },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: { color: '#8B949E', fontSize: 11 },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: labels,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#E2E8F0', fontSize: 11.5, fontWeight: 500 },
      },
      series: [
        {
          type: 'bar',
          barMaxWidth: 20,
          universalTransition: true,
          data: values.map((v, i) => ({
            value: v,
            itemStyle: {
              borderRadius: [0, 6, 6, 0],
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: isCountries
                  ? [
                      { offset: 0, color: '#3730A3' },
                      { offset: 1, color: i === 0 ? '#10B981' : '#6366F1' },
                    ]
                  : [
                      { offset: 0, color: '#4C1D95' },
                      { offset: 1, color: i === 0 ? '#8B5CF6' : '#6366F1' },
                    ],
              },
            },
          })),
          label: {
            show: true,
            position: 'right',
            color: '#F8FAFC',
            fontSize: 11,
            fontWeight: 600,
            formatter: (p: { value: number }) => formatTrInt(p.value),
          },
        },
      ],
    };
  }, [leaderCategory, filteredCountries, filteredScorers]);

  // --- Click Handlers ---
  const handleDecadeClick = (params: ECElementEvent) => {
    const row = overview.decades[params.dataIndex];
    if (!row) return;
    toggleOrInspect(
      { type: 'decade', value: row.label, label: row.label, color: '#6366F1' },
      () => buildDecadeInspector(row, overview)
    );
  };

  const handleVenueClick = (params: ECElementEvent) => {
    const venue: VenueFilter = params.seriesIndex === 1 ? 'neutral' : 'home';
    const outcome = (['H', 'D', 'A'][params.dataIndex] ?? 'H') as OutcomeFilter;
    const venueLabel = venue === 'neutral' ? 'Tarafsız Saha' : 'İç Saha';
    toggleOrInspect(
      {
        type: 'venue',
        value: venue,
        label: venueLabel,
        color: venue === 'neutral' ? '#06B6D4' : '#6366F1',
      },
      () => buildVenueOutcomeInspector(venue, outcome, overview)
    );
  };

  const handlePeriodClick = (params: ECElementEvent) => {
    if (periodViewMode === 'bars') {
      const period = overview.periodTotals[params.dataIndex]?.period;
      if (!period) return;
      toggleOrInspect(
        { type: 'period', value: period, label: period, color: '#6366F1' },
        () => buildPeriodInspector(period, overview)
      );
    } else {
      const dataObj = params.data as {
        cellMeta?: { period: GoalPeriodKey; decadeLabel: string };
      };
      const period = dataObj?.cellMeta?.period;
      const dec = dataObj?.cellMeta?.decadeLabel;
      if (!period) return;
      toggleOrInspect(
        { type: 'period', value: period, label: period, color: '#6366F1' },
        () => buildPeriodInspector(period, overview, dec)
      );
    }
  };

  const handleDonutClick = (params: ECElementEvent) => {
    const item = donutItems[params.dataIndex];
    if (!item) return;
    toggleOrInspect(
      {
        type: 'outcome',
        value: item.key,
        label: item.fullName,
        color: item.color,
      },
      () => buildVenueOutcomeInspector('home', item.key, overview)
    );
  };

  const handleLeaderBarClick = (params: ECElementEvent) => {
    if (leaderCategory === 'countries') {
      const c = filteredCountries[params.dataIndex];
      if (c) onOpenInspector(buildCountryInspector(c));
    } else {
      const s = filteredScorers[params.dataIndex];
      if (s) onOpenInspector(buildScorerInspector(s));
    }
  };

  return (
    <div id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" className="space-y-5">
      {/* 4 Sparkline KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <motion.div custom={0} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Toplam Karşılaşma"
            tooltipText="Kaggle International Football Results veri setindeki tüm uluslararası A milli maç sayısı (eksik gözlem: 0)."
            value={overview.totalMatches}
            formatter={formatTrInt}
            badgeText="%100 tam veri"
            badgeTone="positive"
            caption={`0 eksik • ${ERA_RANGE_LABEL[filters.era]}`}
            sparklineData={overview.volumeSparkline}
            sparklineColor="#10B981"
          />
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Ev Sahibi Galibiyet Oranı"
            tooltipText="İç saha ve tarafsız saha karşılaşmalarındaki ev sahibi kazanma yüzdesi ve iç saha avantaj farkı."
            value={overview.homeWinRate}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={formatTrSignedPoints(overview.venueAdvantagePoints, 2)}
            badgeTone={overview.venueAdvantagePoints >= 0 ? 'positive' : 'negative'}
            caption={`İç sahada ${formatTrPercent(overview.homeVenueWinRate, 2)} vs. Tarafsızda ${formatTrPercent(overview.neutralVenueWinRate, 2)}`}
            sparklineData={overview.homeWinSparkline}
            sparklineColor="#10B981"
            onClick={() =>
              onOpenInspector(buildVenueOutcomeInspector('home', 'H', overview))
            }
          />
        </motion.div>

        <motion.div custom={2} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Toplam Gol Kaydı"
            tooltipText="Dakika ve golcü bilgisi doğrulanmış resmi uluslararası gol kayıtları; alt grafik 1872–2026 maç başı gol seyrini gösterir."
            value={overview.totalGoalsRecorded}
            formatter={formatTrInt}
            badgeText={`${formatTrDecimal(overview.avgGoalsOverall, 2)} gol/maç`}
            badgeTone="indigo"
            caption={`Maç başı gol trendi • ${ERA_RANGE_LABEL[filters.era]}`}
            sparklineData={overview.goalsPerMatchSparkline}
            sparklineColor="#F43F5E"
            sparklineSecondaryColor="#6366F1"
            onClick={() =>
              onOpenInspector(buildPeriodInspector('76-90+ dk', overview))
            }
          />
        </motion.div>

        <motion.div custom={3} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Penaltı İlk Vuruş Avantajı"
            tooltipText="İlk penaltı atışını kullanan takımın seri galibiyet oranı (ilk vuruşu bilinen 268 / 734 penaltı serisi)."
            value={overview.firstShooterWinRate}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={formatTrSignedPoints(overview.firstShooterAdvantagePoints, 2)}
            badgeTone="positive"
            caption={`Bilinen ${formatTrInt(overview.shootoutsKnown)} / ${formatTrInt(overview.shootoutsTotal)} seri`}
            sparklineData={overview.shootoutSparkline}
            sparklineColor="#8B5CF6"
            sparklineSecondaryColor="#14B8A6"
          />
        </motion.div>
      </div>

      {/* Row 1: 55% / 45% Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-7"
        >
          <ChartCard
            title="1870'lerden Günümüze Maç Başına Ortalama Gol Trendi"
            subtitle="On yıllık dönemlerde ev sahibi ve deplasman gol katkısı • İncelemek için bir döneme tıklayın"
            activeChip={
              crossSelection?.type === 'decade'
                ? {
                    label: crossSelection.label,
                    color: '#6366F1',
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            headerRight={
              <div
                role="group"
                aria-label="Gol trendi görünümü"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setGoalTrendMode('split')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    goalTrendMode === 'split'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Ev / Deplasman
                </button>
                <button
                  type="button"
                  onClick={() => setGoalTrendMode('overall')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    goalTrendMode === 'overall'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Toplam
                </button>
              </div>
            }
            onInspect={() => {
              const target =
                overview.decades.find((d) => d.label === crossSelection?.value) ??
                overview.decades[overview.decades.length - 1];
              if (target) onOpenInspector(buildDecadeInspector(target, overview));
            }}
            inspectPrompt={
              crossSelection?.type === 'decade'
                ? {
                    onClick: () => {
                      const target = overview.decades.find(
                        (d) => d.label === crossSelection.value
                      );
                      if (target) onOpenInspector(buildDecadeInspector(target, overview));
                    },
                  }
                : null
            }
          >
            <div className="h-[310px] w-full">
              <EChart
                option={decadeTrendOption}
                notMerge
                onClick={handleDecadeClick}
                onDoubleClick={(p) => {
                  const row = overview.decades[p.dataIndex];
                  if (row) onOpenInspector(buildDecadeInspector(row, overview));
                }}
                ariaLabel="1870'lerden günümüze maç başına ortalama gol trendi grafiği"
              />
            </div>
          </ChartCard>
        </motion.div>

        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-5"
        >
          <ChartCard
            title="İç Saha ve Tarafsız Sahada Maç Sonuçları Karşılaştırması"
            subtitle={`İç saha (${formatTrInt(overview.venueOutcome.homeVenue.total)}) vs. Tarafsız (${formatTrInt(overview.venueOutcome.neutralVenue.total)})`}
            activeChip={
              crossSelection?.type === 'venue'
                ? {
                    label: crossSelection.label,
                    color: crossSelection.color,
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            headerRight={
              <div
                role="group"
                aria-label="Saha karşılaştırma birimi"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setVenueUnitMode('count')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    venueUnitMode === 'count'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Adet
                </button>
                <button
                  type="button"
                  onClick={() => setVenueUnitMode('pct')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    venueUnitMode === 'pct'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Yüzde (%)
                </button>
              </div>
            }
            onInspect={() =>
              onOpenInspector(
                buildVenueOutcomeInspector(
                  crossSelection?.type === 'venue'
                    ? (crossSelection.value as VenueFilter)
                    : 'home',
                  null,
                  overview
                )
              )
            }
            inspectPrompt={
              crossSelection?.type === 'venue'
                ? {
                    onClick: () =>
                      onOpenInspector(
                        buildVenueOutcomeInspector(
                          crossSelection.value as VenueFilter,
                          null,
                          overview
                        )
                      ),
                  }
                : null
            }
          >
            <div className="h-[310px] w-full">
              <EChart
                option={venueOption}
                onClick={handleVenueClick}
                onDoubleClick={(p) => {
                  const venue: VenueFilter = p.seriesIndex === 1 ? 'neutral' : 'home';
                  const outcome = (['H', 'D', 'A'][p.dataIndex] ?? 'H') as OutcomeFilter;
                  onOpenInspector(buildVenueOutcomeInspector(venue, outcome, overview));
                }}
                ariaLabel="İç saha ve tarafsız sahada maç sonuçları karşılaştırması"
              />
            </div>
          </ChartCard>
        </motion.div>
      </div>

      {/* Row 2: Full-Width 15-Minute Goal Distribution & Indigo Matrix Heatmap */}
      <motion.div custom={6} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
        <ChartCard
          title="15 Dakikalık Maç Periyotlarına Göre Gol Dağılımı"
          subtitle={
            periodViewMode === 'bars'
              ? '76-90+ dk son çeyrekteki gol patlaması • Detaylı gol türü kırılımı için bir sütuna tıklayın'
              : 'Modern dönem (1950–2020) × 15 dakikalık periyot gol yoğunluğu matrisi • Hücrelere tıklayarak inceleyin'
          }
          activeChip={
            crossSelection?.type === 'period'
              ? {
                  label: crossSelection.label,
                  color: '#6366F1',
                  onRemove: () => onSelectCross(null),
                }
              : null
          }
          headerRight={
            <div
              role="group"
              aria-label="Gol dağılımı görünüm modu"
              className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
            >
              <button
                type="button"
                onClick={() => setPeriodViewMode('bars')}
                className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                  periodViewMode === 'bars'
                    ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                    : 'text-[#8B949E] hover:text-[#CBD5E1]'
                }`}
              >
                Periyot Grafiği
              </button>
              <button
                type="button"
                onClick={() => setPeriodViewMode('heatmap')}
                className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                  periodViewMode === 'heatmap'
                    ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                    : 'text-[#8B949E] hover:text-[#CBD5E1]'
                }`}
              >
                Isı Haritası (Matris)
              </button>
            </div>
          }
          onInspect={() =>
            onOpenInspector(
              buildPeriodInspector(
                crossSelection?.type === 'period'
                  ? (crossSelection.value as GoalPeriodKey)
                  : '76-90+ dk',
                overview
              )
            )
          }
          inspectPrompt={
            crossSelection?.type === 'period'
              ? {
                  onClick: () =>
                    onOpenInspector(
                      buildPeriodInspector(
                        crossSelection.value as GoalPeriodKey,
                        overview
                      )
                    ),
                }
              : null
          }
        >
          <div className={periodViewMode === 'heatmap' ? 'h-[360px] w-full' : 'h-[290px] w-full'}>
            <EChart
              option={periodOption}
              notMerge
              onClick={handlePeriodClick}
              onDoubleClick={(p) => {
                const pk =
                  periodViewMode === 'bars'
                    ? overview.periodTotals[p.dataIndex]?.period
                    : (p.data as { cellMeta?: { period: GoalPeriodKey } })?.cellMeta?.period;
                if (pk) onOpenInspector(buildPeriodInspector(pk, overview));
              }}
              ariaLabel="15 dakikalık maç periyotlarına göre gol dağılımı"
            />
          </div>
        </ChartCard>
      </motion.div>

      {/* Row 3: 38% / 62% Split — Donut + Leaderboard */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          custom={7}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-5"
        >
          <ChartCard
            title="Maç Sonuçları Dağılımı"
            subtitle="Tabloyu filtrelemek için bir dilime tıklayın"
            activeChip={
              selectedDonutOutcome
                ? {
                    label:
                      selectedDonutOutcome === 'H'
                        ? 'Ev Sahibi'
                        : selectedDonutOutcome === 'D'
                          ? 'Beraberlik'
                          : 'Deplasman',
                    color:
                      selectedDonutOutcome === 'H'
                        ? '#10B981'
                        : selectedDonutOutcome === 'D'
                          ? '#F59E0B'
                          : '#F43F5E',
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            onInspect={() =>
              onOpenInspector(
                buildVenueOutcomeInspector('home', selectedDonutOutcome, overview)
              )
            }
          >
            <div className="relative h-[255px] w-full">
              <EChart
                option={donutOption}
                onClick={handleDonutClick}
                onMouseOver={(p) => {
                  const found = donutItems[p.dataIndex];
                  if (found) {
                    setHoveredDonut({
                      label: found.name,
                      count: found.value,
                      pct: found.pct,
                      color: found.color,
                    });
                  }
                }}
                onMouseOut={() => setHoveredDonut(null)}
                ariaLabel="Maç sonuçları dağılımı halka grafiği"
              />

              {/* Dynamic Center Metric Overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                <span className="text-[11.5px] font-medium text-[#8B949E]">
                  {activeCenterInfo.label}
                </span>
                <span className="mt-0.5 text-[26px] font-semibold tracking-[-0.03em] text-[#F8FAFC] tabular-nums leading-tight">
                  {formatTrInt(activeCenterInfo.count)}
                </span>
                <span
                  className="mt-0.5 text-[12px] font-semibold tabular-nums"
                  style={{ color: activeCenterInfo.color }}
                >
                  {formatTrPercent(activeCenterInfo.pct, 2)}
                </span>
              </div>
            </div>

            {/* Interactive Legend Pills */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {donutItems.map((item) => {
                const isSelected = selectedDonutOutcome === item.key;
                const isDimmed = selectedDonutOutcome !== null && !isSelected;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() =>
                      toggleOrInspect(
                        {
                          type: 'outcome',
                          value: item.key,
                          label: item.fullName,
                          color: item.color,
                        },
                        () => buildVenueOutcomeInspector('home', item.key, overview)
                      )
                    }
                    className={`pressable flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-all ${
                      isSelected
                        ? 'border-[#6366F1] bg-[#1D2238]'
                        : 'border-[#1E222E] bg-[#0D1017] hover:border-[#2E3446]'
                    } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#94A3B8]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </div>
                    <div className="mt-1 text-[14px] font-semibold text-[#F8FAFC] tabular-nums">
                      {formatTrPercent(item.pct, 2)}
                    </div>
                    <div className="text-[11px] text-[#64748B] tabular-nums">
                      {formatTrInt(item.value)} maç
                    </div>
                  </button>
                );
              })}
            </div>
          </ChartCard>
        </motion.div>

        {/* Right: Leaderboard (Countries / Scorers + Table / Horizontal Bar) */}
        <motion.div
          custom={8}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-7"
        >
          <ChartCard
            title="Tarihin Liderleri: Ülkeler & Golcüler"
            subtitle={
              leaderCategory === 'countries'
                ? 'Uluslararası tarih boyunca en yüksek galibiyet hacmine ulaşan 10 milli takım'
                : 'Kendi kalesine goller hariç resmi uluslararası golcü kayıtlarındaki ilk 10 futbolcu'
            }
            activeChip={
              selectedDonutOutcome
                ? {
                    label:
                      selectedDonutOutcome === 'H'
                        ? 'Ev Sahibi'
                        : selectedDonutOutcome === 'D'
                          ? 'Beraberlik'
                          : 'Deplasman',
                    color:
                      selectedDonutOutcome === 'H'
                        ? '#10B981'
                        : selectedDonutOutcome === 'D'
                          ? '#F59E0B'
                          : '#F43F5E',
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            headerRight={
              <div className="flex flex-wrap items-center gap-2">
                <div
                  role="group"
                  aria-label="Liderlik kategorisi"
                  className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
                >
                  <button
                    type="button"
                    onClick={() => setLeaderCategory('countries')}
                    className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                      leaderCategory === 'countries'
                        ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                        : 'text-[#8B949E] hover:text-[#CBD5E1]'
                    }`}
                  >
                    En Çok Kazanan 10 Ülke
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeaderCategory('scorers')}
                    className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                      leaderCategory === 'scorers'
                        ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                        : 'text-[#8B949E] hover:text-[#CBD5E1]'
                    }`}
                  >
                    En Golcü 10 Futbolcu
                  </button>
                </div>

                <div
                  role="group"
                  aria-label="Görünüm tipi"
                  className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5"
                >
                  <button
                    type="button"
                    onClick={() => setLeaderViewMode('table')}
                    aria-label="Tablo görünümü"
                    aria-pressed={leaderViewMode === 'table'}
                    className={`pressable rounded-md p-1.5 transition-colors ${
                      leaderViewMode === 'table'
                        ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                        : 'text-[#8B949E] hover:text-[#CBD5E1]'
                    }`}
                  >
                    <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLeaderViewMode('chart')}
                    aria-label="Yatay grafik görünümü"
                    aria-pressed={leaderViewMode === 'chart'}
                    className={`pressable rounded-md p-1.5 transition-colors ${
                      leaderViewMode === 'chart'
                        ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                        : 'text-[#8B949E] hover:text-[#CBD5E1]'
                    }`}
                  >
                    <BarChart2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            }
          >
            {leaderViewMode === 'chart' ? (
              <div className="h-[345px] w-full">
                <EChart
                  option={leaderboardBarOption}
                  notMerge
                  onClick={handleLeaderBarClick}
                  ariaLabel={
                    leaderCategory === 'countries'
                      ? 'En çok kazanan 10 ülke yatay grafiği'
                      : 'En golcü 10 futbolcu yatay grafiği'
                  }
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[12.5px]">
                  <caption className="visually-hidden">
                    {leaderCategory === 'countries'
                      ? 'En çok kazanan 10 ülke tablosu'
                      : 'En golcü 10 futbolcu tablosu'}
                  </caption>
                  <thead>
                    <tr className="border-b border-[#1E222E] text-[11px] font-semibold uppercase tracking-[0.04em] text-[#64748B]">
                      <th scope="col" className="pb-2.5 pr-3">İşlem</th>
                      <th scope="col" className="pb-2.5 pr-3">#</th>
                      <th scope="col" className="pb-2.5 pr-3">
                        {leaderCategory === 'countries' ? 'Ülke' : 'Futbolcu'}
                      </th>
                      <th scope="col" className="pb-2.5 pr-3">
                        {leaderCategory === 'countries' ? 'Konfederasyon' : 'Ülke'}
                      </th>
                      <th scope="col" className="pb-2.5 pr-3 text-right">
                        {leaderCategory === 'countries'
                          ? filteredCountries[0]?.displayLabel ?? 'Galibiyet'
                          : 'Gol'}
                      </th>
                      <th scope="col" className="pb-2.5 pr-3 w-[115px]">
                        {leaderCategory === 'countries' ? 'Kazanma Payı' : 'Verimlilik'}
                      </th>
                      <th scope="col" className="pb-2.5 text-right">
                        {leaderCategory === 'countries' ? 'Oran' : 'Gol / Maç'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1A1E29]">
                    {leaderCategory === 'countries'
                      ? filteredCountries.map((c) => (
                          <tr
                            key={c.code}
                            className="group transition-colors hover:bg-[#171B26]/70"
                          >
                            <td className="py-2.5 pr-3">
                              <button
                                type="button"
                                onClick={() => onOpenInspector(buildCountryInspector(c))}
                                aria-label={`${c.name} detaylarını incele`}
                                className="pressable inline-flex items-center gap-1 rounded-md border border-[#232838] bg-[#181C26] px-2 py-1 text-[11px] font-medium text-[#CBD5E1] group-hover:border-[#6366F1]/60 group-hover:bg-[#1D2238] group-hover:text-white"
                              >
                                <Maximize2 className="h-2.5 w-2.5 text-[#818CF8]" aria-hidden="true" />
                                <span>İncele</span>
                              </button>
                            </td>
                            <td className="py-2.5 pr-3 font-semibold text-[#64748B] tabular-nums">
                              {c.rank}
                            </td>
                            <td className="py-2.5 pr-3 font-medium text-[#F8FAFC]">
                              {c.name}
                            </td>
                            <td className="py-2.5 pr-3">
                              <span className="inline-flex rounded-full border border-[#262C3D] bg-[#141824] px-2 py-0.5 text-[10.5px] font-medium text-[#94A3B8]">
                                {c.confederation}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 text-right font-semibold text-[#F8FAFC] tabular-nums">
                              {formatTrInt(c.displayCount)}
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C2130]">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${Math.min(100, c.displayRatio)}%`,
                                    backgroundColor:
                                      c.displayRatio >= 55 ? '#10B981' : '#F59E0B',
                                  }}
                                />
                              </div>
                            </td>
                            <td className="py-2.5 text-right font-semibold tabular-nums text-[#34D399]">
                              {formatTrPercent(c.displayRatio, 1)}
                            </td>
                          </tr>
                        ))
                      : filteredScorers.map((s) => (
                          <tr
                            key={s.name}
                            className={`group transition-colors hover:bg-[#171B26]/70 ${
                              s.matchesPeriodFocus ? '' : 'opacity-45'
                            }`}
                          >
                            <td className="py-2.5 pr-3">
                              <button
                                type="button"
                                onClick={() => onOpenInspector(buildScorerInspector(s))}
                                aria-label={`${s.name} gol profilini incele`}
                                className="pressable inline-flex items-center gap-1 rounded-md border border-[#232838] bg-[#181C26] px-2 py-1 text-[11px] font-medium text-[#CBD5E1] group-hover:border-[#6366F1]/60 group-hover:bg-[#1D2238] group-hover:text-white"
                              >
                                <Maximize2 className="h-2.5 w-2.5 text-[#818CF8]" aria-hidden="true" />
                                <span>İncele</span>
                              </button>
                            </td>
                            <td className="py-2.5 pr-3 font-semibold text-[#64748B] tabular-nums">
                              {s.rank}
                            </td>
                            <td className="py-2.5 pr-3 font-medium text-[#F8FAFC]">
                              {s.name}
                            </td>
                            <td className="py-2.5 pr-3">
                              <span className="inline-flex rounded-full border border-[#262C3D] bg-[#141824] px-2 py-0.5 text-[10.5px] font-medium text-[#94A3B8]">
                                {s.country}
                              </span>
                            </td>
                            <td className="py-2.5 pr-3 text-right font-semibold text-[#F8FAFC] tabular-nums">
                              {formatTrInt(s.displayGoals)}
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C2130]">
                                <div
                                  className="h-full rounded-full transition-all duration-500"
                                  style={{
                                    width: `${Math.min(100, s.goalsPerMatch * 100)}%`,
                                    backgroundColor:
                                      s.goalsPerMatch >= 0.68 ? '#10B981' : '#F59E0B',
                                  }}
                                />
                              </div>
                            </td>
                            <td className="py-2.5 text-right font-semibold tabular-nums text-[#A5B4FC]">
                              {formatTrDecimal(s.goalsPerMatch, 2)}
                            </td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>
            )}
          </ChartCard>
        </motion.div>
      </div>
    </div>
  );
}
