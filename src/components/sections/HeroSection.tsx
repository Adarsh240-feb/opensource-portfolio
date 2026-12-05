import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { animate, createTimeline, onScroll } from 'animejs';
import { ArrowRight, ExternalLink, GitPullRequest } from 'lucide-react';
import { CoconutButton } from '@/components/ui/coconut-button';
import Magnet from '@/components/Magnet';
import { RouteLink } from '@/lib/router';
import { SITE_META } from '@/data/content';
import { useTheme } from '@/components/ThemeProvider';
import { useReducedMotion } from '@/lib/motion';

/**
 * Hero effect tuning variables (edit duration, easing, colors, and media here)
 */
export const HERO_INTRO_DURATION_MS = 1900;
export const HERO_SCROLL_SCRUB_SYNC = 0.24;
export const HERO_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
export const HERO_OPENING_DARK_BG = '#090B0E';

export const HERO_PALETTE = {
  light: {
    bg: '#F4F4F0',
    cardGrad: 'linear-gradient(145deg, #FFFFFF 0%, #EFF2EF 52%, #E3F0EB 100%)',
    ink: '#14161A',
    subInk: '#2D313A',
    muted: '#5B606B',
    accent: '#0B7B5C',
    tint: '#2353D8',
    frameBorder: 'rgba(236, 236, 230, 0.42)',
    gridLine: 'rgba(20, 22, 26, 0.09)',
    tokenMuted: 'rgba(20, 22, 26, 0.14)',
    vignette:
      'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(244,244,240,0.04) 0%, rgba(244,244,240,0.62) 100%)',
  },
  dark: {
    bg: '#0B0D11',
    cardGrad: 'linear-gradient(145deg, #101722 0%, #141E2C 52%, #0E1D1B 100%)',
    ink: '#ECECE6',
    subInk: '#D7DBD2',
    muted: '#A3AAB8',
    accent: '#34D399',
    tint: '#6B93FF',
    frameBorder: 'rgba(236, 236, 230, 0.42)',
    gridLine: 'rgba(236, 236, 230, 0.16)',
    tokenMuted: 'rgba(236, 236, 230, 0.16)',
    vignette:
      'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(11,13,17,0.18) 0%, rgba(11,13,17,0.68) 100%)',
  },
} as const;

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Resets on every browser refresh; prevents re-triggering when switching tabs within the SPA
let introPlayedThisLoad = false;

interface HeroSectionProps {
  submittedCount: number;
  mergedDisplay: string;
  onIntroStateChange?: (active: boolean) => void;
}

function AbstractCodeBackdrop({
  idPrefix,
  isDark,
}: {
  idPrefix: string;
  isDark: boolean;
}) {
  const pal = isDark ? HERO_PALETTE.dark : HERO_PALETTE.light;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: pal.bg,
        backgroundImage: isDark
          ? `
            radial-gradient(62% 58% at 72% 28%, rgba(52, 211, 153, 0.24), transparent 72%),
            radial-gradient(54% 50% at 24% 76%, rgba(107, 147, 255, 0.22), transparent 70%),
            ${pal.cardGrad}
          `
          : `
            radial-gradient(62% 58% at 72% 28%, rgba(11, 123, 92, 0.13), transparent 72%),
            radial-gradient(54% 50% at 24% 76%, rgba(35, 83, 216, 0.1), transparent 70%),
            ${pal.cardGrad}
          `,
      }}
    >
        <>
          <div
            className="absolute inset-0"
            style={{
              opacity: isDark ? 0.24 : 0.75,
              backgroundImage: `linear-gradient(to right, ${pal.gridLine} 1px, transparent 1px), linear-gradient(to bottom, ${pal.gridLine} 1px, transparent 1px)`,
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(ellipse 75% 75% at 50% 48%, black 30%, transparent 100%)',
            }}
          />
          <svg
            viewBox="0 0 1200 720"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            style={{ opacity: isDark ? 0.4 : 0.44 }}
          >
            <defs>
              <linearGradient id={`${idPrefix}-grad-a`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={pal.accent} stopOpacity="0.6" />
                <stop offset="100%" stopColor={pal.tint} stopOpacity="0.14" />
              </linearGradient>
            </defs>
            <g stroke={`url(#${idPrefix}-grad-a)`} strokeWidth="1.4">
              <path d="M120 180 H560 C620 180 640 240 700 240 H1080" />
              <path d="M140 250 H420 C490 250 510 330 580 330 H1040" opacity="0.7" />
              <path d="M80 480 H490 C560 480 600 410 680 410 H1120" opacity="0.6" />
            </g>
            <g fill={pal.tokenMuted}>
              <rect x="160" y="138" width="144" height="6" rx="3" fill={pal.accent} fillOpacity="0.52" />
              <rect x="316" y="138" width="84" height="6" rx="3" />
              <rect x="160" y="156" width="210" height="6" rx="3" />
              <rect x="760" y="510" width="160" height="6" rx="3" fill={pal.tint} fillOpacity="0.45" />
              <rect x="760" y="528" width="240" height="6" rx="3" />
              <rect x="760" y="546" width="110" height="6" rx="3" fill={pal.accent} fillOpacity="0.4" />
            </g>
          </svg>
        </>

      <div className="absolute inset-0" style={{ background: pal.vignette }} />
    </div>
  );
}

export function HeroSection({
  submittedCount,
  mergedDisplay,
  onIntroStateChange,
}: HeroSectionProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const pal = isDark ? HERO_PALETTE.dark : HERO_PALETTE.light;

  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const heroSurfaceRef = useRef<HTMLDivElement | null>(null);
  const heroContentRef = useRef<HTMLDivElement | null>(null);

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const cardClipRef = useRef<HTMLDivElement | null>(null);
  const borderFrameRef = useRef<HTMLDivElement | null>(null);
  const introHeadlineRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<ReturnType<typeof createTimeline> | null>(null);

  const [introActive, setIntroActive] = useState(false);

  const unlockScroll = useCallback(() => {
    document.documentElement.removeAttribute('data-hero-intro');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }, []);

  const finishIntro = useCallback(() => {
    introPlayedThisLoad = true;
    unlockScroll();
    setIntroActive(false);
    onIntroStateChange?.(false);
  }, [onIntroStateChange, unlockScroll]);

  const skipIntro = useCallback(() => {
    if (!overlayRef.current) {
      finishIntro();
      return;
    }
    timelineRef.current?.pause();
    animate(overlayRef.current, {
      opacity: [1, 0],
      duration: 240,
      ease: HERO_EASING,
      onComplete: finishIntro,
    });
  }, [finishIntro]);

  // Lock scroll & hide navbar before first paint on every refresh
  useIsomorphicLayoutEffect(() => {
    if (reducedMotion) {
      unlockScroll();
      onIntroStateChange?.(false);
      if (heroContentRef.current) {
        animate(heroContentRef.current, {
          opacity: [0, 1],
          duration: 300,
          ease: HERO_EASING,
        });
      }
      return;
    }

    if (introPlayedThisLoad) {
      unlockScroll();
      onIntroStateChange?.(false);
      return;
    }

    onIntroStateChange?.(true);
    const scrollbarGap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarGap > 0) {
      document.body.style.paddingRight = `${scrollbarGap}px`;
    }
    setIntroActive(true);

    return () => {
      unlockScroll();
      onIntroStateChange?.(false);
    };
  }, [onIntroStateChange, reducedMotion, unlockScroll]);

  // Anime.js v4 Expanding Hero Reveal:
  // Dark background -> small rounded media card centered inside thin border frame w/ headline ->
  // card expands edge-to-edge, border frame & rounded corners fade out, headline scales to final position.
  useEffect(() => {
    if (!introActive || reducedMotion) return;
    const overlay = overlayRef.current;
    const cardClip = cardClipRef.current;
    const borderFrame = borderFrameRef.current;
    const headline = introHeadlineRef.current;
    if (!overlay || !cardClip || !borderFrame || !headline) return;

    let isCleanedUp = false;
    const isMobile = window.innerWidth < 768;

    const startInset = isMobile
      ? 'inset(24% 8% 24% 8% round 22px)'
      : 'inset(23% 24% 23% 24% round 28px)';
    const endInset = 'inset(0% 0% 0% 0% round 0px)';

    cardClip.style.clipPath = startInset;

    const tl = createTimeline({
      defaults: {
        ease: HERO_EASING,
      },
      onComplete: () => {
        if (!isCleanedUp) finishIntro();
      },
    });
    timelineRef.current = tl;

    // 1. Expand small rounded media card smoothly edge-to-edge (corners flatten to 0px)
    tl.add(
      cardClip,
      {
        clipPath: [startInset, endInset],
        scale: [0.97, 1],
        duration: Math.round(HERO_INTRO_DURATION_MS * 0.68),
      },
      260
    )
      // 2. Thin border frame expands slightly and fades out
      .add(
        borderFrame,
        {
          opacity: [1, 0],
          scale: [1, 1.12],
          duration: Math.round(HERO_INTRO_DURATION_MS * 0.46),
        },
        260
      )
      // 3. Headline scales up smoothly over the expanding card to its final position
      .add(
        headline,
        {
          scale: [isMobile ? 0.88 : 0.82, 1],
          opacity: [0.9, 1],
          duration: Math.round(HERO_INTRO_DURATION_MS * 0.66),
        },
        260
      )
      // 4. Cross-fade seamlessly into the interactive pinned Hero (and reveal Navbar)
      .add(
        overlay,
        {
          opacity: [1, 0],
          duration: 320,
        },
        Math.round(HERO_INTRO_DURATION_MS * 0.82)
      );

    const onWheelOrTouch = () => skipIntro();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skipIntro();
    };

    window.addEventListener('wheel', onWheelOrTouch, { passive: true, once: true });
    window.addEventListener('touchmove', onWheelOrTouch, { passive: true, once: true });
    window.addEventListener('keydown', onKey);

    return () => {
      isCleanedUp = true;
      tl.revert();
      window.removeEventListener('wheel', onWheelOrTouch);
      window.removeEventListener('touchmove', onWheelOrTouch);
      window.removeEventListener('keydown', onKey);
    };
  }, [introActive, reducedMotion, finishIntro, skipIntro]);

  // Scroll-scrubbed pinned hero motion (desktop)
  useEffect(() => {
    const track = trackRef.current;
    const surface = heroSurfaceRef.current;
    const content = heroContentRef.current;
    if (!track || !surface || !content || reducedMotion) return;
    if (window.innerWidth < 768) return;

    const scrollTl = createTimeline({
      defaults: { ease: 'linear', duration: 1000 },
      autoplay: onScroll({
        target: track,
        enter: 'top top',
        leave: 'bottom top',
        sync: HERO_SCROLL_SCRUB_SYNC,
      }),
    });

    scrollTl
      .add(
        surface,
        {
          scale: [1, 0.96],
          clipPath: ['inset(0% 0% 0% 0% round 0px)', 'inset(3% 2.5% 3% 2.5% round 28px)'],
        },
        0
      )
      .add(
        content,
        {
          y: [0, -28],
          opacity: [1, 0.35],
        },
        0
      );

    return () => {
      scrollTl.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative border-b border-[var(--line)] bg-[var(--bg)]"
    >
      {/* Expanding Hero Reveal Overlay (portaled to body so fixed inset-0 always centers on viewport) */}
      {introActive &&
        !reducedMotion &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={overlayRef}
            role="region"
            aria-label="Hero intro animation"
            className="fixed inset-0 z-50 flex items-center justify-center select-none overflow-hidden"
            style={{ backgroundColor: HERO_OPENING_DARK_BG }}
          >
            {/* Small rounded media card expanding edge-to-edge (always dark code-themed media) */}
            <div
              ref={cardClipRef}
              className="absolute inset-0 will-change-[clip-path,transform] [clip-path:inset(24%_8%_24%_8%_round_22px)] md:[clip-path:inset(23%_24%_23%_24%_round_28px)]"
            >
              <AbstractCodeBackdrop idPrefix="intro-card" isDark />
            </div>

            {/* Thin outer border frame around the centered rounded media card */}
            <div
              ref={borderFrameRef}
              aria-hidden="true"
              className="pointer-events-none absolute w-[86vw] h-[54svh] md:w-[54vw] md:h-[56vh] rounded-[30px] will-change-[transform,opacity]"
              style={{
                border: '1px solid rgba(236, 236, 230, 0.34)',
                boxShadow: '0 24px 90px rgba(0, 0, 0, 0.65)',
              }}
            />

            {/* Headline sitting cleanly over the centered media card, scaling up on expansion */}
            <div
              ref={introHeadlineRef}
              className="relative z-10 max-w-3xl px-8 text-center will-change-[transform,opacity]"
            >
              <p className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.02] text-[#ECECE6]">
                {SITE_META.name}
              </p>
              <p className="mt-3.5 font-display text-[17px] sm:text-2xl font-medium tracking-[-0.02em] text-[#D7DBD2]">
                Patches, tools and a{' '}
                <span className="serif-accent font-normal text-[1.12em] text-[#34D399]">
                  community,
                </span>{' '}
                built in the open.
              </p>
            </div>
          </div>,
          document.body
        )}

      {/* Pinned/sticky outer scroll track (always in HTML for SEO & zero layout shift) */}
      <div ref={trackRef} className="relative min-h-[86svh] md:min-h-[122vh]">
        <div
          ref={heroSurfaceRef}
          className="md:sticky md:top-16 min-h-[86svh] md:min-h-[calc(100vh-4rem)] w-full flex items-center overflow-hidden will-change-[transform,clip-path]"
        >
          <AbstractCodeBackdrop idPrefix="hero" isDark={isDark} />

          <div
            ref={heroContentRef}
            className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 py-14 sm:py-20 will-change-[transform,opacity]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
              <div className="lg:col-span-7 xl:col-span-8">
                <h1
                  id="hero-heading"
                  className="font-display text-[clamp(2.45rem,5.4vw,4.75rem)] font-bold tracking-[-0.04em] leading-[0.98] text-[var(--ink)]"
                >
                  {SITE_META.name}
                </h1>

                <p
                  className="mt-5 font-display text-[clamp(1.3rem,2.7vw,2.2rem)] font-medium tracking-[-0.025em] leading-[1.2]"
                  style={{ color: pal.subInk }}
                >
                  Patches, tools and a{' '}
                  <span className="serif-accent font-normal text-[1.12em] text-[var(--accent)]">
                    community,
                  </span>{' '}
                  built in the open.
                </p>

                <p className="mt-5 max-w-2xl font-mono text-[13px] sm:text-[14px] leading-relaxed text-[var(--muted)]">
                  {submittedCount} Gerrit changes submitted ({mergedDisplay} merged) across
                  MediaWiki Core, extensions, skins &amp; tools · owner: {SITE_META.gerritHandle}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <Magnet padding={50} magnetStrength={2.5} disabled={reducedMotion}>
                    <RouteLink href="/patches" className="cursor-target inline-flex">
                      <CoconutButton variant="accent" size="lg">
                        <GitPullRequest className="h-4 w-4" />
                        <span>View contributions</span>
                        <ArrowRight className="h-4 w-4" />
                      </CoconutButton>
                    </RouteLink>
                  </Magnet>

                  <Magnet padding={50} magnetStrength={2.5} disabled={reducedMotion}>
                    <a
                      href={SITE_META.links.gerrit}
                      target="_blank"
                      rel="noreferrer"
                      className="cursor-target inline-flex"
                    >
                      <CoconutButton variant="soft" size="lg">
                        <span>Gerrit</span>
                        <ExternalLink className="h-4 w-4 text-[var(--muted)]" />
                      </CoconutButton>
                    </a>
                  </Magnet>
                </div>
              </div>

              <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[290px] sm:max-w-[330px] lg:max-w-[360px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 rounded-[36px] blur-2xl opacity-60"
                    style={{
                      background: isDark
                        ? 'radial-gradient(circle at 30% 25%, rgba(52,211,153,0.22), transparent 65%), radial-gradient(circle at 75% 80%, rgba(107,147,255,0.2), transparent 65%)'
                        : 'radial-gradient(circle at 30% 25%, rgba(11,123,92,0.14), transparent 65%), radial-gradient(circle at 75% 80%, rgba(35,83,216,0.12), transparent 65%)',
                    }}
                  />
                  <div className="relative rounded-[28px] border border-[var(--line)] bg-[var(--surface)]/65 p-2 backdrop-blur-md shadow-[var(--shadow-lift)]">
                    <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[20px]">
                      <img
                        src="/images/adarsh-portrait.jpg"
                        alt="Adarsh Kesharwani"
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-top"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-black/10 dark:ring-white/10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
