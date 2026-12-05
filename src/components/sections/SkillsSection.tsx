export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Wikimedia community workshop"
      className="relative h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden border-t border-[var(--line)] bg-[var(--surface-elevated)]/45"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <img
          src="/images/wikiclub-community.jpg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-[0.22] dark:opacity-[0.24] saturate-75"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg)]/80 via-transparent to-[var(--bg)]/85" />
      </div>
    </section>
  );
}
