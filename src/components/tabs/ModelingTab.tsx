import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import type { EChartsCoreOption, ECElementEvent } from 'echarts';
import { FOOTBALL_DATA } from '../../data/footballData';
import type {
  CrossSelection,
  GlobalFilters,
  InspectorPayload,
  ModelKey,
} from '../../types/dashboard';
import {
  buildConfusionCellInspector,
  buildFeatureInspector,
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

interface ModelingTabProps {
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

export function ModelingTab({
  filters,
  crossSelection,
  onSelectCross,
  onOpenInspector,
}: ModelingTabProps) {
  const [selectedModel, setSelectedModel] = useState<ModelKey>('lightgbm');
  const [gaugeMetric, setGaugeMetric] = useState<'auc' | 'accuracy'>('auc');
  const [matrixView, setMatrixView] = useState<'matrix' | 'sankey'>('matrix');

  const modeling = FOOTBALL_DATA.modeling;
  const lgb = modeling.models.lightgbm;
  const lr = modeling.models.logreg;
  const activeModel = modeling.models[selectedModel];

  const selectedFeatureCol =
    crossSelection?.type === 'feature' ? crossSelection.value : null;

  // --- CHART 1: ROC Curves Comparison ---
  const rocOption = useMemo<EChartsCoreOption>(() => {
    const lgbCoords = lgb.rocCurve.map((p) => [p.fpr, p.tpr, p.threshold]);
    const lrCoords = lr.rocCurve.map((p) => [p.fpr, p.tpr, p.threshold]);
    const diagCoords = [
      [0, 0],
      [1, 1],
    ];

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          lineStyle: { color: '#6366F1', type: 'dashed' },
          crossStyle: { color: '#6366F1', type: 'dashed' },
          label: {
            backgroundColor: '#1D2238',
            color: '#F8FAFC',
            formatter: (p: { value: number }) => formatTrDecimal(p.value, 2),
          },
        },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const rows = arr
            .filter((x: { seriesName?: string }) => x.seriesName !== 'Rastgele Tahmin (0,500)')
            .map((x: { seriesName: string; color: string; value: [number, number, number?] }) => {
              const fpr = x.value[0];
              const tpr = x.value[1];
              const thr = x.value[2];
              return `
                <div style="margin-top:5px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:12px;">
                    <span style="color:${x.color};font-weight:600;">● ${x.seriesName}</span>
                    <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">TPR: ${formatTrDecimal(tpr, 3)}</strong>
                  </div>
                  <div style="font-size:11px;color:#8B949E;font-variant-numeric:tabular-nums;">
                    FPR: ${formatTrDecimal(fpr, 3)}${thr !== undefined ? ` • Eşik Değeri: ${formatTrDecimal(thr, 2)}` : ''}
                  </div>
                </div>
              `;
            })
            .join('');
          return `<div style="font-weight:600;color:#F8FAFC;margin-bottom:2px;">ROC Eşik Analizi</div>${rows}`;
        },
      },
      legend: {
        top: 0,
        left: 0,
        itemWidth: 12,
        itemHeight: 8,
        textStyle: { color: '#CBD5E1', fontSize: 11.5 },
      },
      grid: { left: 16, right: 20, top: 38, bottom: 32, containLabel: true },
      xAxis: {
        type: 'value',
        name: 'Yanlış Pozitif Oranı (FPR)',
        nameLocation: 'middle',
        nameGap: 24,
        nameTextStyle: { color: '#64748B', fontSize: 11 },
        min: 0,
        max: 1,
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (v: number) => formatTrDecimal(v, 1),
        },
      },
      yAxis: {
        type: 'value',
        name: 'Doğru Pozitif Oranı (TPR)',
        nameTextStyle: { color: '#64748B', fontSize: 11 },
        min: 0,
        max: 1,
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#8B949E',
          fontSize: 11,
          formatter: (v: number) => formatTrDecimal(v, 1),
        },
      },
      series: [
        {
          name: 'LightGBM (AUC = 0,726)',
          type: 'line',
          smooth: 0.25,
          showSymbol: false,
          universalTransition: true,
          data: lgbCoords,
          lineStyle: {
            width: selectedModel === 'lightgbm' ? 3 : 2,
            color: '#10B981',
            opacity: selectedModel === 'lightgbm' ? 1 : 0.45,
          },
          itemStyle: { color: '#10B981' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color:
                    selectedModel === 'lightgbm'
                      ? 'rgba(16, 185, 129, 0.24)'
                      : 'rgba(16, 185, 129, 0.06)',
                },
                { offset: 1, color: 'rgba(16, 185, 129, 0)' },
              ],
            },
          },
        },
        {
          name: 'Logistic Regression (AUC = 0,725)',
          type: 'line',
          smooth: 0.25,
          showSymbol: false,
          universalTransition: true,
          data: lrCoords,
          lineStyle: {
            width: selectedModel === 'logreg' ? 3 : 2,
            color: '#F59E0B',
            opacity: selectedModel === 'logreg' ? 1 : 0.5,
          },
          itemStyle: { color: '#F59E0B' },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color:
                    selectedModel === 'logreg'
                      ? 'rgba(245, 158, 11, 0.22)'
                      : 'rgba(245, 158, 11, 0.05)',
                },
                { offset: 1, color: 'rgba(245, 158, 11, 0)' },
              ],
            },
          },
        },
        {
          name: 'Rastgele Tahmin (0,500)',
          type: 'line',
          showSymbol: false,
          data: diagCoords,
          lineStyle: { width: 1.5, type: 'dashed', color: '#64748B' },
          itemStyle: { color: '#64748B' },
        },
      ],
    };
  }, [lgb, lr, selectedModel]);

  // --- CHART 2: Circular Radial Gauge ---
  const gaugeOption = useMemo<EChartsCoreOption>(() => {
    const isAuc = gaugeMetric === 'auc';
    const val = isAuc ? activeModel.rocAuc * 100 : activeModel.accuracy;
    const accent = selectedModel === 'lightgbm' ? '#10B981' : '#F59E0B';

    return {
      series: [
        {
          type: 'gauge',
          startAngle: 215,
          endAngle: -35,
          min: 0,
          max: 100,
          radius: '92%',
          center: ['50%', '58%'],
          progress: {
            show: true,
            roundCap: true,
            width: 14,
            itemStyle: {
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops: [
                  { offset: 0, color: '#6366F1' },
                  { offset: 1, color: accent },
                ],
              },
              shadowBlur: 16,
              shadowColor: `${accent}55`,
            },
          },
          pointer: { show: false },
          axisLine: {
            roundCap: true,
            lineStyle: { width: 14, color: [[1, '#1B2030']] },
          },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { show: false },
          title: {
            show: true,
            offsetCenter: [0, '26%'],
            color: '#8B949E',
            fontSize: 11.5,
            fontWeight: 500,
          },
          detail: {
            valueAnimation: true,
            offsetCenter: [0, '-4%'],
            fontSize: 28,
            fontWeight: 700,
            fontFamily: 'Inter, system-ui, sans-serif',
            color: '#F8FAFC',
            formatter: (v: number) =>
              isAuc ? formatTrDecimal(v / 100, 4) : formatTrPercent(v, 2),
          },
          data: [
            {
              value: val,
              name: isAuc
                ? `${activeModel.shortName} • ROC-AUC`
                : `${activeModel.shortName} • Doğruluk`,
            },
          ],
        },
      ],
    };
  }, [activeModel, gaugeMetric, selectedModel]);

  // --- CHART 3: Confusion Matrix Heatmap OR Prediction Flow Sankey ---
  const confusionOrSankeyOption = useMemo<EChartsCoreOption>(() => {
    const cm = activeModel.confusion;
    const total = cm.tn + cm.fp + cm.fn + cm.tp;

    if (matrixView === 'matrix') {
      const cells = [
        {
          coord: [0, 1],
          count: cm.tn,
          pct: (cm.tn / total) * 100,
          key: 'tn' as const,
          short: 'Doğru Negatif (TN)',
          color: '#4F46E5',
        },
        {
          coord: [1, 1],
          count: cm.fp,
          pct: (cm.fp / total) * 100,
          key: 'fp' as const,
          short: 'Yanlış Pozitif (FP)',
          color: '#3B2A26',
        },
        {
          coord: [0, 0],
          count: cm.fn,
          pct: (cm.fn / total) * 100,
          key: 'fn' as const,
          short: 'Yanlış Negatif (FN)',
          color: '#3B2330',
        },
        {
          coord: [1, 0],
          count: cm.tp,
          pct: (cm.tp / total) * 100,
          key: 'tp' as const,
          short: 'Doğru Pozitif (TP)',
          color: '#0E7A5F',
        },
      ];

      return {
        tooltip: {
          ...DARK_TOOLTIP_BASE,
          formatter: (p: unknown) => {
            const d = (p as { data?: (typeof cells)[number] }).data;
            if (!d) return '';
            return `
              <div style="font-weight:600;color:#F8FAFC;margin-bottom:4px;">${d.short}</div>
              <div style="color:#CBD5E1;font-size:12px;font-variant-numeric:tabular-nums;">
                Maç Adedi: <strong style="color:#F8FAFC;">${formatTrInt(d.count)}</strong> (${formatTrPercent(d.pct, 2)})
              </div>
              <div style="margin-top:4px;font-size:11px;color:#A5B4FC;">Ayrıntılı analiz için hücreye tıklayın</div>
            `;
          },
        },
        grid: { left: 118, right: 20, top: 20, bottom: 48 },
        xAxis: {
          type: 'category',
          name: 'Tahmin Edilen Sınıf',
          nameLocation: 'middle',
          nameGap: 32,
          nameTextStyle: { color: '#64748B', fontSize: 11 },
          data: ['Puan Kaybı (0)', 'Ev Sahibi Galibiyeti (1)'],
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { color: '#CBD5E1', fontSize: 11.5, fontWeight: 500 },
        },
        yAxis: {
          type: 'category',
          data: ['Gerçek: Galibiyet (1)', 'Gerçek: Puan Kaybı (0)'],
          axisLine: { show: false },
          axisTick: { show: false },
          axisLabel: { color: '#CBD5E1', fontSize: 11.5, fontWeight: 500 },
        },
        visualMap: {
          show: false,
          min: 0,
          max: Math.max(cm.tn, cm.fp, cm.fn, cm.tp, 1),
          inRange: {
            color: ['#23283D', '#4F46E5'],
          },
        },
        series: [
          {
            type: 'heatmap',
            data: cells.map((c) => ({
              ...c,
              value: [c.coord[0], c.coord[1], c.count],
              itemStyle: {
                color: c.color,
                borderColor: '#11131A',
                borderWidth: 5,
                borderRadius: 10,
              },
            })),
            label: {
              show: true,
              color: '#F8FAFC',
              lineHeight: 20,
              formatter: (p: { data: (typeof cells)[number] }) =>
                `{big|${formatTrInt(p.data.count)}}\n{pct|${formatTrPercent(p.data.pct, 1)}}\n{sub|${p.data.short.split(' ')[0]} ${p.data.short.split(' ')[1]}}`,
              rich: {
                big: { fontSize: 18, fontWeight: 700, color: '#F8FAFC' },
                pct: { fontSize: 12, fontWeight: 600, color: '#E2E8F0' },
                sub: { fontSize: 10.5, color: '#CBD5E1' },
              },
            },
            emphasis: {
              itemStyle: {
                borderColor: '#818CF8',
                borderWidth: 2,
                shadowBlur: 18,
                shadowColor: 'rgba(99, 102, 241, 0.45)',
              },
            },
          },
        ],
      };
    }

    // Sankey Diagram: Gerçek Sınıf -> Model Tahmini -> Doğru / Hatalı Tahmin
    const correctTotal = cm.tn + cm.tp;
    const wrongTotal = cm.fp + cm.fn;

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'item',
        formatter: (p: unknown) => {
          const item = p as {
            dataType?: string;
            name?: string;
            value?: number;
            data?: { source?: string; target?: string; value?: number; cellKey?: string };
          };
          if (item.dataType === 'edge' && item.data) {
            const pct = ((item.data.value ?? 0) / total) * 100;
            return `
              <div style="font-weight:600;color:#F8FAFC;margin-bottom:4px;">${item.data.source} → ${item.data.target}</div>
              <div style="color:#CBD5E1;font-size:12px;font-variant-numeric:tabular-nums;">
                <strong>${formatTrInt(item.data.value ?? 0)}</strong> maç (${formatTrPercent(pct, 2)})
              </div>
              <div style="margin-top:4px;font-size:11px;color:#A5B4FC;">Tıklayarak detayları inceleyin</div>
            `;
          }
          return `<div style="font-weight:600;color:#F8FAFC;">${item.name}</div><div style="color:#CBD5E1;font-size:12px;margin-top:3px;">${formatTrInt(item.value ?? 0)} maç</div>`;
        },
      },
      series: [
        {
          type: 'sankey',
          left: 8,
          right: 112,
          top: 14,
          bottom: 14,
          nodeWidth: 14,
          nodeGap: 18,
          emphasis: {
            focus: 'adjacency',
            lineStyle: { color: '#6366F1', opacity: 0.78 },
          },
          label: {
            color: '#E2E8F0',
            fontSize: 11,
            fontWeight: 500,
          },
          data: [
            { name: 'Gerçek: Puan Kaybı (0)', itemStyle: { color: '#6366F1' } },
            { name: 'Gerçek: Ev Galibiyeti (1)', itemStyle: { color: '#10B981' } },
            { name: 'Tahmin: Puan Kaybı (0)', itemStyle: { color: '#818CF8' } },
            { name: 'Tahmin: Ev Galibiyeti (1)', itemStyle: { color: '#34D399' } },
            {
              name: `Doğru Tahmin (${formatTrInt(correctTotal)})`,
              itemStyle: { color: '#10B981' },
            },
            {
              name: `Hatalı Tahmin (${formatTrInt(wrongTotal)})`,
              itemStyle: { color: '#F43F5E' },
            },
          ],
          links: [
            {
              source: 'Gerçek: Puan Kaybı (0)',
              target: 'Tahmin: Puan Kaybı (0)',
              value: cm.tn,
              cellKey: 'tn',
              lineStyle: { color: '#6366F1', opacity: 0.42 },
            },
            {
              source: 'Gerçek: Puan Kaybı (0)',
              target: 'Tahmin: Ev Galibiyeti (1)',
              value: cm.fp,
              cellKey: 'fp',
              lineStyle: { color: '#F59E0B', opacity: 0.36 },
            },
            {
              source: 'Gerçek: Ev Galibiyeti (1)',
              target: 'Tahmin: Puan Kaybı (0)',
              value: cm.fn,
              cellKey: 'fn',
              lineStyle: { color: '#F43F5E', opacity: 0.36 },
            },
            {
              source: 'Gerçek: Ev Galibiyeti (1)',
              target: 'Tahmin: Ev Galibiyeti (1)',
              value: cm.tp,
              cellKey: 'tp',
              lineStyle: { color: '#10B981', opacity: 0.48 },
            },
            {
              source: 'Tahmin: Puan Kaybı (0)',
              target: `Doğru Tahmin (${formatTrInt(correctTotal)})`,
              value: cm.tn,
              cellKey: 'tn',
              lineStyle: { color: '#6366F1', opacity: 0.38 },
            },
            {
              source: 'Tahmin: Puan Kaybı (0)',
              target: `Hatalı Tahmin (${formatTrInt(wrongTotal)})`,
              value: cm.fn,
              cellKey: 'fn',
              lineStyle: { color: '#F43F5E', opacity: 0.34 },
            },
            {
              source: 'Tahmin: Ev Galibiyeti (1)',
              target: `Doğru Tahmin (${formatTrInt(correctTotal)})`,
              value: cm.tp,
              cellKey: 'tp',
              lineStyle: { color: '#10B981', opacity: 0.44 },
            },
            {
              source: 'Tahmin: Ev Galibiyeti (1)',
              target: `Hatalı Tahmin (${formatTrInt(wrongTotal)})`,
              value: cm.fp,
              cellKey: 'fp',
              lineStyle: { color: '#F59E0B', opacity: 0.34 },
            },
          ],
          lineStyle: { curveness: 0.5 },
        },
      ],
    };
  }, [activeModel, matrixView]);

  // --- CHART 4: Top 10 Feature Importance ---
  const featureOption = useMemo<EChartsCoreOption>(() => {
    const feats = modeling.features;

    return {
      tooltip: {
        ...DARK_TOOLTIP_BASE,
        trigger: 'axis',
        axisPointer: { type: 'shadow', shadowStyle: { color: 'rgba(99,102,241,0.08)' } },
        formatter: (params: unknown) => {
          const arr = Array.isArray(params) ? params : [params];
          const idx = (arr[0] as { dataIndex?: number })?.dataIndex ?? 0;
          const f = feats[idx];
          if (!f) return '';
          return `
            <div style="font-weight:600;color:#F8FAFC;margin-bottom:4px;">#${f.rank} ${f.turkishLabel}</div>
            <div style="font-family:ui-monospace,monospace;font-size:11px;color:#818CF8;margin-bottom:6px;">Sütun: ${f.columnName} • ${f.category}</div>
            <div style="display:flex;justify-content:space-between;gap:16px;font-size:12px;">
              <span style="color:#CBD5E1;">LightGBM Önem Skoru</span>
              <strong style="color:#F8FAFC;font-variant-numeric:tabular-nums;">${formatTrInt(f.importance)} (${formatTrPercent(f.normalizedPct, 1)})</strong>
            </div>
            <div style="display:flex;justify-content:space-between;gap:16px;font-size:11.5px;margin-top:3px;">
              <span style="color:#94A3B8;">Marjinal Etki</span>
              <strong style="color:${f.direction === 'Pozitif' ? '#34D399' : '#FB7185'};">${f.impactDelta}</strong>
            </div>
          `;
        },
      },
      grid: { left: 10, right: 48, top: 8, bottom: 12, containLabel: true },
      xAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: { color: '#8B949E', fontSize: 11 },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: feats.map((f) => f.turkishLabel),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#E2E8F0',
          fontSize: 11,
          width: 195,
          overflow: 'truncate',
        },
      },
      series: [
        {
          name: 'Önem Skoru',
          type: 'bar',
          barMaxWidth: 18,
          universalTransition: true,
          data: feats.map((f, idx) => ({
            value: f.importance,
            itemStyle: {
              borderRadius: [0, 6, 6, 0],
              opacity:
                selectedFeatureCol && selectedFeatureCol !== f.columnName ? 0.35 : 1,
              color: {
                type: 'linear',
                x: 0,
                y: 0,
                x2: 1,
                y2: 0,
                colorStops:
                  idx < 2
                    ? [
                        { offset: 0, color: '#4F46E5' },
                        { offset: 1, color: '#818CF8' },
                      ]
                    : [
                        { offset: 0, color: '#272D52' },
                        { offset: 1, color: '#6366F1' },
                      ],
              },
            },
          })),
          label: {
            show: true,
            position: 'right',
            color: '#CBD5E1',
            fontSize: 10.5,
            fontWeight: 600,
            formatter: (p: { dataIndex: number }) =>
              formatTrPercent(feats[p.dataIndex]?.normalizedPct ?? 0, 1),
          },
        },
      ],
    };
  }, [modeling.features, selectedFeatureCol]);

  const handleMatrixOrSankeyClick = (params: ECElementEvent) => {
    const dataObj = params.data as {
      key?: 'tn' | 'fp' | 'fn' | 'tp';
      cellKey?: 'tn' | 'fp' | 'fn' | 'tp';
    };
    const key = dataObj?.key ?? dataObj?.cellKey;
    if (!key) return;
    onOpenInspector(buildConfusionCellInspector(selectedModel, key));
  };

  const handleFeatureClick = (params: ECElementEvent) => {
    const feat = modeling.features[params.dataIndex];
    if (!feat) return;
    const sel: CrossSelection = {
      type: 'feature',
      value: feat.columnName,
      label: feat.turkishLabel,
      color: '#6366F1',
    };
    if (filters.clickMode === 'direct-inspect') {
      onSelectCross(sel);
      onOpenInspector(buildFeatureInspector(feat));
      return;
    }
    const isSame = selectedFeatureCol === feat.columnName;
    onSelectCross(isSame ? null : sel);
  };

  return (
    <div id="panel-modeling" role="tabpanel" aria-labelledby="tab-modeling" className="space-y-5">
      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <motion.div custom={0} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="LightGBM ROC-AUC"
            tooltipText="Modern dönem (1950+) test setinde LightGBM modelinin pozitif/negatif sınıfları ayırt etme gücü."
            value={lgb.rocAuc}
            formatter={(v) => formatTrDecimal(v, 4)}
            badgeText={`+${formatTrDecimal(lgb.aucVsRandom, 3)} vs. rastgele`}
            badgeTone="positive"
            caption="En yüksek ayrıştırma gücü"
            sparklineData={[0.5, 0.58, 0.64, 0.69, 0.715, 0.7264]}
            sparklineColor="#10B981"
            onClick={() => setSelectedModel('lightgbm')}
          />
        </motion.div>

        <motion.div custom={1} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="LightGBM Doğruluk"
            tooltipText="LightGBM modelinin 9.352 kronolojik test maçındaki genel isabet oranı."
            value={lgb.accuracy}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={formatTrSignedPoints(lgb.accuracyVsBaseline, 2)}
            badgeTone="positive"
            caption={`vs. baseline ${formatTrPercent(modeling.baselineAccuracy, 2)}`}
            sparklineData={[52.41, 57.2, 61.4, 63.8, 65.1, 65.98]}
            sparklineColor="#10B981"
            onClick={() => setSelectedModel('lightgbm')}
          />
        </motion.div>

        <motion.div custom={2} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Logistic Regression Doğruluk"
            tooltipText="Lojistik Regresyon modelinin aynı kronolojik test setindeki genel isabet oranı."
            value={lr.accuracy}
            formatter={(v) => formatTrPercent(v, 2)}
            badgeText={formatTrSignedPoints(lr.accuracyVsBaseline, 2)}
            badgeTone="warning"
            caption={`vs. baseline ${formatTrPercent(modeling.baselineAccuracy, 2)}`}
            sparklineData={[52.41, 58.1, 62.0, 64.5, 65.6, 66.12]}
            sparklineColor="#F59E0B"
            onClick={() => setSelectedModel('logreg')}
          />
        </motion.div>

        <motion.div custom={3} initial="hidden" animate="visible" variants={CARD_VARIANTS}>
          <KpiSparklineCard
            title="Test Seti Boyutu"
            tooltipText="Kronolojik zaman bölünmesi (veri sızıntısını önlemek için 16.06.2017 sonrası geleceğe yönelik test seti)."
            value={modeling.testSize}
            formatter={(v) => `${formatTrInt(v)} maç`}
            badgeText={`Kesim: ${modeling.cutoffDate}`}
            badgeTone="indigo"
            caption={`Eğitim: ${formatTrInt(modeling.trainSize)} maç`}
            sparklineData={[2800, 4200, 5600, 7100, 8400, 9352]}
            sparklineColor="#6366F1"
            sparklineSecondaryColor="#06B6D4"
          />
        </motion.div>
      </div>

      {/* Row 1: 62% / 38% Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-7"
        >
          <ChartCard
            title="Modellerin ROC Eğrisi Karşılaştırması"
            subtitle="FPR / TPR eşik analizi • Aktif modeli vurgulamak için eğriye veya aşağıdaki seçiciye tıklayın"
            headerRight={
              <div
                role="group"
                aria-label="Aktif model vurgusu"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedModel('lightgbm')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    selectedModel === 'lightgbm'
                      ? 'bg-[#10B981]/20 text-[#34D399] ring-1 ring-[#10B981]/50'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  LightGBM
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedModel('logreg')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    selectedModel === 'logreg'
                      ? 'bg-[#F59E0B]/20 text-[#FBBF24] ring-1 ring-[#F59E0B]/50'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Logistic Regression
                </button>
              </div>
            }
            onInspect={() =>
              onOpenInspector(buildConfusionCellInspector(selectedModel, 'tp'))
            }
          >
            <div className="h-[325px] w-full">
              <EChart
                option={rocOption}
                onClick={(p) => {
                  if (p.seriesName?.includes('LightGBM')) setSelectedModel('lightgbm');
                  else if (p.seriesName?.includes('Logistic')) setSelectedModel('logreg');
                }}
                ariaLabel="LightGBM ve Logistic Regression ROC eğrisi karşılaştırması"
              />
            </div>
          </ChartCard>
        </motion.div>

        {/* Right: Radial Performance Gauge + Precision / Recall / F1 */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-5"
        >
          <ChartCard
            title="Model Performans Göstergesi"
            subtitle={activeModel.summaryNote}
            headerRight={
              <div
                role="group"
                aria-label="Gösterge metriği"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setGaugeMetric('auc')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    gaugeMetric === 'auc'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  ROC-AUC
                </button>
                <button
                  type="button"
                  onClick={() => setGaugeMetric('accuracy')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    gaugeMetric === 'accuracy'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Doğruluk
                </button>
              </div>
            }
          >
            <div className="h-[190px] w-full">
              <EChart
                option={gaugeOption}
                ariaLabel="Model performans dairesel göstergesi"
              />
            </div>

            {/* Compact Precision / Recall / F1 Bars */}
            <div className="mt-2 space-y-3 border-t border-[#1E222E] pt-3.5">
              {activeModel.classes.map((cls, idx) => (
                <div key={cls.label} className="rounded-lg border border-[#1B2030] bg-[#0D1017] p-3">
                  <div className="mb-2 flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[#F8FAFC]">{cls.label}</span>
                    <span className="text-[11px] text-[#8B949E] tabular-nums">
                      Destek: {formatTrInt(cls.support)} maç
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { name: 'Precision', val: cls.precision },
                      { name: 'Recall', val: cls.recall },
                      { name: 'F1-Skor', val: cls.f1 },
                    ].map((m) => (
                      <div key={m.name}>
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="text-[#8B949E]">{m.name}</span>
                          <span className="font-semibold text-[#E2E8F0] tabular-nums">
                            {formatTrDecimal(m.val, 2)}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#1C2130]">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.round(m.val * 100)}%`,
                              backgroundColor: idx === 0 ? '#6366F1' : '#10B981',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        </motion.div>
      </div>

      {/* Row 2: 50% / 50% Split — Confusion Matrix / Sankey + Feature Importance */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <motion.div
          custom={6}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-6"
        >
          <ChartCard
            title="Tahmin Akışı & Hata Matrisi (Confusion Matrix)"
            subtitle={`Aktif model: ${activeModel.shortName} • Detaylı sınıf analizi için bir hücreye veya akışa tıklayın`}
            headerRight={
              <div
                role="group"
                aria-label="Hata matrisi görünümü"
                className="inline-flex rounded-lg border border-[#1E222E] bg-[#0D1017] p-0.5 text-[11.5px]"
              >
                <button
                  type="button"
                  onClick={() => setMatrixView('matrix')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    matrixView === 'matrix'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Hata Matrisi
                </button>
                <button
                  type="button"
                  onClick={() => setMatrixView('sankey')}
                  className={`pressable rounded-md px-2.5 py-1 font-medium transition-colors ${
                    matrixView === 'sankey'
                      ? 'bg-[#1D2238] text-[#F8FAFC] ring-1 ring-[#6366F1]/60'
                      : 'text-[#8B949E] hover:text-[#CBD5E1]'
                  }`}
                >
                  Tahmin Akışı (Sankey)
                </button>
              </div>
            }
            onInspect={() =>
              onOpenInspector(buildConfusionCellInspector(selectedModel, 'tn'))
            }
          >
            <div className="h-[340px] w-full">
              <EChart
                option={confusionOrSankeyOption}
                notMerge
                onClick={handleMatrixOrSankeyClick}
                ariaLabel="Tahmin akışı ve hata matrisi grafiği"
              />
            </div>
          </ChartCard>
        </motion.div>

        {/* Right: Feature Importance */}
        <motion.div
          custom={7}
          initial="hidden"
          animate="visible"
          variants={CARD_VARIANTS}
          className="lg:col-span-6"
        >
          <ChartCard
            title="Maç Sonucunu Etkileyen En Önemli Öznitelikler"
            subtitle="Kronolojik olarak türetilen 10 öznitelik • Açıklama ve sınıf dağılımı için bir çubuğa tıklayın"
            activeChip={
              selectedFeatureCol
                ? {
                    label: selectedFeatureCol,
                    color: '#6366F1',
                    onRemove: () => onSelectCross(null),
                  }
                : null
            }
            onInspect={() => {
              const target =
                modeling.features.find((f) => f.columnName === selectedFeatureCol) ??
                modeling.features[0];
              if (target) onOpenInspector(buildFeatureInspector(target));
            }}
            inspectPrompt={
              selectedFeatureCol
                ? {
                    onClick: () => {
                      const target = modeling.features.find(
                        (f) => f.columnName === selectedFeatureCol
                      );
                      if (target) onOpenInspector(buildFeatureInspector(target));
                    },
                  }
                : null
            }
          >
            <div className="h-[340px] w-full">
              <EChart
                option={featureOption}
                onClick={handleFeatureClick}
                onDoubleClick={(p) => {
                  const feat = modeling.features[p.dataIndex];
                  if (feat) onOpenInspector(buildFeatureInspector(feat));
                }}
                ariaLabel="Maç sonucunu etkileyen en önemli 10 öznitelik grafiği"
              />
            </div>
          </ChartCard>
        </motion.div>
      </div>
    </div>
  );
}
