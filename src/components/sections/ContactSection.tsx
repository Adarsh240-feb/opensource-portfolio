import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { SITE_META } from '@/data/content';
import { CoconutButton } from '@/components/ui/coconut-button';
import { useCoconutToast } from '@/components/ui/coconut-toast';

export function ContactSection() {
  const { pushToast } = useCoconutToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      pushToast({
        title: 'Email copied to clipboard',
        description: SITE_META.email,
        tone: 'success',
      });
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast({
        title: 'Copy unavailable',
        description: `Reach me directly at ${SITE_META.email}`,
        tone: 'info',
      });
    }
  };

  const links = [
    { label: 'GitHub', href: SITE_META.links.github, external: true },
    { label: 'LinkedIn', href: SITE_META.links.linkedin, external: true },
    { label: 'Gerrit', href: SITE_META.links.gerrit, external: true },
    { label: 'Phabricator', href: SITE_META.links.phabricator, external: true },
  ];

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[var(--line)] bg-[var(--surface)] pt-24 pb-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-16 border-b border-[var(--line)]">
          <div className="lg:col-span-8">
            <h2
              id="contact-heading"
              className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.02] text-[var(--ink)]"
            >
              Let&apos;s ship{' '}
              <span className="serif-accent font-normal text-[1.08em] text-[var(--accent)]">
                meaningful
              </span>{' '}
              code together.
            </h2>

            <p className="mt-5 max-w-xl text-[16.5px] text-[var(--muted)] leading-relaxed">
              Open to open-source collaboration. Whether it&apos;s MediaWiki extension work,
              Wikimedia Toolforge utilities, technical workshops, or engineering discussions — my
              inbox is open.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
            <CoconutButton
              variant="accent"
              size="lg"
              onClick={handleCopyEmail}
              className="cursor-target justify-center"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Email copied!' : 'Copy email address'}</span>
            </CoconutButton>

            <a
              href={SITE_META.links.email}
              className="cursor-target inline-flex items-center justify-center gap-2 font-mono text-[13px] text-[var(--muted)] hover:text-[var(--ink)] transition-colors py-1"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>{SITE_META.email}</span>
            </a>
          </div>
        </div>

        {/* Profile links strip */}
        <div className="py-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2.5">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="cursor-target inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 font-mono text-[12.5px] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>

          <div className="font-mono text-[12px] text-[var(--muted)]">
            © {new Date().getFullYear()} {SITE_META.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
