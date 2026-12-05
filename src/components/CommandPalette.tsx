import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Copy,
  ExternalLink,
  Filter,
  GitPullRequest,
  Moon,
  Search,
  Sun,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTRIBUTION_AREAS, SITE_META } from '@/data/content';
import { useTheme } from '@/components/ThemeProvider';
import { useCoconutToast } from '@/components/ui/coconut-toast';
import { MOTION_EASING_TUPLE } from '@/lib/motion';
import { useRouter } from '@/lib/router';

interface CommandAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Filter Patches' | 'Actions';
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onFilterByProject: (project: string) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onFilterByProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { theme, toggleTheme } = useTheme();
  const { pushToast } = useCoconutToast();
  const { navigate } = useRouter();

  const actions = useMemo<CommandAction[]>(() => {
    const go = (route: string, hash?: string) => {
      onOpenChange(false);
      navigate(route, hash);
    };

    const navItems: CommandAction[] = [
      {
        id: 'nav-profile',
        label: 'Profile — Hero, Impact & Contact',
        group: 'Navigate',
        keywords: 'profile home hero impact contact',
        icon: <ArrowRight className="h-4 w-4" />,
        run: () => go('/'),
      },
      {
        id: 'nav-patches-analytics',
        label: 'Patches — Contribution Analytics (ECharts)',
        group: 'Navigate',
        keywords: 'patches charts echarts analytics sunburst',
        icon: <BarChart3 className="h-4 w-4" />,
        run: () => go('/patches', '#analytics'),
      },
      {
        id: 'nav-patches-ledger',
        label: 'Patches — Patch Ledger (Akaza24)',
        group: 'Navigate',
        keywords: 'patches gerrit ledger code review',
        icon: <GitPullRequest className="h-4 w-4" />,
        run: () => go('/patches', '#ledger'),
      },
      {
        id: 'nav-tools',
        label: 'Tools — Commons Collage Studio & Gerrit-It',
        group: 'Navigate',
        keywords: 'tools commons collage studio gerrit-it toolforge',
        icon: <Wrench className="h-4 w-4" />,
        run: () => go('/tools'),
      },
      {
        id: 'nav-community',
        label: 'Community — WikiClub Tech-UIT & Mentorship',
        group: 'Navigate',
        keywords: 'community wikiclub mentorship gdg tfug prayagraj',
        icon: <Users className="h-4 w-4" />,
        run: () => go('/community'),
      },
      {
        id: 'nav-contact',
        label: 'Profile — Contact & Links',
        group: 'Navigate',
        keywords: 'contact email github linkedin gerrit phabricator',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () => go('/', '#contact'),
      },
    ];

    const filterItems: CommandAction[] = CONTRIBUTION_AREAS.slice(0, 7).map((area) => ({
      id: `filter-${area.name}`,
      label: `Filter ledger: ${area.name}`,
      group: 'Filter Patches',
      keywords: `filter ${area.name.toLowerCase()} extension`,
      icon: <Filter className="h-4 w-4" />,
      run: () => {
        onOpenChange(false);
        onFilterByProject(area.name);
      },
    }));

    const utilityItems: CommandAction[] = [
      {
        id: 'action-theme',
        label: theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme',
        group: 'Actions',
        keywords: 'theme dark light mode appearance',
        icon: theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />,
        run: () => {
          toggleTheme();
          onOpenChange(false);
        },
      },
      {
        id: 'action-copy-email',
        label: `Copy email (${SITE_META.email})`,
        group: 'Actions',
        keywords: 'email contact copy mail',
        icon: <Copy className="h-4 w-4" />,
        run: async () => {
          onOpenChange(false);
          try {
            await navigator.clipboard.writeText(SITE_META.email);
            pushToast({
              title: 'Email copied',
              description: SITE_META.email,
              tone: 'success',
            });
          } catch {
            pushToast({
              title: 'Email address',
              description: SITE_META.email,
              tone: 'info',
            });
          }
        },
      },
      {
        id: 'action-github',
        label: 'Open GitHub Profile (@Adarsh240-feb)',
        group: 'Actions',
        keywords: 'github profile repos',
        icon: <ExternalLink className="h-4 w-4" />,
        run: () => {
          onOpenChange(false);
          window.open(SITE_META.links.github, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...navItems, ...filterItems, ...utilityItems];
  }, [navigate, onFilterByProject, onOpenChange, pushToast, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery('');
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) =>
        filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: MOTION_EASING_TUPLE }}
            onKeyDown={handleKeyDown}
            className="relative z-10 w-full max-w-xl rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-[var(--shadow-lift)] overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, filter MediaWiki project, or toggle theme..."
                aria-label="Search commands"
                className="w-full bg-transparent text-[14.5px] text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                aria-label="Close command palette"
                className="rounded-full p-1 text-[var(--muted)] hover:text-[var(--ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-[13.5px] text-[var(--muted)]">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                          : 'text-[var(--muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={active ? 'text-[var(--accent)]' : 'text-[var(--muted)]'}>
                          {item.icon}
                        </span>
                        <span className="font-medium truncate">{item.label}</span>
                      </span>
                      <span className="flex items-center gap-2 shrink-0 font-mono text-[11px] opacity-75">
                        <span>{item.group}</span>
                        {active && <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="border-t border-[var(--line)] bg-[var(--surface-elevated)] px-4 py-2 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
              <span>↑↓ navigate · ↵ select · esc close</span>
              <span>{SITE_META.name}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
