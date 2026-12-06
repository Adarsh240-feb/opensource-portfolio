export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Wikimedia community workshop"
      className="relative h-[340px] sm:h-[440px] lg:h-[520px] overflow-hidden border-t border-[var(--line)] bg-[var(--bg)]"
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
          className="h-full w-full object-cover object-[center_45%] opacity-[0.44] mix-blend-multiply contrast-[1.08] saturate-[0.85] dark:mix-blend-normal dark:opacity-[0.26] dark:contrast-100 dark:saturate-75"
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[var(--bg)] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>
    </section>
  );
}
