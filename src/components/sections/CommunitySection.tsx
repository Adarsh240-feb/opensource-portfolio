import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { MapPin } from 'lucide-react';
import { COMMUNITY_MILESTONES } from '@/data/content';
import { MOTION_EASING, useReducedMotion } from '@/lib/motion';

export function CommunitySection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = trackRef.current;
    if (!el || reducedMotion) return;

    const cards = el.querySelectorAll('.community-card');
    if (cards.length === 0) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        animate(cards, {
          y: [22, 0],
          opacity: [0, 1],
          duration: 520,
          ease: MOTION_EASING,
          delay: stagger(80),
        });
        io.disconnect();
      },
      { threshold: 0.15 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reducedMotion]);

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="relative py-24 sm:py-32 border-t border-[var(--line)]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-10">
          <h2
            id="community-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06]"
          >
            Bringing{' '}
            <span className="serif-accent font-normal text-[1.08em] text-[var(--accent)]">
              50+ students
            </span>{' '}
            into upstream code.
          </h2>
        </div>

        {/* Horizontal scroll timeline on smaller viewports / 3-col grid on desktop */}
        <div
          ref={trackRef}
          className="flex lg:grid lg:grid-cols-3 gap-5 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory"
        >
          {COMMUNITY_MILESTONES.map((item) => (
            <article
              key={item.id}
              className="community-card surface-card surface-card-interactive snap-start shrink-0 w-[84vw] sm:w-[360px] lg:w-auto rounded-3xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[11.5px]">
                  <span className="text-[var(--muted)]">{item.date}</span>
                  <span className="text-[var(--accent)] font-medium">{item.metric}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[var(--ink)] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[12px] text-[var(--accent)] font-medium">
                  {item.role}
                </p>

                <p className="mt-3 text-[14.5px] text-[var(--muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3.5 border-t border-[var(--line)] flex items-center gap-1.5 font-mono text-[11.5px] text-[var(--muted)]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{item.location}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
