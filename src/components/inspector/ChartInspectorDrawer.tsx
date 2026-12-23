import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Lightbulb, Sparkles, X } from 'lucide-react';
import type { EChartsCoreOption } from 'echarts';
import type { InspectorPayload } from '../../types/dashboard';
import { DARK_TOOLTIP_BASE, EChart } from '../common/EChart';
import { formatTrDecimal, formatTrInt, formatTrPercent } from '../../utils/formatters';

interface ChartInspectorDrawerProps {
  payload: InspectorPayload | null;
  onClose: () => void;
  onApplyFilter?: (action: NonNullable<InspectorPayload['applyFilterAction']>) => void;
}

export function ChartInspectorDrawer({
  payload,
  onClose,
  onApplyFilter,
}: ChartInspectorDrawerProps) {
  const [metricMode, setMetricMode] = useState<'count' | 'pct'>('count');
  const [applied, setApplied] = useState(false);
  const titleId = useId();
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMetricMode('count');
    setApplied(false);
  }, [payload?.id]);

  useEffect(() => {
    if (!payload) return;
    const invoker = document.activeElement as HTMLElement | null;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    // Move keyboard focus into the inspector drawer cleanly
    const timer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(timer);
      invoker?.focus?.();
    };
  }, [payload, onClose]);

  const primaryOption = useMemo<EChartsCoreOption>(() => {
    if (!payload) return {};
    const isPct = metricMode === 'pct';
    const categories = payload.primarySeries.map((s) => s.label);
    const values = payload.primarySeries.map((s) => ({
      value: isPct ? s.pctValue : s.countValue,
      itemStyle: {
        color: s.color,
        borderRadius: [6, 6, 0, 0],
        opacity: s.highlighted === false ? 0.45 : 1,
        shadowBlur: s.highlighted ? 16 : 0,
        shadowColor: s.highlighted ? `${s.color}55` : 'transparent',
      },
    }));

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
          shadowStyle: { color: 'rgba(99, 102, 241, 0.08)' },
        },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const first = arr[0] as { dataIndex?: number };
          const item = payload.primarySeries[first?.dataIndex ?? 0];
          if (!item) return '';
          return `
            <div style="font-weight:600;margin-bottom:6px;color:#F8FAFC;">${item.label}</div>
            <div style="display:flex;justify-content:space-between;gap:18px;color:#CBD5E1;">
              <span>Adet:</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(item.countValue)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:18px;color:#CBD5E1;margin-top:2px;">
              <span>Oran:</span>
              <strong style="color:#818CF8;font-variant-numeric:tabular-nums;">${formatTrPercent(item.pctValue, 2)}</strong>
            </div>
          `;
        },
      },
      grid: { left: 16, right: 18, top: 28, bottom: 52, containLabel: true },
      dataZoom:
        payload.primarySeries.length > 4
          ? [
              {
                type: 'slider',
                height: 16,
                bottom: 6,
                borderColor: '#1E222E',
                backgroundColor: '#0D1017',
                fillerColor: 'rgba(99, 102, 241, 0.25)',
                handleStyle: { color: '#6366F1', borderColor: '#A5B4FC' },
                textStyle: { color: '#8B949E', fontSize: 10 },
                moveHandleSize: 4,
              },
            ]
          : undefined,
      xAxis: {
        type: 'category',
        data: categories,
        axisLine: { lineStyle: { color: '#1E222E' } },
        axisTick: { show: false },
        axisLabel: { color: '#94A3B8', fontSize: 11.5, interval: 0 },
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (val: number) => (isPct ? `%${formatTrDecimal(val, 0)}` : formatTrInt(val)),
        },
      },
      series: [
        {
          type: 'bar',
          barMaxWidth: 46,
          data: values,
          universalTransition: true,
          label: {
            show: true,
            position: 'top',
            color: '#E2E8F0',
            fontSize: 11,
            fontWeight: 600,
            formatter: (p: { value: number }) =>
              isPct ? formatTrPercent(p.value, 1) : formatTrInt(p.value),
          },
        },
      ],
    };
  }, [payload, metricMode]);

  const drilldownOption = useMemo<EChartsCoreOption>(() => {
    if (!payload) return {};
    const labels = payload.drilldownData.map((d) => d.label);

    if (payload.drilldownType === 'line') {
      return {
        tooltip: {
          ...DARK_TOOLTIP_BASE,
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            lineStyle: { color: '#6366F1', type: 'dashed' },
            crossStyle: { color: '#6366F1' },
            label: { backgroundColor: '#1D2238', color: '#F8FAFC' },
          },
          formatter: (params: unknown) => {
            const arr = Array.isArray(params) ? params : [params];
            const first = arr[0] as { dataIndex?: number };
            const pt = payload.drilldownData[first?.dataIndex ?? 0];
            if (!pt) return '';
            const formattedVal =
              pt.unit === '%'
                ? formatTrPercent(pt.value, 1)
                : `${formatTrDecimal(pt.value, pt.value % 1 === 0 ? 0 : 2)} ${pt.unit ?? ''}`;
            return `<div style="font-weight:600;color:#F8FAFC;">${pt.label}</div><div style="margin-top:4px;color:#A5B4FC;font-weight:600;font-variant-numeric:tabular-nums;">${formattedVal}</div>`;
          },
        },
        grid: { left: 12, right: 16, top: 20, bottom: 26, containLabel: true },
        xAxis: {
          type: 'category',
          data: labels,
          boundaryGap: false,
          axisLine: { lineStyle: { color: '#1E222E' } },
          axisLabel: { color: '#8B949E', fontSize: 11 },
        },
        yAxis: {
          type: 'value',
          splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
          axisLabel: { color: '#8B949E', fontSize: 11 },
        },
        series: [
          {
            type: 'line',
            smooth: 0.35,
            symbol: 'circle',
            symbolSize: 7,
            data: payload.drilldownData.map((d) => d.value),
            lineStyle: { width: 2.5, color: payload.categoryColor },
            itemStyle: { color: payload.categoryColor, borderColor: '#0D1017', borderWidth: 2 },
            areaStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 0,
                y2: 1,
                colorStops: [
                  { offset: 0, color: `${payload.categoryColor}40` },
                  { offset: 1, color: `${payload.categoryColor}00` },
                ],
              },
            },
          },
        ],
      };
    }

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.08)' } },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const first = arr[0] as { dataIndex?: number };
          const pt = payload.drilldownData[first?.dataIndex ?? 0];
          if (!pt) return '';
          const valStr =
            pt.unit === '%'
              ? formatTrPercent(pt.value, 1)
              : pt.value % 1 === 0
                ? `${formatTrInt(pt.value)} ${pt.unit ?? ''}`
                : `${formatTrDecimal(pt.value, 2)} ${pt.unit ?? ''}`;
          return `<div style="font-weight:600;color:#F8FAFC;">${pt.label}</div><div style="margin-top:4px;color:#CBD5E1;font-variant-numeric:tabular-nums;">${valStr}</div>`;
        },
      },
      grid: { left: 10, right: 32, top: 10, bottom: 10, containLabel: true },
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
        axisLabel: { color: '#CBD5E1', fontSize: 11.5 },
      },
      series: [
        {
          type: 'bar',
          barMaxWidth: 20,
          data: payload.drilldownData.map((d) => ({
            value: d.value,
            itemStyle: {
              color: d.color ?? '#6366F1',
              borderRadius: [0, 6, 6, 0],
            },
          })),
          label: {
            show: true,
            position: 'right',
            color: '#E2E8F0',
            fontSize: 11,
            fontWeight: 600,
            formatter: (p: { dataIndex: number; value: number }) => {
              const unit = payload.drilldownData[p.dataIndex]?.unit ?? '';
              if (unit === '%') return formatTrPercent(p.value, 0);
              if (unit.includes('puan') && p.value < 1) return '0 puan';
              return p.value % 1 === 0 ? formatTrInt(p.value) : formatTrDecimal(p.value, 2);
            },
          },
        },
      ],
    };
  }, [payload]);

  const handleApply = () => {
    if (!payload?.applyFilterAction || !onApplyFilter) return;
    onApplyFilter(payload.applyFilterAction);
    setApplied(true);
    window.setTimeout(() => onClose(), 320);
  };

  return (
    <AnimatePresence>
      {payload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-[4px]"
            aria-hidden="true"
          />

          {/* Slide-over Inspector Panel */}
          <motion.aside
            initial={{ x: '100%', opacity: 0.7 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.7 }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            style={{ overscrollBehavior: 'contain' }}
            className="obsidian-glass relative z-10 flex h-full w-full max-w-[660px] flex-col overflow-hidden border-l border-white/10 bg-[#11131A]/95"
          >
            {/* Header */}
            <div className="inspector-grid-bg border-b border-[#1E222E] px-6 py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-medium text-[#8B949E]">
                    <Sparkles className="h-3.5 w-3.5 text-[#818CF8]" aria-hidden="true" />
                    <span>Grafik İnceleme Arayüzü</span>
                    <span className="text-[#475569]">•</span>
                    <span className="text-[#A5B4FC]">{payload.breadcrumb}</span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    <h1
                      id={titleId}
                      className="text-[20px] font-semibold tracking-[-0.025em] text-[#F8FAFC] leading-snug"
                    >
                      {payload.title}
                    </h1>
                    <span
                      style={{
                        borderColor: `${payload.categoryColor}66`,
                        backgroundColor: `${payload.categoryColor}1E`,
                        color: payload.categoryColor,
                      }}
                      className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold"
                    >
                      {payload.categoryLabel}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[12.5px] text-[#94A3B8] leading-relaxed">
                    {payload.subtitle}
                  </p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Grafik inceleme panelini kapat"
                  className="pressable shrink-0 rounded-lg border border-[#262C3D] bg-[#181C26] p-2 text-[#94A3B8] hover:border-[#3A435C] hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* 3 Micro-KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {payload.kpis.map((kpi, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#1E222E] bg-[#0D1017] px-3.5 py-3"
                  >
                    <div className="text-[11px] font-medium text-[#8B949E]">{kpi.label}</div>
                    <div
                      className={`mt-1 text-[19px] font-semibold tracking-[-0.02em] tabular-nums ${
                        kpi.deltaTone === 'positive'
                          ? 'text-[#34D399]'
                          : kpi.deltaTone === 'negative'
                            ? 'text-[#FB7185]'
                            : 'text-[#F8FAFC]'
                      }`}
                      style={kpi.accent ? { color: kpi.accent } : undefined}
                    >
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Primary Expanded Interactive Chart */}
              <div className="rounded-xl border border-[#1E222E] bg-[#0D1017]/80 p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[13.5px] font-semibold text-[#F8FAFC]">
                    {payload.primaryChartTitle}
                  </h2>
                  <div
                    role="group"
                    aria-label="Ölçüm modu"
                    className="inline-flex rounded-md border border-[#1E222E] bg-[#11131A] p-0.5 text-[11.5px]"
                  >
                    <button
                      type="button"
                      onClick={() => setMetricMode('count')}
                      className={`pressable rounded px-2.5 py-1 font-medium transition-colors ${
                        metricMode === 'count'
                          ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                          : 'text-[#8B949E] hover:text-[#CBD5E1]'
                      }`}
                    >
                      {payload.primaryChartModeLabels?.[0] ?? 'Adet'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMetricMode('pct')}
                      className={`pressable rounded px-2.5 py-1 font-medium transition-colors ${
                        metricMode === 'pct'
                          ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                          : 'text-[#8B949E] hover:text-[#CBD5E1]'
                      }`}
                    >
                      {payload.primaryChartModeLabels?.[1] ?? 'Oran (%)'}
                    </button>
                  </div>
                </div>

                <div className="h-[245px] w-full">
                  <EChart
                    option={primaryOption}
                    ariaLabel={payload.primaryChartTitle}
                  />
                </div>
              </div>

              {/* Contextual Drill-Down Sub-Chart */}
              <div className="rounded-xl border border-[#1E222E] bg-[#0D1017]/80 p-4">
                <h2 className="mb-3 text-[13.5px] font-semibold text-[#F8FAFC]">
                  {payload.drilldownTitle}
                </h2>
                <div className="h-[205px] w-full">
                  <EChart
                    option={drilldownOption}
                    notMerge
                    ariaLabel={payload.drilldownTitle}
                  />
                </div>
              </div>

              {/* Analyst Summary Box */}
              <div className="rounded-xl border border-[#6366F1]/25 bg-gradient-to-br from-[#161929] to-[#11131A] p-4">
                <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold text-[#C7D2FE]">
                  <Lightbulb className="h-4 w-4 text-[#FBBF24]" aria-hidden="true" />
                  <span>Analist Özeti & Veri İçgörüleri</span>
                </div>
                <ul className="space-y-2 text-[12.5px] leading-relaxed text-[#CBD5E1]">
                  {payload.insights.map((text, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6366F1]"
                        aria-hidden="true"
                      />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E222E] bg-[#0D1017]/90 px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="pressable rounded-lg border border-[#262C3D] bg-[#181C26] px-4 py-2 text-[12.5px] font-medium text-[#CBD5E1] hover:border-[#3A435C] hover:text-white"
              >
                Kapat (Esc)
              </button>

              {payload.applyFilterAction && onApplyFilter && (
                <button
                  type="button"
                  onClick={handleApply}
                  className="pressable inline-flex items-center gap-2 rounded-lg bg-[#6366F1] px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_6px_20px_rgba(99,102,241,0.4)] hover:bg-[#5558E6]"
                >
                  {applied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Global Filtre Uygulandı</span>
                    </>
                  ) : (
                    <span>Bu Seçimi Global Filtre Olarak Uygula</span>
                  )}
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
