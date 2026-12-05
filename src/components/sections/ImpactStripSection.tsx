import { lazy, Suspense, useMemo } from 'react';
import CountUp from '@/components/CountUp';
import { Card, CardContent } from '@/components/ui/card';
import { useReducedMotion } from '@/lib/motion';
import type { ResolvedPortfolioData } from '@/data/content';

const SparklineChart = lazy(() =>
  import('@/components/charts/SparklineChart').then((m) => ({
    default: m.SparklineChart,
  }))
);

interface ImpactStripSectionProps {
  data: ResolvedPortfolioData;
}

export function ImpactStripSection({ data }: ImpactStripSectionProps) {
  const reducedMotion = useReducedMotion();

  const monthlySeries = useMemo(() => {
    const countsByMonth = new Map<string, { total: number; merged: number }>();
    const sorted = [...data.patches].sort((a, b) => a.date.localeCompare(b.date));
    for (const p of sorted) {
      const ym = p.date.slice(0, 7);
      const entry = countsByMonth.get(ym) ?? { total: 0, merged: 0 };
      entry.total += 1;
      if (p.status === 'Merged') entry.merged += 1;
      countsByMonth.set(ym, entry);
    }

    let cumTotal = 0;
    let cumMerged = 0;
    const totalTrend: number[] = [];
    const mergedTrend: number[] = [];
    for (const [, v] of [...countsByMonth.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
      cumTotal += v.total;
      cumMerged += v.merged;
      totalTrend.push(cumTotal);
      mergedTrend.push(cumMerged);
    }
    return { totalTrend, mergedTrend };
  }, [data.patches]);

  const cards = [
    {
      label: 'Gerrit Changes',
      value: data.headline.submitted,
      suffix: '',
      subtext: `${data.headline.activeCount} active patches by Akaza24`,
      sparkline: monthlySeries.totalTrend,
      tone: 'tint' as const,
      highlight: false,
    },
    {
      label: 'Patches Merged',
      value: data.headline.merged,
      suffix: '',
      subtext: 'Verified upstream by maintainers',
      sparkline: monthlySeries.mergedTrend,
      tone: 'accent' as const,
      highlight: true,
    },
    {
      label: 'Repos & Extensions',
      value: data.headline.extensionsCount,
      suffix: '+',
      subtext: `MediaWiki Core + ${data.headline.extensionsCount} Wikimedia repos`,
      sparkline: [3, 6, 8, 10, 12, 14, 15, data.headline.extensionsCount],
      tone: 'tint' as const,
      highlight: false,
    },
    {
      label: 'Students Mentored',
      value: data.headline.studentsMentored,
      suffix: '+',
      subtext: 'WikiClub Tech-UIT & workshops',
      sparkline: [6, 12, 18, 26, 34, 41, 47, 50],
      tone: 'accent' as const,
      highlight: false,
    },
  ];

  return (
    <section
      aria-label="Open-source impact metrics"
      className="relative py-14 sm:py-20 border-b border-[var(--line)] bg-[var(--surface-elevated)]/65"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => (
            <Card
              key={card.label}
              className="surface-card surface-card-interactive rounded-3xl border-[var(--line)] bg-[var(--surface)]/90 backdrop-blur-md py-0 gap-0 overflow-hidden"
            >
              <CardContent className="p-6 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      {card.label}
                    </span>
                    {card.highlight && (
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                    )}
                  </div>

                  <div
                    className={`mt-3 font-display text-4xl sm:text-5xl font-bold tracking-[-0.03em] tabular-nums ${
                      card.highlight ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    {reducedMotion ? (
                      <span>
                        {card.value}
                        {card.suffix}
                      </span>
                    ) : (
                      <CountUp
                        from={0}
                        to={card.value}
                        duration={1.3}
                        suffix={card.suffix}
                        easing="easeOut"
                      />
                    )}
                  </div>

                  <p className="mt-1.5 text-[13.5px] text-[var(--muted)]">{card.subtext}</p>
                </div>

                <div className="mt-4 pt-2 border-t border-[var(--line)]/60">
                  <Suspense fallback={<div className="h-11 w-full" aria-hidden="true" />}>
                    <SparklineChart
                      data={card.sparkline}
                      label={`${card.label} trend sparkline`}
                      tone={card.tone}
                    />
                  </Suspense>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
