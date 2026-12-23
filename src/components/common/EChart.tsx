import { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import type { ECharts, EChartsCoreOption, ECElementEvent } from 'echarts';

export interface EChartProps {
  option: EChartsCoreOption;
  className?: string;
  style?: React.CSSProperties;
  notMerge?: boolean;
  onClick?: (params: ECElementEvent) => void;
  onDoubleClick?: (params: ECElementEvent) => void;
  onMouseOver?: (params: ECElementEvent) => void;
  onMouseOut?: (params: ECElementEvent) => void;
  onLegendSelectChanged?: (params: { name: string; selected: Record<string, boolean> }) => void;
  ariaLabel?: string;
}

export const DARK_TOOLTIP_BASE = {
  backgroundColor: '#0D1017',
  borderColor: '#262C3D',
  borderWidth: 1,
  borderRadius: 8,
  padding: [10, 14],
  textStyle: {
    color: '#F8FAFC',
    fontFamily: 'Inter, system-ui, sans-serif',
    fontSize: 12,
  },
  extraCssText:
    'box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65); backdrop-filter: blur(10px);',
} as const;

export function EChart({
  option,
  className = '',
  style,
  notMerge = false,
  onClick,
  onDoubleClick,
  onMouseOver,
  onMouseOut,
  onLegendSelectChanged,
  ariaLabel,
}: EChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const instanceRef = useRef<ECharts | null>(null);

  const handlersRef = useRef({
    onClick,
    onDoubleClick,
    onMouseOver,
    onMouseOut,
    onLegendSelectChanged,
  });
  handlersRef.current = {
    onClick,
    onDoubleClick,
    onMouseOver,
    onMouseOut,
    onLegendSelectChanged,
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const chart = echarts.init(el, undefined, { renderer: 'canvas' });
    instanceRef.current = chart;

    chart.on('click', (params) => {
      handlersRef.current.onClick?.(params as ECElementEvent);
    });
    chart.on('dblclick', (params) => {
      handlersRef.current.onDoubleClick?.(params as ECElementEvent);
    });
    chart.on('mouseover', (params) => {
      handlersRef.current.onMouseOver?.(params as ECElementEvent);
    });
    chart.on('mouseout', (params) => {
      handlersRef.current.onMouseOut?.(params as ECElementEvent);
    });
    chart.on('legendselectchanged', (params) => {
      handlersRef.current.onLegendSelectChanged?.(
        params as unknown as { name: string; selected: Record<string, boolean> }
      );
    });

    const observer = new ResizeObserver(() => {
      if (instanceRef.current && !instanceRef.current.isDisposed()) {
        instanceRef.current.resize();
      }
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      chart.dispose();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const chart = instanceRef.current;
    if (!chart || chart.isDisposed()) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const mergedOption: EChartsCoreOption = {
      animation: !prefersReduced,
      animationDuration: prefersReduced ? 0 : 650,
      animationDurationUpdate: prefersReduced ? 0 : 500,
      animationEasing: 'cubicOut',
      animationEasingUpdate: 'cubicOut',
      ...option,
    };

    try {
      chart.setOption(mergedOption, {
        notMerge,
        lazyUpdate: false,
      });
    } catch (error) {
      console.error('ECharts setOption hatası:', error);
    }
  }, [option, notMerge]);

  return (
    <div
      ref={containerRef}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      className={`w-full h-full ${className}`}
      style={style}
    />
  );
}
