import * as React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface VerifiedBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'default';
  showTooltip?: boolean;
}

/**
 * Verified Brass Badge
 * 
 * Strict enterprise rules:
 * 1. Uses --brass (#B8893A) token.
 * 2. ALWAYS rendered with both an icon AND a localized text label ("موثق" / "Verified") - never color or icon alone.
 * 3. Includes an accessible label and title explaining the official youth care accreditation.
 */
export function VerifiedBadge({
  size = 'default',
  showTooltip = true,
  className,
  ...props
}: VerifiedBadgeProps) {
  const t = useTranslations('ui.verified');

  const label = t('badge');
  const tooltipText = t('tooltip');

  return (
    <span
      role="status"
      aria-label={`${label} - ${tooltipText}`}
      title={showTooltip ? tooltipText : undefined}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-[var(--brass)] bg-[var(--brass)]/10 font-medium text-[var(--brass-text)] select-none shrink-0',
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        className
      )}
      {...props}
    >
      <ShieldCheck
        className={cn(size === 'sm' ? 'size-3.5' : 'size-4', 'shrink-0')}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <span className="font-semibold leading-none">{label}</span>
    </span>
  );
}

export { VerifiedBadge as VerifiedBrassBadge };
