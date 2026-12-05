import { cn } from '@/lib/utils';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

export interface CoconutSegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

export function CoconutSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className,
}: CoconutSegmentedControlProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--line)]',
        'bg-[var(--surface-elevated)] p-1 shadow-[inset_0_1px_2px_rgba(20,22,26,0.05)]',
        className
      )}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium cursor-pointer',
              'transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.96]',
              selected
                ? 'bg-[var(--surface)] text-[var(--ink)] shadow-[0_1px_3px_rgba(20,22,26,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.08)]'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            )}
          >
            <span>{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'font-mono text-[11px] px-1.5 py-0.2 rounded-full',
                  selected
                    ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'text-[var(--muted)]/80'
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
