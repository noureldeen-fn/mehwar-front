import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border transition-colors select-none',
  {
    variants: {
      variant: {
        default:
          'border-line bg-ivory text-ink',
        verified:
          'border-[var(--brass)] bg-[var(--brass)]/10 text-[var(--brass-text)] font-semibold',
        nile:
          'border-[var(--nile)] bg-[var(--nile)]/10 text-[var(--nile)]',
        success:
          'border-[var(--success)] bg-[var(--success)]/10 text-[var(--success)]',
        warning:
          'border-[var(--warning)] bg-[var(--warning)]/10 text-[var(--warning)]',
        danger:
          'border-[var(--danger)] bg-[var(--danger)]/10 text-[var(--danger)]',
        outline:
          'border-line text-ink-soft bg-surface',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
