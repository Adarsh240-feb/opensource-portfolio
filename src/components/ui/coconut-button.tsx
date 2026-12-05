import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CoconutButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'soft' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const VARIANT_CLASSES: Record<NonNullable<CoconutButtonProps['variant']>, string> = {
  primary:
    'bg-[var(--ink)] text-[var(--surface)] border border-transparent shadow-[0_2px_8px_rgba(20,22,26,0.16),inset_0_1px_0_rgba(255,255,255,0.16)] hover:opacity-92',
  accent:
    'bg-[var(--accent)] text-[var(--accent-ink)] border border-transparent shadow-[0_4px_14px_rgba(11,123,92,0.28),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-105',
  soft:
    'bg-[var(--surface-elevated)] text-[var(--ink)] border border-[var(--line)] shadow-[0_1px_2px_rgba(20,22,26,0.04),inset_0_1px_0_rgba(255,255,255,0.7)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-[var(--accent)]/45 hover:bg-[var(--surface)]',
  outline:
    'bg-transparent text-[var(--ink)] border border-[var(--line)] hover:bg-[var(--surface)] hover:border-[var(--ink)]/30',
  ghost:
    'bg-transparent text-[var(--muted)] border border-transparent hover:text-[var(--ink)] hover:bg-[var(--surface-elevated)]',
};

const SIZE_CLASSES: Record<NonNullable<CoconutButtonProps['size']>, string> = {
  sm: 'h-9 px-3.5 text-[13px] rounded-full gap-1.5',
  md: 'h-11 px-5 text-[14px] rounded-full gap-2',
  lg: 'h-12 px-6 text-[15px] rounded-full gap-2.5',
  icon: 'h-10 w-10 rounded-full p-0',
};

export const CoconutButton = React.forwardRef<HTMLButtonElement, CoconutButtonProps>(
  ({ className, variant = 'primary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center font-medium tracking-[-0.01em] select-none cursor-pointer',
          'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'active:scale-[0.965] active:translate-y-[0.5px]',
          'disabled:opacity-50 disabled:pointer-events-none',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      />
    );
  }
);
CoconutButton.displayName = 'CoconutButton';
