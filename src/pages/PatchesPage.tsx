import { lazy, Suspense } from 'react';
import { PatchLedgerSection } from '@/components/sections/PatchLedgerSection';
import type { PatchEntry, PatchStatus } from '@/data/content';

const DataVizSection = lazy(() =>
  import('@/components/sections/DataVizSection').then((m) => ({
    default: m.DataVizSection,
  }))
);

interface PatchesPageProps {
  patches: PatchEntry[];
  projectFilter: string;
  onProjectFilterChange: (project: string) => void;
  statusFilter: 'All' | PatchStatus;
  onStatusFilterChange: (status: 'All' | PatchStatus) => void;
  onFilterAndJumpToLedger: (project: string) => void;
}

export function PatchesPage({
  patches,
  projectFilter,
  onProjectFilterChange,
  statusFilter,
  onStatusFilterChange,
  onFilterAndJumpToLedger,
}: PatchesPageProps) {
  return (
    <>
      <Suspense
        fallback={
          <section
            id="analytics"
            aria-label="Loading analytics"
            className="py-20 sm:py-28 mx-auto max-w-[1280px] px-5 sm:px-8"
          >
            <div className="h-[420px] rounded-3xl border border-[var(--line)] bg-[var(--surface)]/60" />
          </section>
        }
      >
        <DataVizSection
          patches={patches}
          activeProjectFilter={projectFilter}
          onSelectProject={onFilterAndJumpToLedger}
        />
      </Suspense>

      <PatchLedgerSection
        patches={patches}
        projectFilter={projectFilter}
        onProjectFilterChange={onProjectFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
      />
    </>
  );
}
