import { useCallback, useEffect, useMemo, useState } from 'react';
import TargetCursor from '@/components/TargetCursor';
import { ThemeProvider } from '@/components/ThemeProvider';
import { CoconutToastProvider } from '@/components/ui/coconut-toast';
import { Navbar } from '@/components/sections/Navbar';
import { ContactSection } from '@/components/sections/ContactSection';
import { CommandPalette } from '@/components/CommandPalette';
import { RouterProvider, useRouter } from '@/lib/router';
import { ProfilePage } from '@/pages/ProfilePage';
import { PatchesPage } from '@/pages/PatchesPage';
import { ToolsPage } from '@/pages/ToolsPage';
import { CommunityPage } from '@/pages/CommunityPage';
import generatedData from '@/data/generated-contributions.json';
import {
  getPortfolioData,
  type PatchEntry,
  type PatchStatus,
} from '@/data/content';
import { useReducedMotion } from '@/lib/motion';

function PortfolioShell() {
  const { path, navigate } = useRouter();
  const reducedMotion = useReducedMotion();
  const [commandOpen, setCommandOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | PatchStatus>('All');
  const [isDesktopCursorReady, setIsDesktopCursorReady] = useState(false);
  const [heroIntroActive, setHeroIntroActive] = useState(false);

  const portfolioData = useMemo(() => {
    const raw = generatedData as {
      patches?: PatchEntry[];
      totalSubmitted?: number;
    };
    const livePatches = Array.isArray(raw.patches) ? raw.patches : null;
    return getPortfolioData(livePatches, raw.totalSubmitted ?? null);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsDesktopCursorReady(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktopCursorReady(e.matches);
    mq.addEventListener('change', onChange);

    // Idle-prefetch ECharts analytics bundle so navigating to /patches has zero loading flash
    const timer = window.setTimeout(() => {
      void import('@/components/sections/DataVizSection');
    }, 650);

    return () => {
      mq.removeEventListener('change', onChange);
      window.clearTimeout(timer);
    };
  }, []);

  const handleFilterAndJumpToLedger = useCallback(
    (project: string) => {
      setProjectFilter(project);
      setStatusFilter('All');
      if (path !== '/patches') {
        navigate('/patches', '#ledger');
      } else {
        document.getElementById('ledger')?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [navigate, path]
  );

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:text-[var(--surface)] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Subtle editorial micro-tint */}
      <div aria-hidden="true" className="film-grain" />

      {/* Desktop-only React Bits TargetCursor (hidden during intro & sleeps when mouse is still) */}
      {isDesktopCursorReady && !reducedMotion && !heroIntroActive && (
        <TargetCursor
          targetSelector=".cursor-target"
          hideDefaultCursor={false}
          cursorColor="var(--ink)"
          cursorColorOnTarget="var(--accent)"
          blendMode="normal"
          spinDuration={0}
          parallaxOn={false}
          showLabel={false}
          size={26}
          cornerSize={7}
          thickness={1.5}
          dotSize={0}
        />
      )}

      {/* Cmd+K / Ctrl+K Command Palette */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onFilterByProject={handleFilterAndJumpToLedger}
      />

      <Navbar hiddenDuringIntro={heroIntroActive && path === '/'} />

      <main id="main-content" className="min-h-[calc(100vh-10rem)]">
        <div key={path} className="page-transition">
          {path === '/' && (
            <ProfilePage data={portfolioData} onIntroStateChange={setHeroIntroActive} />
          )}
          {path === '/patches' && (
            <PatchesPage
              patches={portfolioData.patches}
              projectFilter={projectFilter}
              onProjectFilterChange={setProjectFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onFilterAndJumpToLedger={handleFilterAndJumpToLedger}
            />
          )}
          {path === '/tools' && <ToolsPage />}
          {path === '/community' && <CommunityPage />}
        </div>
      </main>

      <ContactSection />
    </>
  );
}

export function PortfolioApp({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <ThemeProvider>
      <CoconutToastProvider>
        <RouterProvider initialPath={initialPath}>
          <PortfolioShell />
        </RouterProvider>
      </CoconutToastProvider>
    </ThemeProvider>
  );
}

export default PortfolioApp;
