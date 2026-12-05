import { useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { animate } from 'animejs';
import { useTheme } from '@/components/ThemeProvider';
import { MOTION_EASING, useReducedMotion } from '@/lib/motion';
import { CoconutTooltip } from '@/components/ui/coconut-tooltip';
import { cn } from '@/lib/utils';

/**
 * 3D Lamp toggle tuning knobs
 */
export const LAMP_WAVE_DURATION_MS = 560;
export const LAMP_WARM_GLOW = 'rgba(245, 179, 53, 0.44)';
export const LAMP_DUSK_GLOW = 'rgba(52, 211, 153, 0.28)';

interface PulseState {
  id: number;
  x: number;
  y: number;
  toLight: boolean;
}

export function LanternToggle() {
  const { theme, toggleTheme } = useTheme();
  const reducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const lampAssemblyRef = useRef<HTMLDivElement | null>(null);
  const pullCordRef = useRef<SVGGElement | null>(null);
  const pulseRef = useRef<HTMLDivElement | null>(null);
  const [pulse, setPulse] = useState<PulseState | null>(null);

  const isDark = theme === 'dark';

  const swingLamp = (intensity = 1, pull = false) => {
    if (reducedMotion || !lampAssemblyRef.current) return;

    animate(lampAssemblyRef.current, {
      rotateZ: [0, -9 * intensity, 7 * intensity, -4 * intensity, 1.5 * intensity, 0],
      rotateX: [0, pull ? 10 : 5, -4, 2, 0],
      translateY: pull ? [0, 5, -2, 0] : [0, 0],
      duration: 780,
      ease: 'outQuad',
    });

    if (pull && pullCordRef.current) {
      animate(pullCordRef.current, {
        translateY: [0, 7, -1, 0],
        duration: 420,
        ease: MOTION_EASING,
      });
    }
  };

  const handleToggle = () => {
    const btn = buttonRef.current;
    const nextIsLight = isDark;

    if (reducedMotion || !btn) {
      toggleTheme();
      return;
    }

    swingLamp(1.25, true);

    const rect = btn.getBoundingClientRect();
    // Anchor the radial light/dusk wave directly at the 3D bulb center
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height * 0.62;
    const maxRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const pulseId = Date.now();
    setPulse({ id: pulseId, x, y, toLight: nextIsLight });
    window.requestAnimationFrame(() => {
      if (pulseRef.current) {
        animate(pulseRef.current, {
          scale: [0.15, 2.5],
          opacity: [0.8, 0],
          duration: LAMP_WAVE_DURATION_MS,
          ease: MOTION_EASING,
          onComplete: () => {
            setPulse((curr) => (curr?.id === pulseId ? null : curr));
          },
        });
      }
    });

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => {
        ready: Promise<void>;
      };
    };

    if (typeof docWithVT.startViewTransition === 'function') {
      const transition = docWithVT.startViewTransition(() => {
        flushSync(() => {
          toggleTheme();
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${Math.ceil(maxRadius)}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: LAMP_WAVE_DURATION_MS,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Ignore transition abort on rapid clicks
        });
    } else {
      toggleTheme();
    }
  };

  return (
    <>
      <CoconutTooltip
        content={isDark ? 'Pull lamp to turn on Light mode' : 'Pull lamp to dim into Dark mode'}
        side="bottom"
        align="end"
      >
        {/* Fixed compact header footprint so navbar height stays 100% locked; 3D lamp hangs cleanly */}
        <div className="relative flex h-11 w-14 sm:w-16 items-start justify-center">
          {/* Volumetric downward light cone when Lit (Light mode) */}
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-11 left-1/2 -translate-x-1/2 w-40 h-44 transition-opacity duration-500',
              isDark ? 'opacity-0' : 'opacity-100'
            )}
            style={{
              clipPath: 'polygon(34% 0%, 66% 0%, 100% 100%, 0% 100%)',
              background:
                'linear-gradient(to bottom, rgba(251, 191, 36, 0.28) 0%, rgba(251, 191, 36, 0.08) 45%, rgba(251, 191, 36, 0) 100%)',
              filter: 'blur(4px)',
            }}
          />

          <button
            ref={buttonRef}
            type="button"
            onClick={handleToggle}
            onMouseEnter={() => swingLamp(0.75, false)}
            aria-label={
              isDark
                ? 'Pull 3D lamp to switch to light mode'
                : 'Pull 3D lamp to switch to dark mode'
            }
            aria-pressed={!isDark}
            className="cursor-target group relative -mt-2 flex h-[78px] w-[68px] sm:h-[86px] sm:w-[74px] items-start justify-center cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-2xl"
            style={{ perspective: '420px' }}
          >
            {/* Ambient radial halo behind the 3D shade */}
            <span
              aria-hidden="true"
              className={cn(
                'pointer-events-none absolute top-7 left-1/2 -translate-x-1/2 h-14 w-14 rounded-full blur-xl transition-all duration-400',
                isDark
                  ? 'bg-[#34D399]/18 opacity-55 group-hover:opacity-85'
                  : 'bg-amber-400/55 opacity-95 group-hover:scale-110'
              )}
            />

            {/* 3D Pendulum Lamp Assembly */}
            <div
              ref={lampAssemblyRef}
              className="relative z-10 h-full w-full origin-top will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <svg
                viewBox="0 0 84 98"
                fill="none"
                aria-hidden="true"
                className="h-full w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.28)]"
              >
                <defs>
                  {/* 3D Metallic Cap Gradient */}
                  <linearGradient id={`${uid}-cap`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={isDark ? '#2E3440' : '#4A3F35'} />
                    <stop offset="35%" stopColor={isDark ? '#646D7E' : '#B99465'} />
                    <stop offset="70%" stopColor={isDark ? '#323844' : '#7D6344'} />
                    <stop offset="100%" stopColor={isDark ? '#1A1E25' : '#332A22'} />
                  </linearGradient>

                  {/* 3D Sculpted Conical Shade Gradient */}
                  <linearGradient id={`${uid}-shade`} x1="0" y1="0" x2="1" y2="0.15">
                    <stop offset="0%" stopColor={isDark ? '#1D222B' : '#262A30'} />
                    <stop offset="28%" stopColor={isDark ? '#464F60' : '#58606E'} />
                    <stop offset="52%" stopColor={isDark ? '#2B313D' : '#353A44'} />
                    <stop offset="85%" stopColor={isDark ? '#161A22' : '#1E2229'} />
                    <stop offset="100%" stopColor={isDark ? '#0F1218' : '#14171D'} />
                  </linearGradient>

                  {/* 3D Specular Rim Highlight */}
                  <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
                    <stop offset="35%" stopColor={isDark ? 'rgba(255,255,255,0.45)' : 'rgba(253,230,138,0.85)'} />
                    <stop offset="100%" stopColor="rgba(255,255,255,0.12)" />
                  </linearGradient>

                  {/* 3D Underside Inner Cavity Gradient */}
                  <radialGradient id={`${uid}-cavity`} cx="50%" cy="42%" r="60%">
                    <stop
                      offset="0%"
                      stopColor={isDark ? '#1E293B' : '#FEF3C7'}
                    />
                    <stop
                      offset="55%"
                      stopColor={isDark ? '#131922' : '#F59E0B'}
                      stopOpacity={isDark ? '0.95' : '0.85'}
                    />
                    <stop
                      offset="100%"
                      stopColor={isDark ? '#0B0E14' : '#78350F'}
                    />
                  </radialGradient>

                  {/* 3D Volumetric Bulb Sphere */}
                  <radialGradient id={`${uid}-bulb`} cx="38%" cy="35%" r="65%">
                    <stop offset="0%" stopColor={isDark ? '#A7F3D0' : '#FFFFFF'} />
                    <stop offset="45%" stopColor={isDark ? '#34D399' : '#FDE047'} />
                    <stop offset="100%" stopColor={isDark ? '#065F46' : '#D97706'} />
                  </radialGradient>
                </defs>

                {/* Ceiling / Header Anchor Plate */}
                <ellipse
                  cx="42"
                  cy="4"
                  rx="10"
                  ry="2.6"
                  fill={`url(#${uid}-cap)`}
                />

                {/* Suspension Cord */}
                <line
                  x1="42"
                  y1="4"
                  x2="42"
                  y2="20"
                  stroke={isDark ? '#64748B' : '#475569'}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* 3D Cylindrical Brass/Metal Socket */}
                <path
                  d="M35 20 C35 18.2, 49 18.2, 49 20 L50.5 30 C50.5 32, 33.5 32, 33.5 30 Z"
                  fill={`url(#${uid}-cap)`}
                />
                <ellipse
                  cx="42"
                  cy="20"
                  rx="7"
                  ry="2"
                  fill={isDark ? '#788296' : '#D4B07E'}
                  opacity="0.7"
                />

                {/* 3D Dome / Conical Lampshade Outer Body */}
                <path
                  d="M33.5 29 C23 32, 13 43, 11 54 C11 56, 73 56, 73 54 C71 43, 61 32, 50.5 29 Z"
                  fill={`url(#${uid}-shade)`}
                />

                {/* 3D Shade Specular Sheen Stripe */}
                <path
                  d="M35.5 30.5 C28 35, 22 44, 20.5 52.5 L26 53 C27.5 44.5, 32 35.5, 37.8 30.8 Z"
                  fill="rgba(255,255,255,0.14)"
                />

                {/* 3D Elliptical Underside Opening (shows depth inside shade) */}
                <ellipse
                  cx="42"
                  cy="54.2"
                  rx="31"
                  ry="7.8"
                  fill={`url(#${uid}-cavity)`}
                  stroke={`url(#${uid}-rim)`}
                  strokeWidth="1.4"
                />

                {/* 3D Glowing Bulb Sphere peeking out of the shade */}
                <circle
                  cx="42"
                  cy="55.5"
                  r="6.6"
                  fill={`url(#${uid}-bulb)`}
                />
                {/* Bulb Specular Dot */}
                <circle
                  cx="39.8"
                  cy="53.4"
                  r="1.8"
                  fill="#FFFFFF"
                  opacity={isDark ? '0.55' : '0.9'}
                />

                {/* Tactile Hanging Pull-Chain + 3D Bead */}
                <g ref={pullCordRef}>
                  <line
                    x1="54"
                    y1="57.5"
                    x2="54"
                    y2="75"
                    stroke={isDark ? '#94A3B8' : '#78350F'}
                    strokeWidth="1.3"
                    strokeDasharray="1.8 1.6"
                  />
                  <circle
                    cx="54"
                    cy="78"
                    r="3.4"
                    fill={`url(#${uid}-cap)`}
                    stroke={isDark ? 'rgba(52,211,153,0.55)' : 'rgba(245,158,11,0.75)'}
                    strokeWidth="1"
                  />
                  <circle cx="52.9" cy="76.9" r="1" fill="#FFFFFF" opacity="0.65" />
                </g>
              </svg>
            </div>
          </button>
        </div>
      </CoconutTooltip>

      {/* Radial light/dusk pulse wave from the 3D lamp bulb */}
      {pulse && (
        <div
          key={pulse.id}
          ref={pulseRef}
          aria-hidden="true"
          className="pointer-events-none fixed z-50 rounded-full will-change-[transform,opacity]"
          style={{
            left: pulse.x - 140,
            top: pulse.y - 140,
            width: 280,
            height: 280,
            background: pulse.toLight
              ? `radial-gradient(circle, ${LAMP_WARM_GLOW} 0%, rgba(251, 191, 36, 0) 70%)`
              : `radial-gradient(circle, ${LAMP_DUSK_GLOW} 0%, rgba(15, 17, 21, 0) 70%)`,
          }}
        />
      )}
    </>
  );
}
