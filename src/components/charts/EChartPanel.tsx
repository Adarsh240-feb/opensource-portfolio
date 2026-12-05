import { useEffect, useId, useRef, useState } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { echarts, ensureEditorialChartTheme } from '@/lib/echarts-theme';
import { useTheme } from '@/components/ThemeProvider';
import { useReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

export interface TableFallback {
  columns: string[];
  rows: (string | number)[][];
}

interface EChartPanelProps {
  title: string;
  subtitle: string;
  ariaLabel: string;
  heightClass?: string;
  className?: string;
  buildOption: (isDark: boolean, reducedMotion: boolean) => EChartsCoreOption;
  onChartClick?: (params: { name?: string; data?: unknown }) => void;
  tableFallback: TableFallback;
  headerAction?: React.ReactNode;
}

export function EChartPanel({
  title,
  subtitle,
  ariaLabel,
  heightClass = 'h-[300px]',
  className,
  buildOption,
  onChartClick,
  tableFallback,
  headerAction,
}: EChartPanelProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<ReturnType<typeof echarts.init> | null>(null);
  const { theme } = useTheme();
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(false);
  const titleId = useId();

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.14 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const el = chartContainerRef.current;
    if (!el) return;

    const isDark = theme === 'dark';
    const themeName = ensureEditorialChartTheme(isDark);
    const chart = echarts.init(el, themeName, { renderer: 'canvas' });
    chartRef.current = chart;

    chart.setOption(buildOption(isDark, reducedMotion), true);

    if (onChartClick) {
      chart.on('click', (params: unknown) => {
        onChartClick(params as { name?: string; data?: unknown });
      });
    }

    const ro = new ResizeObserver(() => {
      chart.resize();
    });
    ro.observe(el);

    return () => {
      ro.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, [inView, theme, reducedMotion, buildOption, onChartClick]);

  return (
    <Card
      ref={wrapperRef}
      aria-labelledby={titleId}
      className={cn(
        'surface-card rounded-3xl border-[var(--line)] bg-[var(--surface)] py-0 gap-0 overflow-hidden',
        className
      )}
    >
      <CardHeader className="px-6 pt-6 pb-3 flex flex-row items-start justify-between gap-4 border-b border-[var(--line)]/60">
        <div>
          <CardTitle
            id={titleId}
            className="font-display text-[18px] font-bold tracking-tight text-[var(--ink)]"
          >
            {title}
          </CardTitle>
          <CardDescription className="mt-0.5 text-[13.5px] text-[var(--muted)]">
            {subtitle}
          </CardDescription>
        </div>
        {headerAction && <div className="flex items-center gap-2 shrink-0">{headerAction}</div>}
      </CardHeader>

      <CardContent className="p-5 sm:p-6">
        <div
          ref={chartContainerRef}
          role="img"
          aria-label={ariaLabel}
          className={cn('w-full', heightClass)}
        />
        {/* Screen-reader accessible data table fallback */}
        <table className="sr-only">
          <caption>{title}</caption>
          <thead>
            <tr>
              {tableFallback.columns.map((col) => (
                <th key={col} scope="col">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableFallback.rows.map((row, idx) => (
              <tr key={idx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
