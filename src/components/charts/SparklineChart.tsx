import { useEffect, useRef } from 'react';
import { echarts, ensureEditorialChartTheme, getPaletteSnapshot } from '@/lib/echarts-theme';
import { useTheme } from '@/components/ThemeProvider';
import { useReducedMotion } from '@/lib/motion';

interface SparklineChartProps {
  data: number[];
  label: string;
  tone?: 'accent' | 'tint';
}

export function SparklineChart({ data, label, tone = 'accent' }: SparklineChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const palette = getPaletteSnapshot();
    const themeName = ensureEditorialChartTheme(theme === 'dark');
    const chart = echarts.init(el, themeName, { renderer: 'canvas' });
    const color = tone === 'accent' ? palette.accent : palette.tint;

    chart.setOption({
      animation: !reducedMotion,
      animationDuration: 700,
      grid: { left: 2, right: 2, top: 4, bottom: 2 },
      xAxis: {
        type: 'category',
        show: false,
        data: data.map((_, i) => i),
      },
      yAxis: {
        type: 'value',
        show: false,
        min: 0,
      },
      tooltip: { show: false },
      series: [
        {
          type: 'line',
          data,
          smooth: 0.42,
          symbol: 'none',
          lineStyle: { color, width: 2 },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: `${color}40` },
              { offset: 1, color: `${color}00` },
            ]),
          },
        },
      ],
    });

    const ro = new ResizeObserver(() => {
      chart.resize();
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      chart.dispose();
    };
  }, [data, theme, tone, reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={label}
      className="h-11 w-full"
    />
  );
}
