import { useCallback, useMemo } from 'react';
import type { EChartsCoreOption } from 'echarts/core';
import { echarts, getPaletteSnapshot } from '@/lib/echarts-theme';
import { EChartPanel } from '@/components/charts/EChartPanel';
import { CoconutChip } from '@/components/ui/coconut-chip';
import type { PatchEntry } from '@/data/content';

interface DataVizSectionProps {
  patches: PatchEntry[];
  activeProjectFilter: string;
  onSelectProject: (project: string) => void;
}

export function DataVizSection({
  patches,
  activeProjectFilter,
  onSelectProject,
}: DataVizSectionProps) {
  const analytics = useMemo(() => {
    const byProject = new Map<
      string,
      { merged: number; reviewed: number; open: number; total: number }
    >();
    const byMonth = new Map<string, { total: number; merged: number }>();

    let mergedTotal = 0;
    let reviewedTotal = 0;
    let openTotal = 0;

    for (const p of patches) {
      const proj = byProject.get(p.project) ?? {
        merged: 0,
        reviewed: 0,
        open: 0,
        total: 0,
      };
      proj.total += 1;
      if (p.status === 'Merged') {
        proj.merged += 1;
        mergedTotal += 1;
      } else if (p.status === 'Reviewed') {
        proj.reviewed += 1;
        reviewedTotal += 1;
      } else {
        proj.open += 1;
        openTotal += 1;
      }
      byProject.set(p.project, proj);

      const ym = p.date.slice(0, 7);
      const m = byMonth.get(ym) ?? { total: 0, merged: 0 };
      m.total += 1;
      if (p.status === 'Merged') m.merged += 1;
      byMonth.set(ym, m);
    }

    const projectEntries = [...byProject.entries()].sort((a, b) => b[1].total - a[1].total);
    const monthsSorted = [...byMonth.entries()].sort((a, b) => a[0].localeCompare(b[0]));

    let runningTotal = 0;
    let runningMerged = 0;
    const cumulativeLabels: string[] = [];
    const cumulativeTotalSeries: number[] = [];
    const cumulativeMergedSeries: number[] = [];

    for (const [ym, counts] of monthsSorted) {
      runningTotal += counts.total;
      runningMerged += counts.merged;
      cumulativeLabels.push(ym);
      cumulativeTotalSeries.push(runningTotal);
      cumulativeMergedSeries.push(runningMerged);
    }

    return {
      projectEntries,
      cumulativeLabels,
      cumulativeTotalSeries,
      cumulativeMergedSeries,
      statusCounts: {
        merged: mergedTotal,
        reviewed: reviewedTotal,
        open: openTotal,
      },
    };
  }, [patches]);

  // 1. Cumulative patches over time
  const buildCumulativeOption = useCallback(
    (_isDark: boolean, reducedMotion: boolean): EChartsCoreOption => {
      const pal = getPaletteSnapshot();
      return {
        animation: !reducedMotion,
        animationDuration: 950,
        tooltip: { trigger: 'axis' },
        legend: { top: 0, right: 0 },
        grid: { left: 10, right: 16, top: 36, bottom: 10, containLabel: true },
        xAxis: {
          type: 'category',
          boundaryGap: false,
          data: analytics.cumulativeLabels,
        },
        yAxis: { type: 'value', minInterval: 5 },
        series: [
          {
            name: 'Cumulative Submitted',
            type: 'line',
            smooth: 0.35,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: pal.tint, width: 2.5 },
            itemStyle: { color: pal.tint },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: `${pal.tint}33` },
                { offset: 1, color: `${pal.tint}00` },
              ]),
            },
            data: analytics.cumulativeTotalSeries,
          },
          {
            name: 'Cumulative Merged',
            type: 'line',
            smooth: 0.35,
            symbol: 'circle',
            symbolSize: 6,
            lineStyle: { color: pal.accent, width: 3 },
            itemStyle: { color: pal.accent },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: `${pal.accent}48` },
                { offset: 1, color: `${pal.accent}00` },
              ]),
            },
            data: analytics.cumulativeMergedSeries,
          },
        ],
      };
    },
    [
      analytics.cumulativeLabels,
      analytics.cumulativeMergedSeries,
      analytics.cumulativeTotalSeries,
    ]
  );

  // 4. Sunburst drill-down (MediaWiki Core + extensions -> click filters Patch Ledger)
  const buildSunburstOption = useCallback(
    (_isDark: boolean, reducedMotion: boolean): EChartsCoreOption => {
      const pal = getPaletteSnapshot();
      const coreEntry = analytics.projectEntries.find(([n]) => n === 'MediaWiki Core');
      const extEntries = analytics.projectEntries.filter(([n]) => n !== 'MediaWiki Core');

      const data = [
        ...(coreEntry
          ? [
              {
                name: 'MediaWiki Core',
                value: coreEntry[1].total,
                itemStyle: { color: pal.accent },
              },
            ]
          : []),
        {
          name: 'Extensions',
          itemStyle: { color: pal.tint },
          children: extEntries.map(([name, counts], i) => ({
            name,
            value: counts.total,
            itemStyle: {
              color: pal.isDark
                ? i % 2 === 0
                  ? '#3461D1'
                  : '#274EA8'
                : i % 2 === 0
                  ? '#2353D8'
                  : '#1B41AD',
            },
          })),
        },
      ];

      return {
        animation: !reducedMotion,
        animationDuration: 900,
        tooltip: {
          trigger: 'item',
          formatter: (p: { name: string; value: number }) =>
            `<strong>${p.name}</strong><br/>${p.value} patches · click to filter ledger`,
        },
        series: [
          {
            type: 'sunburst',
            radius: ['16%', '92%'],
            nodeClick: false,
            sort: 'desc',
            itemStyle: {
              borderRadius: 6,
              borderColor: pal.surface,
              borderWidth: 2,
            },
            emphasis: {
              focus: 'ancestor',
            },
            levels: [
              {},
              {
                r0: '16%',
                r: '42%',
                label: {
                  rotate: 'tangential',
                  color: '#ffffff',
                  fontSize: 10.5,
                  fontWeight: 600,
                  formatter: (p: { name: string }) =>
                    p.name === 'MediaWiki Core' ? 'Core' : 'Extensions',
                },
              },
              {
                r0: '44%',
                r: '92%',
                label: {
                  rotate: 'radial',
                  align: 'center',
                  color: '#ffffff',
                  fontSize: 10,
                  minAngle: 18,
                  width: 68,
                  overflow: 'truncate',
                  ellipsis: '…',
                },
              },
            ],
            data,
          },
        ],
      };
    },
    [analytics.projectEntries]
  );

  // 5. Status donut (Merged vs Open vs Reviewed)
  const buildStatusDonutOption = useCallback(
    (_isDark: boolean, reducedMotion: boolean): EChartsCoreOption => {
      const pal = getPaletteSnapshot();
      return {
        animation: !reducedMotion,
        animationDuration: 800,
        tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
        legend: { bottom: 0, left: 'center' },
        series: [
          {
            name: 'Patch Status',
            type: 'pie',
            radius: ['52%', '76%'],
            center: ['50%', '44%'],
            avoidLabelOverlap: true,
            itemStyle: {
              borderRadius: 8,
              borderColor: pal.surface,
              borderWidth: 3,
            },
            label: { show: false },
            data: [
              {
                value: analytics.statusCounts.merged,
                name: 'Merged',
                itemStyle: { color: pal.accent },
              },
              {
                value: analytics.statusCounts.reviewed,
                name: 'Reviewed',
                itemStyle: { color: pal.warn },
              },
              {
                value: analytics.statusCounts.open,
                name: 'Open',
                itemStyle: { color: pal.tint },
              },
            ],
          },
        ],
      };
    },
    [analytics.statusCounts]
  );

  const handleSunburstClick = useCallback(
    (params: { name?: string }) => {
      const clicked = params.name;
      if (!clicked || clicked === 'Extensions') {
        onSelectProject('All');
        return;
      }
      onSelectProject(clicked);
    },
    [onSelectProject]
  );

  return (
    <section
      id="analytics"
      aria-labelledby="analytics-heading"
      className="relative py-20 sm:py-28 bg-[var(--surface-elevated)]/45"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div>
            <h2
              id="analytics-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]"
            >
              Measuring{' '}
              <span className="serif-accent font-normal text-[1.08em] text-[var(--accent)]">
                consistent
              </span>{' '}
              upstream velocity.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {activeProjectFilter !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectProject('All')}
                className="cursor-pointer"
              >
                <CoconutChip tone="accent">
                  Filtered: {activeProjectFilter} ×
                </CoconutChip>
              </button>
            )}
          </div>
        </div>

        {/* 12-column Bento Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart 1: Status Donut (6 cols) */}
          <EChartPanel
            className="lg:col-span-6"
            title="Review Status Distribution"
            subtitle={`${patches.length} total patches across Gerrit review stages`}
            ariaLabel="Donut chart comparing merged, reviewed, and open patches"
            heightClass="h-[350px]"
            buildOption={buildStatusDonutOption}
            tableFallback={{
              columns: ['Status', 'Count'],
              rows: [
                ['Merged', analytics.statusCounts.merged],
                ['Reviewed', analytics.statusCounts.reviewed],
                ['Open', analytics.statusCounts.open],
              ],
            }}
          />

          {/* Chart 2: Interactive Sunburst Drill-Down (6 cols) */}
          <EChartPanel
            className="lg:col-span-6"
            title="Contribution Sunburst"
            subtitle="Click any Core or Extension segment to filter the Patch Ledger"
            ariaLabel="Sunburst diagram of contributions across MediaWiki Core and extensions"
            heightClass="h-[350px]"
            buildOption={buildSunburstOption}
            onChartClick={handleSunburstClick}
            tableFallback={{
              columns: ['Area', 'Patches'],
              rows: analytics.projectEntries.map(([name, v]) => [name, v.total]),
            }}
          />

          {/* Chart 3: Cumulative Patches Over Time (12 cols) */}
          <EChartPanel
            className="lg:col-span-12"
            title="Cumulative Patches Over Time"
            subtitle="Submitted vs merged trajectory across Akaza24's active Gerrit patches"
            ariaLabel="Smooth area line chart showing cumulative submitted and merged patches over time"
            heightClass="h-[300px]"
            buildOption={buildCumulativeOption}
            tableFallback={{
              columns: ['Month', 'Cumulative Submitted', 'Cumulative Merged'],
              rows: analytics.cumulativeLabels.map((m, i) => [
                m,
                analytics.cumulativeTotalSeries[i],
                analytics.cumulativeMergedSeries[i],
              ]),
            }}
          />
        </div>
      </div>
    </section>
  );
}
