import * as React from 'react';
import { cn } from '@/lib/utils';

export type CoconutChipTone = 'neutral' | 'merged' | 'open' | 'reviewed' | 'accent';

export interface CoconutChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: CoconutChipTone;
  dot?: boolean;
  interactive?: boolean;
  active?: boolean;
}

const TONE_MAP: Record<CoconutChipTone, string> = {
  neutral:
    'bg-[var(--surface-elevated)] text-[var(--muted)] border-[var(--line)]',
  merged:
    'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30 font-semibold',
  open:
    'bg-[var(--tint-soft)] text-[var(--tint)] border-[var(--tint)]/30 font-semibold',
  reviewed:
    'bg-[var(--warn-soft)] text-[var(--warn)] border-[var(--warn)]/30 font-semibold',
  accent:
    'bg-[var(--accent)] text-[var(--accent-ink)] border-transparent font-semibold',
};

export function CoconutChip({
  className,
  tone = 'neutral',
  dot = false,
  interactive = false,
  active = false,
  children,
  ...props
}: CoconutChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] leading-none font-mono tracking-tight',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
        'transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
        TONE_MAP[tone],
        interactive &&
          'cursor-pointer hover:-translate-y-0.5 active:scale-[0.96]',
        active && 'ring-2 ring-[var(--accent)]/40',
        className
      )}
      {...props}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-current shrink-0"
        />
      )}
      {children}
    </span>
  );
}
