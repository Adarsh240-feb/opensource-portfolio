import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { SITE_META } from '@/data/content';
import { LanternToggle } from '@/components/LanternToggle';
import { CoconutButton } from '@/components/ui/coconut-button';
import { CoconutTooltip } from '@/components/ui/coconut-tooltip';
import { RouteLink, useRouter, type AppRoute } from '@/lib/router';
import { cn } from '@/lib/utils';

const NAV_LINKS: { label: string; href: AppRoute }[] = [
  { label: 'Profile', href: '/' },
  { label: 'Patches', href: '/patches' },
  { label: 'Tools', href: '/tools' },
  { label: 'Community', href: '/community' },
];

const RING_RADIUS = 13;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface NavbarProps {
  hiddenDuringIntro?: boolean;
}

export function Navbar({ hiddenDuringIntro = false }: NavbarProps) {
  const { path } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const hairlineRef = useRef<HTMLDivElement | null>(null);
  const ringCircleRef = useRef<SVGCircleElement | null>(null);
  const topBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let rafPending = false;

    const applyScrollProgress = () => {
      rafPending = false;
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      // Update GPU transform & SVG stroke directly without triggering React re-renders
      if (hairlineRef.current) {
        hairlineRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (ringCircleRef.current) {
        ringCircleRef.current.style.strokeDashoffset = `${(
          RING_CIRCUMFERENCE *
          (1 - ratio)
        ).toFixed(2)}`;
      }
      if (topBtnRef.current) {
        topBtnRef.current.setAttribute(
          'aria-label',
          `Scroll back to top (${Math.round(ratio * 100)}% read)`
        );
      }

      const nextScrolled = y > 24;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
    };

    const onScrollEvent = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(applyScrollProgress);
      }
    };

    applyScrollProgress();
    window.addEventListener('scroll', onScrollEvent, { passive: true });
    return () => window.removeEventListener('scroll', onScrollEvent);
  }, [path]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      aria-hidden={hiddenDuringIntro || undefined}
      className={cn(
        'sticky top-0 z-40 h-16 w-full transition-[opacity,transform] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hiddenDuringIntro
          ? 'opacity-0 -translate-y-5 pointer-events-none'
          : 'opacity-100 translate-y-0'
      )}
    >
      <div
        className={cn(
          'relative mx-auto transition-[transform,border-radius,background-color,border-color,box-shadow] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
          isScrolled
            ? 'translate-y-2.5 max-w-[960px] mx-3 sm:mx-auto rounded-full border border-[var(--line)] bg-[var(--surface)]/92 backdrop-blur-md shadow-[var(--shadow-lift),var(--inner-highlight)]'
            : 'translate-y-0 max-w-full border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md'
        )}
      >
        {/* GPU-composited scroll progress hairline */}
        <div
          ref={hairlineRef}
          aria-hidden="true"
          className={cn(
            'absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent)] transition-opacity duration-250 will-change-transform',
            isScrolled ? 'opacity-0' : 'opacity-100'
          )}
          style={{ transform: 'scaleX(0)' }}
        />

        <div
          className={cn(
            'mx-auto flex h-14 sm:h-15 items-center justify-between transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isScrolled ? 'max-w-[960px] px-3 sm:px-4' : 'max-w-[1280px] px-5 sm:px-8'
          )}
        >
          <RouteLink
            href="/"
            aria-current={path === '/' ? 'page' : undefined}
            className="cursor-target flex items-center gap-2.5 font-display font-bold tracking-tight text-[var(--ink)]"
          >
            <span
              className={cn(
                'flex h-8.5 w-8.5 items-center justify-center bg-[var(--ink)] text-[var(--surface)] font-mono text-[12.5px] shadow-sm transition-[border-radius] duration-300',
                isScrolled ? 'rounded-full' : 'rounded-xl'
              )}
            >
              AK
            </span>
            <span
              className={cn(
                'text-[15px] hidden sm:inline whitespace-nowrap transition-opacity duration-250',
                isScrolled && 'md:hidden lg:inline'
              )}
            >
              {SITE_META.name}
            </span>
          </RouteLink>

          {/* Centered 3-section pill switcher: Profile | Code | Community */}
          <div className="hidden md:block">
            <NavigationMenu>
              <NavigationMenuList
                className={cn(
                  'gap-1 rounded-full p-1 transition-colors duration-250',
                  isScrolled
                    ? 'border border-transparent bg-[var(--bg)]/65'
                    : 'border border-[var(--line)]/80 bg-[var(--surface-elevated)]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]'
                )}
              >
                {NAV_LINKS.map((item) => {
                  const active = path === item.href;
                  return (
                    <NavigationMenuItem key={item.href}>
                      <RouteLink
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'cursor-target inline-flex items-center rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors duration-200',
                          active
                            ? 'bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] font-semibold shadow-xs dark:bg-white/12 dark:border-white/10'
                            : 'text-[var(--muted)] hover:text-[var(--ink)]'
                        )}
                      >
                        {item.label}
                      </RouteLink>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-2">
            {/* Scroll progress ring + smooth back-to-top */}
            <div
              className={cn(
                'transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
                isScrolled
                  ? 'opacity-100 scale-100 pointer-events-auto'
                  : 'opacity-0 scale-90 pointer-events-none w-0 overflow-hidden'
              )}
            >
              <CoconutTooltip content="Back to top" side="bottom">
                <button
                  ref={topBtnRef}
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Scroll back to top"
                  className="cursor-target relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--bg)]/85 text-[var(--ink)] border border-[var(--line)] hover:border-[var(--accent)] transition-colors duration-200 active:scale-95 cursor-pointer"
                >
                  <svg
                    viewBox="0 0 32 32"
                    className="absolute inset-0 h-full w-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="16"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="var(--line)"
                      strokeWidth="1.5"
                      opacity="0.4"
                    />
                    <circle
                      ref={ringCircleRef}
                      cx="16"
                      cy="16"
                      r={RING_RADIUS}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeDasharray={RING_CIRCUMFERENCE}
                      strokeDashoffset={RING_CIRCUMFERENCE}
                    />
                  </svg>
                  <ArrowUp className="relative z-10 h-3.5 w-3.5" />
                </button>
              </CoconutTooltip>
            </div>

            <LanternToggle />

            <CoconutButton
              variant="soft"
              size="icon"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden h-9 w-9"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </CoconutButton>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={cn(
            'md:hidden overflow-hidden border-t border-[var(--line)] bg-[var(--surface)] transition-[max-height,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isScrolled && 'rounded-b-3xl',
            mobileOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 border-t-0'
          )}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-5 py-4">
            {NAV_LINKS.map((item) => {
              const active = path === item.href;
              return (
                <RouteLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-4 py-2.5 text-[15px] font-medium',
                    active
                      ? 'bg-[var(--ink)]/10 dark:bg-white/12 text-[var(--ink)] font-semibold'
                      : 'text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-elevated)]'
                  )}
                >
                  {item.label}
                </RouteLink>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
