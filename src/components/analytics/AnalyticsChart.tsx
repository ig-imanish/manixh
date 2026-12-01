import { useEffect, useRef } from 'react';
import * as echarts from 'echarts/core';
import { LineChart } from 'echarts/charts';
import { GridComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import type { EChartsCoreOption, EChartsType } from 'echarts/core';
import type {
  AnalyticsPeriod,
  AnalyticsSeriesPoint,
} from '../../data/analytics';
import './AnalyticsChart.css';

echarts.use([LineChart, GridComponent, TooltipComponent, CanvasRenderer]);

const COLORS = {
  visitors: '#14b8a6',
  pageviews: '#f43f5e',
};

const UI_FONT = "'Figtree', sans-serif";
const MONO_FONT = "'JetBrains Mono', 'Courier New', monospace";

function areaGradient(hex: string): {
  type: 'linear';
  x: number;
  y: number;
  x2: number;
  y2: number;
  colorStops: { offset: number; color: string }[];
} {
  return {
    type: 'linear',
    x: 0,
    y: 0,
    x2: 0,
    y2: 1,
    colorStops: [
      { offset: 0, color: `${hex}46` },
      { offset: 1, color: `${hex}00` },
    ],
  };
}

function formatShortLabel(timestamp: number, hourBucket: boolean): string {
  const date = new Date(timestamp);
  if (hourBucket) {
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatFullLabel(timestamp: number, hourBucket: boolean): string {
  const date = new Date(timestamp);
  if (hourBucket) {
    return new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}

function formatValue(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

function formatAxisValue(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000)
    return `${(value / 1_000).toFixed(value >= 10_000 ? 0 : 1)}k`;
  return String(value);
}

function tooltipFormatter(series: AnalyticsSeriesPoint[], hourBucket: boolean) {
  return (params: unknown) => {
    const rows = params as Array<{
      seriesName?: string;
      value?: number;
      dataIndex?: number;
    }>;
    const index = rows[0]?.dataIndex ?? 0;
    const point = series[index];

    const header = point
      ? `<div style="color:#ffffff;font-family:${UI_FONT};font-weight:500;margin-bottom:4px">${formatFullLabel(point.timestamp, hourBucket)}</div>`
      : '';

    const body = rows
      .map((row) => {
        const color =
          (row.seriesName ?? '').toLowerCase() === 'visitors'
            ? COLORS.visitors
            : COLORS.pageviews;
        return `<div style="display:flex;align-items:center;justify-content:space-between;gap:18px;line-height:1.7">
          <span style="display:inline-flex;align-items:center;gap:6px">
            <span style="width:8px;height:8px;border-radius:50%;background:${color};display:inline-block"></span>
            <span style="color:#b3b3b3">${row.seriesName ?? ''}</span>
          </span>
          <span style="font-family:${MONO_FONT};color:#ffffff">${formatValue(row.value ?? 0)}</span>
        </div>`;
      })
      .join('');

    return header + body;
  };
}

function buildOption(
  period: AnalyticsPeriod,
  series: AnalyticsSeriesPoint[],
): EChartsCoreOption {
  const hourBucket = period === '24h';

  return {
    backgroundColor: 'transparent',
    grid: { left: 10, right: 10, top: 24, bottom: 8, containLabel: true },
    tooltip: {
      trigger: 'axis',
      backgroundColor: 'rgba(26,27,28,0.55)',
      borderColor: '#444444',
      borderWidth: 1.5,
      padding: [8, 12],
      textStyle: { color: '#ffffff', fontFamily: UI_FONT, fontSize: 12 },
      extraCssText:
        'border-radius:0;border-style:dashed;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);',
      axisPointer: {
        type: 'line',
        lineStyle: { color: 'rgba(255,255,255,0.25)' },
      },
      formatter: tooltipFormatter(series, hourBucket),
    },
    legend: { show: false },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: series.map((point) =>
        formatShortLabel(point.timestamp, hourBucket),
      ),
      axisLine: { lineStyle: { color: '#444444' } },
      axisTick: { show: false },
      axisLabel: {
        color: '#999999',
        fontFamily: MONO_FONT,
        fontSize: 10,
        interval: 'auto',
        hideOverlap: true,
      },
    },
    yAxis: {
      type: 'value',
      min: 0,
      splitNumber: 3,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        color: '#999999',
        fontFamily: MONO_FONT,
        fontSize: 10,
        formatter: (value: unknown) => formatAxisValue(Number(value)),
      },
      splitLine: {
        type: 'dashed',
        lineStyle: { color: 'rgba(255,255,255,0.08)' },
      },
    },
    series: [
      {
        name: 'Visitors',
        type: 'line',
        symbol: 'none',
        showSymbol: false,
        data: series.map((point) => point.visitors),
        lineStyle: { width: 2, color: COLORS.visitors, type: 'dotted' },
        itemStyle: { color: COLORS.visitors },
        areaStyle: { color: areaGradient(COLORS.visitors) },
        emphasis: { focus: 'series' },
      },
      {
        name: 'Page Views',
        type: 'line',
        symbol: 'none',
        showSymbol: false,
        data: series.map((point) => point.pageviews),
        lineStyle: { width: 2, color: COLORS.pageviews, type: 'dotted' },
        itemStyle: { color: COLORS.pageviews },
        areaStyle: { color: areaGradient(COLORS.pageviews) },
        emphasis: { focus: 'series' },
      },
    ],
  };
}

interface AnalyticsChartProps {
  period: AnalyticsPeriod;
  series: AnalyticsSeriesPoint[];
}

export default function AnalyticsChart({
  period,
  series,
}: AnalyticsChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<EChartsType | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = echarts.init(container, undefined, { renderer: 'canvas' });
    chartRef.current = chart;

    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(container);

    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption(buildOption(period, series), {
      notMerge: true,
    });
  }, [period, series]);

  return (
    <div
      ref={containerRef}
      className="analytics-chart"
      role="img"
      aria-label={`${period} visitors and page views chart`}
    />
  );
}
