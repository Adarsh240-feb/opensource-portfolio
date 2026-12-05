import * as echarts from 'echarts/core';
import { LineChart, PieChart, SunburstChart } from 'echarts/charts';
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  LineChart,
  PieChart,
  SunburstChart,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  CanvasRenderer,
]);

export { echarts };

export interface PaletteSnapshot {
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  accent: string;
  tint: string;
  warn: string;
  isDark: boolean;
}

export function getPaletteSnapshot(): PaletteSnapshot {
  if (typeof window === 'undefined') {
    return {
      bg: '#F4F4F0',
      surface: '#FFFFFF',
      ink: '#14161A',
      muted: '#5B606B',
      line: '#D9D9D2',
      accent: '#0B7B5C',
      tint: '#2353D8',
      warn: '#B45309',
      isDark: false,
    };
  }
  const isDark = document.documentElement.classList.contains('dark');
  const styles = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    styles.getPropertyValue(name).trim() || fallback;

  return {
    bg: read('--bg', isDark ? '#0F1115' : '#F4F4F0'),
    surface: read('--surface', isDark ? '#171A20' : '#FFFFFF'),
    ink: read('--ink', isDark ? '#ECECE6' : '#14161A'),
    muted: read('--muted', isDark ? '#9DA3AE' : '#5B606B'),
    line: read('--line', isDark ? '#2A2F3A' : '#D9D9D2'),
    accent: read('--accent', isDark ? '#34D399' : '#0B7B5C'),
    tint: read('--tint', isDark ? '#6B93FF' : '#2353D8'),
    warn: read('--warn', isDark ? '#F59E0B' : '#B45309'),
    isDark,
  };
}

let registeredThemes = new Set<string>();

export function ensureEditorialChartTheme(isDark: boolean): string {
  const themeName = isDark ? 'adarshk-dark' : 'adarshk-light';
  if (registeredThemes.has(themeName)) return themeName;

  const p = isDark
    ? {
        ink: '#ECECE6',
        muted: '#9DA3AE',
        line: '#2A2F3A',
        surface: '#171A20',
        accent: '#34D399',
        tint: '#6B93FF',
        warn: '#F59E0B',
      }
    : {
        ink: '#14161A',
        muted: '#5B606B',
        line: '#D9D9D2',
        surface: '#FFFFFF',
        accent: '#0B7B5C',
        tint: '#2353D8',
        warn: '#B45309',
      };

  echarts.registerTheme(themeName, {
    color: [p.accent, p.tint, p.warn, '#8B5CF6', '#EC4899', '#14B8A6'],
    backgroundColor: 'transparent',
    textStyle: {
      fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif',
      color: p.ink,
    },
    title: {
      textStyle: {
        fontFamily: '"Space Grotesk", ui-sans-serif, sans-serif',
        color: p.ink,
      },
      subtextStyle: {
        color: p.muted,
      },
    },
    tooltip: {
      backgroundColor: p.surface,
      borderColor: p.line,
      borderWidth: 1,
      textStyle: {
        color: p.ink,
        fontSize: 13,
      },
    },
    legend: {
      textStyle: {
        color: p.muted,
        fontSize: 12,
      },
    },
    categoryAxis: {
      axisLine: { lineStyle: { color: p.line } },
      axisTick: { show: false },
      axisLabel: { color: p.muted, fontSize: 12 },
      splitLine: { lineStyle: { color: p.line, type: 'dashed' } },
    },
    valueAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { color: p.muted, fontSize: 12 },
      splitLine: { lineStyle: { color: p.line, type: 'dashed' } },
    },
  });

  registeredThemes.add(themeName);
  return themeName;
}
