import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CoconutTagProps extends React.HTMLAttributes<HTMLSpanElement> {
  subtle?: boolean;
}

export function CoconutTag({
  className,
  subtle = false,
  children,
  ...props
}: CoconutTagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[12.5px] font-medium tracking-[-0.01em]',
        'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        subtle
          ? 'bg-transparent border border-[var(--line)] text-[var(--muted)]'
          : 'bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] shadow-[0_1px_2px_rgba(20,22,26,0.04),inset_0_1px_0_rgba(255,255,255,0.75)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]',
        'hover:border-[var(--accent)]/50 hover:-translate-y-0.5 active:scale-[0.97]',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
