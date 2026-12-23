import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import type { EChartsCoreOption } from 'echarts';
import { EChart } from './EChart';
import { AnimatedNumber } from './AnimatedNumber';

export interface KpiSparklineCardProps {
  title: string;
  tooltipText: string;
  value: number;
  formatter: (v: number) => string;
  badgeText?: string;
  badgeTone?: 'positive' | 'negative' | 'warning' | 'indigo' | 'neutral';
  caption: string;
  sparklineData: number[];
  sparklineColor: string;
  sparklineSecondaryColor?: string;
  onClick?: () => void;
}

const BADGE_CLASSES: Record<NonNullable<KpiSparklineCardProps['badgeTone']>, string> = {
  positive: 'bg-[#10B981]/12 text-[#34D399] border border-[#10B981]/25',
  negative: 'bg-[#F43F5E]/12 text-[#FB7185] border border-[#F43F5E]/25',
  warning: 'bg-[#F59E0B]/12 text-[#FBBF24] border border-[#F59E0B]/25',
  indigo: 'bg-[#6366F1]/14 text-[#A5B4FC] border border-[#6366F1]/30',
  neutral: 'bg-[#1E222E] text-[#CBD5E1] border border-[#2E3446]',
};

export function KpiSparklineCard({
  title,
  tooltipText,
  value,
  formatter,
  badgeText,
  badgeTone = 'positive',
  caption,
  sparklineData,
  sparklineColor,
  sparklineSecondaryColor,
  onClick,
}: KpiSparklineCardProps) {
  const [showInfo, setShowInfo] = useState(false);

  const sparkOption = useMemo<EChartsCoreOption>(() => {
    const safeData = sparklineData.length >= 2 ? sparklineData : [0, 0];
    const min = Math.min(...safeData);
    const max = Math.max(...safeData);
    const pad = max === min ? 1 : (max - min) * 0.16;

    return {
      grid: { left: 0, right: 0, top: 6, bottom: 2 },
      xAxis: {
        type: 'category',
        show: false,
        boundaryGap: false,
        data: safeData.map((_, i) => i),
      },
      yAxis: {
        type: 'value',
        show: false,
        min: min - pad,
        max: max + pad,
      },
      tooltip: { show: false },
      series: [
        {
          type: 'line',
          data: safeData,
          smooth: 0.42,
          showSymbol: false,
          universalTransition: true,
          lineStyle: {
            width: 2,
            color: sparklineSecondaryColor
              ? {
                  type: 'linear',
                  x: 0,
                  y: 0,
                  x2: 1,
                  y2: 0,
                  colorStops: [
                    { offset: 0, color: sparklineColor },
                    { offset: 1, color: sparklineSecondaryColor },
                  ],
                }
              : sparklineColor,
          },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: `${sparklineSecondaryColor ?? sparklineColor}38` },
                { offset: 1, color: `${sparklineSecondaryColor ?? sparklineColor}00` },
              ],
            },
          },
        },
      ],
    };
  }, [sparklineData, sparklineColor, sparklineSecondaryColor]);

  return (
    <article
      onClick={onClick}
      className={`obsidian-card relative flex flex-col justify-between p-5 min-h-[172px] ${
        onClick ? 'cursor-pointer' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <h2 className="text-[13px] font-medium text-[#8B949E] tracking-[-0.01em] leading-snug">
            {title}
          </h2>
          <div className="relative">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setShowInfo((prev) => !prev);
              }}
              onMouseEnter={() => setShowInfo(true)}
              onMouseLeave={() => setShowInfo(false)}
              onFocus={() => setShowInfo(true)}
              onBlur={() => setShowInfo(false)}
              aria-label={`${title} hakkında bilgi`}
              className="p-1 -m-1 rounded-md text-[#64748B] hover:text-[#CBD5E1] transition-colors"
            >
              <Info className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            {showInfo && (
              <div
                role="tooltip"
                className="obsidian-glass absolute right-0 top-6 z-30 w-60 rounded-lg px-3 py-2 text-[11.5px] leading-relaxed text-[#E2E8F0] pointer-events-none"
              >
                {tooltipText}
              </div>
            )}
          </div>
        </div>

        <div className="text-[30px] font-semibold tracking-[-0.03em] text-[#F8FAFC] leading-none mb-2.5">
          <AnimatedNumber value={value} formatter={formatter} />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] leading-snug">
          {badgeText && (
            <span
              className={`inline-flex items-center px-1.5 py-0.5 rounded-md font-medium tabular-nums ${BADGE_CLASSES[badgeTone]}`}
            >
              {badgeText}
            </span>
          )}
          <span className="text-[#8B949E] truncate">{caption}</span>
        </div>
      </div>

      <div className="h-[42px] w-full mt-3 -mx-1 overflow-hidden">
        <EChart option={sparkOption} ariaLabel={`${title} trend grafiği`} />
      </div>
    </article>
  );
}
