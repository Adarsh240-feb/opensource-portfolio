import { useState } from 'react';
import { ArrowUpRight, Check, Code2, GitCommitHorizontal } from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import { TOOLS_BUILT } from '@/data/content';
import { useTheme } from '@/components/ThemeProvider';
import { CoconutTag } from '@/components/ui/coconut-tag';
import { CoconutButton } from '@/components/ui/coconut-button';
import { cn } from '@/lib/utils';

const COLLAGE_LAYOUTS = [
  { id: '2x2', label: '2×2 Grid', cells: ['col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'] },
  { id: 'editorial', label: 'Editorial Split', cells: ['col-span-1 row-span-2', 'col-span-1 row-span-1', 'col-span-1 row-span-1'] },
  { id: 'hero-3', label: 'Feature + Trio', cells: ['col-span-2 row-span-1', 'col-span-1 row-span-1', 'col-span-1 row-span-1'] },
] as const;

export function ToolsSection() {
  const { theme } = useTheme();
  const [studioHovered, setStudioHovered] = useState(false);
  const [layoutIdx, setLayoutIdx] = useState(1);
  const [exportFormat, setExportFormat] = useState<'PNG' | 'JPEG' | 'WebP'>('WebP');

  const collageTool = TOOLS_BUILT[0];
  const gerritItTool = TOOLS_BUILT[1];
  const activeLayout = COLLAGE_LAYOUTS[layoutIdx];

  return (
    <section
      id="tools"
      aria-labelledby="tools-heading"
      className="relative py-20 sm:py-28 bg-[var(--surface-elevated)]/45"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="tools-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]"
          >
            Software built for{' '}
            <span className="serif-accent font-normal text-[1.08em] text-[var(--accent)]">
              real
            </span>{' '}
            contributors.
          </h2>
        </div>

        {/* 12-column Bento Grid of Wikimedia Toolforge Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Commons Collage Studio (7 cols) */}
          <div className="lg:col-span-7">
            <SpotlightCard
              theme={theme}
              spotlightColor={theme === 'dark' ? '#34D399' : '#0B7B5C'}
              intensity={theme === 'dark' ? 0.16 : 0.1}
              borderGlow={0.55}
              className="h-full rounded-3xl border border-[var(--line)] !bg-[var(--surface)] !p-6 sm:!p-8"
              onMouseEnter={() => setStudioHovered(true)}
              onMouseLeave={() => setStudioHovered(false)}
            >
              <div className="flex flex-col h-full justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                      {collageTool.title}
                    </h3>
                    <p className="mt-1 text-[15px] text-[var(--muted)]">{collageTool.tagline}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={collageTool.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cursor-target"
                    >
                      <CoconutButton variant="accent" size="sm">
                        <span>Live Tool</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </CoconutButton>
                    </a>
                    <a
                      href={collageTool.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cursor-target"
                    >
                      <CoconutButton variant="soft" size="sm">
                        <Code2 className="h-3.5 w-3.5" />
                        <span>Repo</span>
                      </CoconutButton>
                    </a>
                  </div>
                </div>

                {/* Interactive Preview with Blueprint-to-UI Morph on Hover */}
                <div className="relative rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 sm:p-5 overflow-hidden">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--line)]">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                      {studioHovered ? 'Studio UI Mode' : 'Blueprint Wireframe · Hover to morph'}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {COLLAGE_LAYOUTS.map((l, idx) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setLayoutIdx(idx)}
                          className={cn(
                            'rounded-full px-2.5 py-1 font-mono text-[11px] transition-colors cursor-pointer',
                            layoutIdx === idx
                              ? 'bg-[var(--ink)] text-[var(--surface)]'
                              : 'bg-[var(--surface)] text-[var(--muted)] border border-[var(--line)] hover:text-[var(--ink)]'
                          )}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                    <div
                      className={cn(
                        'sm:col-span-8 grid grid-cols-2 grid-rows-2 gap-2.5 h-52 rounded-xl p-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        studioHovered
                          ? 'bg-[var(--surface)] shadow-[var(--shadow-soft)] border border-[var(--accent)]/35'
                          : 'bg-transparent border border-dashed border-[var(--muted)]/45'
                      )}
                    >
                      {activeLayout.cells.map((spanClass, i) => (
                        <div
                          key={`${activeLayout.id}-${i}`}
                          className={cn(
                            spanClass,
                            'relative rounded-lg overflow-hidden flex flex-col justify-between p-2.5 transition-all duration-500',
                            studioHovered
                              ? 'border border-transparent shadow-inner'
                              : 'border border-dashed border-[var(--muted)]/45 bg-[var(--surface)]/30'
                          )}
                          style={
                            studioHovered
                              ? {
                                  background:
                                    i === 0
                                      ? 'linear-gradient(135deg, rgba(11,123,92,0.28), rgba(35,83,216,0.22))'
                                      : i === 1
                                        ? 'linear-gradient(135deg, rgba(35,83,216,0.22), rgba(52,211,153,0.18))'
                                        : 'linear-gradient(135deg, rgba(180,83,9,0.18), rgba(11,123,92,0.2))',
                                }
                              : undefined
                          }
                        >
                          <span className="font-mono text-[10px] text-[var(--muted)]">
                            {studioHovered ? `Commons_Layer_0${i + 1}.webp` : `[ SLOT 0${i + 1} ]`}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--ink)]/80">
                            {studioHovered ? 'CC BY-SA 4.0' : '4K grid'}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="sm:col-span-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3.5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-[var(--muted)]">
                          <span>4K Export</span>
                          <span className="text-[var(--accent)]">3840×2160</span>
                        </div>
                        <div className="mt-2 flex items-center gap-1.5">
                          {(['PNG', 'JPEG', 'WebP'] as const).map((fmt) => (
                            <button
                              key={fmt}
                              type="button"
                              onClick={() => setExportFormat(fmt)}
                              className={cn(
                                'flex-1 rounded-lg py-1 font-mono text-[11px] border transition-colors cursor-pointer',
                                exportFormat === fmt
                                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] font-semibold'
                                  : 'border-[var(--line)] text-[var(--muted)]'
                              )}
                            >
                              {fmt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-3 pt-3 border-t border-[var(--line)] text-[11.5px] font-mono text-[var(--muted)] space-y-1">
                        <div className="flex items-center gap-1.5 text-[var(--ink)]">
                          <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                          <span>Attribution manifest</span>
                        </div>
                        <p className="text-[11px] truncate">
                          manifest.{exportFormat.toLowerCase()}.json
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[14.5px] text-[var(--muted)] leading-relaxed">
                    {collageTool.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[13px] text-[var(--ink)]">
                    {collageTool.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span aria-hidden="true" className="font-mono text-[var(--accent)] select-none">
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5">
                    {collageTool.stack.map((tech) => (
                      <CoconutTag key={tech}>{tech}</CoconutTag>
                    ))}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Card 2: Gerrit-It (5 cols) */}
          {gerritItTool && (
            <div className="lg:col-span-5">
              <SpotlightCard
                theme={theme}
                spotlightColor={theme === 'dark' ? '#6B93FF' : '#2353D8'}
                intensity={theme === 'dark' ? 0.16 : 0.1}
                borderGlow={0.55}
                className="h-full rounded-3xl border border-[var(--line)] !bg-[var(--surface)] !p-6 sm:!p-8"
              >
                <div className="flex flex-col h-full justify-between gap-6">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--ink)]">
                      {gerritItTool.title}
                    </h3>
                    <p className="mt-1 text-[15px] text-[var(--muted)]">{gerritItTool.tagline}</p>

                    {/* Gerrit-It Live Report Preview Box */}
                    <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1.5 text-[var(--ink)] font-medium">
                          <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
                          gerrit-it.toolforge.org
                        </span>
                        <span className="text-[var(--accent)]">Wikimedia Codex</span>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2.5">
                          <span className="font-mono text-[10px] uppercase text-[var(--muted)]">
                            Source
                          </span>
                          <p className="mt-0.5 font-mono text-[12px] font-semibold text-[var(--ink)]">
                            Gerrit API
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2.5">
                          <span className="font-mono text-[10px] uppercase text-[var(--muted)]">
                            Scopes
                          </span>
                          <p className="mt-0.5 font-mono text-[12px] font-semibold text-[var(--ink)]">
                            Core + Ext
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-2.5">
                          <span className="font-mono text-[10px] uppercase text-[var(--muted)]">
                            Output
                          </span>
                          <p className="mt-0.5 font-mono text-[12px] font-semibold text-[var(--accent)]">
                            Auditable
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-[14.5px] text-[var(--muted)] leading-relaxed">
                      {gerritItTool.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-[13px] text-[var(--ink)]">
                      {gerritItTool.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span aria-hidden="true" className="font-mono text-[var(--tint)] select-none">
                            —
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {gerritItTool.stack.map((tech) => (
                        <CoconutTag key={tech}>{tech}</CoconutTag>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5">
                      <a
                        href={gerritItTool.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cursor-target flex-1"
                      >
                        <CoconutButton variant="accent" size="md" className="w-full justify-center">
                          <span>Open Gerrit-It</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </CoconutButton>
                      </a>
                      <a
                        href={gerritItTool.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cursor-target"
                      >
                        <CoconutButton variant="soft" size="md">
                          <Code2 className="h-4 w-4" />
                          <span>Repo</span>
                        </CoconutButton>
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
