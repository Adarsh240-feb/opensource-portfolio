import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight, Filter, Search, X } from 'lucide-react';
import type { PatchEntry, PatchStatus } from '@/data/content';
import { CoconutChip } from '@/components/ui/coconut-chip';
import { CoconutSegmentedControl } from '@/components/ui/coconut-segmented-control';
import { CoconutButton } from '@/components/ui/coconut-button';
import { MOTION_EASING, useReducedMotion } from '@/lib/motion';

interface PatchLedgerSectionProps {
  patches: PatchEntry[];
  projectFilter: string;
  onProjectFilterChange: (project: string) => void;
  statusFilter: 'All' | PatchStatus;
  onStatusFilterChange: (status: 'All' | PatchStatus) => void;
}

function formatMonthHeading(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  const date = new Date(Date.UTC(y, (m || 1) - 1, 1));
  return date.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function PatchLedgerSection({
  patches,
  projectFilter,
  onProjectFilterChange,
  statusFilter,
  onStatusFilterChange,
}: PatchLedgerSectionProps) {
  const [query, setQuery] = useState('');
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const projects = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of patches) {
      counts.set(p.project, (counts.get(p.project) ?? 0) + 1);
    }
    return ['All', ...[...counts.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)];
  }, [patches]);

  const statusCounts = useMemo(() => {
    const base = patches.filter(
      (p) => projectFilter === 'All' || p.project === projectFilter
    );
    return {
      All: base.length,
      Merged: base.filter((p) => p.status === 'Merged').length,
      Reviewed: base.filter((p) => p.status === 'Reviewed').length,
      Open: base.filter((p) => p.status === 'Open').length,
    };
  }, [patches, projectFilter]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...patches]
      .filter((p) => {
        if (projectFilter !== 'All' && p.project !== projectFilter) return false;
        if (statusFilter !== 'All' && p.status !== statusFilter) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.project.toLowerCase().includes(q) ||
          p.phabTicket.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [patches, projectFilter, statusFilter, query]);

  const groupedByMonth = useMemo(() => {
    const groups = new Map<string, PatchEntry[]>();
    for (const p of filtered) {
      const ym = p.date.slice(0, 7);
      const arr = groups.get(ym) ?? [];
      arr.push(p);
      groups.set(ym, arr);
    }
    return [...groups.entries()].sort((a, b) => b[0].localeCompare(a[0]));
  }, [filtered]);

  // Anime.js v4 staggered transition (capped to first 10 rows for snappy feel)
  useEffect(() => {
    if (reducedMotion || !listContainerRef.current) return;
    const rows = Array.from(
      listContainerRef.current.querySelectorAll('.ledger-row')
    ).slice(0, 10);
    if (rows.length === 0) return;

    const anim = animate(rows, {
      y: [12, 0],
      opacity: [0, 1],
      duration: 300,
      ease: MOTION_EASING,
      delay: stagger(22, { start: 0 }),
    });

    return () => {
      anim.revert();
    };
  }, [projectFilter, statusFilter, query, reducedMotion]);

  const toneForStatus = (status: PatchStatus) => {
    if (status === 'Merged') return 'merged' as const;
    if (status === 'Open') return 'open' as const;
    return 'reviewed' as const;
  };

  return (
    <section
      id="ledger"
      aria-labelledby="ledger-heading"
      className="relative py-24 sm:py-32 border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div>
            <h2
              id="ledger-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]"
            >
              Every changeset,{' '}
              <span className="serif-accent font-normal text-[1.08em] text-[var(--accent)]">
                indexed
              </span>{' '}
              by month.
            </h2>
          </div>

          <p className="font-mono text-[12.5px] text-[var(--muted)]">
            Showing <strong className="text-[var(--ink)]">{filtered.length}</strong> of{' '}
            {patches.length} patches
          </p>
        </div>

        {/* Filter Controls */}
        <div className="surface-card rounded-3xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CoconutSegmentedControl
              ariaLabel="Filter patches by review status"
              value={statusFilter}
              onChange={onStatusFilterChange}
              options={[
                { value: 'All', label: 'All', count: statusCounts.All },
                { value: 'Merged', label: 'Merged', count: statusCounts.Merged },
                { value: 'Reviewed', label: 'Reviewed', count: statusCounts.Reviewed },
                { value: 'Open', label: 'Open', count: statusCounts.Open },
              ]}
            />

            <div className="relative w-full md:w-72">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, ticket, summary..."
                aria-label="Search patches"
                className="w-full rounded-full border border-[var(--line)] bg-[var(--bg)] pl-10 pr-8 py-2 text-[13.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Project filter chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)] shrink-0 mr-1">
              <Filter className="h-3 w-3" />
              Project:
            </span>
            {projects.map((proj) => {
              const active = projectFilter === proj;
              return (
                <button
                  key={proj}
                  type="button"
                  onClick={() => onProjectFilterChange(proj)}
                  aria-pressed={active}
                  className="shrink-0 cursor-pointer"
                >
                  <CoconutChip
                    tone={active ? 'accent' : 'neutral'}
                    interactive
                    active={active}
                  >
                    {proj}
                  </CoconutChip>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Ledger List */}
        <div ref={listContainerRef} className="space-y-10">
          {groupedByMonth.length === 0 ? (
            <div className="surface-card rounded-3xl p-10 text-center">
              <p className="font-display text-lg font-semibold">No matching patches</p>
              <p className="mt-1 text-[14.5px] text-[var(--muted)]">
                Try clearing your project, status, or search filter.
              </p>
              <CoconutButton
                variant="soft"
                size="sm"
                className="mt-4"
                onClick={() => {
                  onProjectFilterChange('All');
                  onStatusFilterChange('All');
                  setQuery('');
                }}
              >
                Reset filters
              </CoconutButton>
            </div>
          ) : (
            groupedByMonth.map(([ym, items]) => (
              <div key={ym}>
                <div className="sticky top-16 z-20 -mx-2 px-2 py-2.5 bg-[var(--bg)]/90 backdrop-blur-md flex items-center justify-between border-b border-[var(--line)] mb-3">
                  <h3 className="font-display text-[17px] font-bold tracking-tight text-[var(--ink)]">
                    {formatMonthHeading(ym)}
                  </h3>
                  <span className="font-mono text-[12px] text-[var(--muted)]">
                    {items.length} {items.length === 1 ? 'patch' : 'patches'}
                  </span>
                </div>

                <div className="divide-y divide-[var(--line)] rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-soft)] overflow-hidden">
                  {items.map((patch) => (
                    <article
                      key={patch.id}
                      className="ledger-row group flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 hover:bg-[var(--surface-elevated)]/80 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <CoconutChip tone={toneForStatus(patch.status)} dot>
                            {patch.status}
                          </CoconutChip>
                          <span className="font-mono text-[12px] font-semibold text-[var(--ink)]">
                            {patch.project}
                          </span>
                          <span className="font-mono text-[11.5px] text-[var(--muted)]">
                            · {patch.language}
                          </span>
                          <a
                            href={patch.phabUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-[11.5px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
                          >
                            {patch.phabTicket}
                          </a>
                        </div>

                        <h4 className="font-mono text-[13.5px] sm:text-[14px] font-medium text-[var(--ink)] leading-snug">
                          {patch.title}
                        </h4>
                        <p className="mt-1 text-[13.5px] text-[var(--muted)]">
                          {patch.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 pt-1 lg:pt-0">
                        <time
                          dateTime={patch.date}
                          className="font-mono text-[12px] text-[var(--muted)] tabular-nums"
                        >
                          {patch.date}
                        </time>
                        <a
                          href={patch.gerritUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="cursor-target inline-flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 font-mono text-[12px] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>Gerrit</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
