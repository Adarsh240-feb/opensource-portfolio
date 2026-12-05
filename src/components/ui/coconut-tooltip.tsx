import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CoconutTooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
  side?: 'top' | 'bottom';
  align?: 'center' | 'end';
  className?: string;
}

export function CoconutTooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  className,
}: CoconutTooltipProps) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {React.cloneElement(children as React.ReactElement<{ 'aria-describedby'?: string }>, {
        'aria-describedby': open ? id : undefined,
      })}
      <span
        id={id}
        role="tooltip"
        className={cn(
          'pointer-events-none absolute z-50 whitespace-nowrap',
          'rounded-full border border-[var(--line)] bg-[var(--ink)] text-[var(--surface)]',
          'px-3 py-1 text-[11.5px] font-mono shadow-lg',
          'transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2',
          side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
          open
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-1 scale-95',
          className
        )}
      >
        {content}
      </span>
    </span>
  );
}
