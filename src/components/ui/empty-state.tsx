import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Button } from './button';
import { cn } from '@/lib/utils';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  illustration?: React.ReactNode;
  className?: string;
}

/**
 * Standard Minimal Flat SVG Illustration
 * Strictly ink, ivory, vermilion. Zero gradients, zero emojis.
 */
function DefaultEmptyIllustration() {
  return (
    <svg
      width="120"
      height="100"
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
      aria-hidden="true"
    >
      {/* Background card base */}
      <rect
        x="18"
        y="24"
        width="84"
        height="60"
        rx="8"
        fill="var(--ivory)"
        stroke="var(--line)"
        strokeWidth="1.5"
      />
      {/* Perforated lines */}
      <line
        x1="30"
        y1="40"
        x2="60"
        y2="40"
        stroke="var(--ink-soft)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <line
        x1="30"
        y1="50"
        x2="80"
        y2="50"
        stroke="var(--ink-soft)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <line
        x1="30"
        y1="60"
        x2="70"
        y2="60"
        stroke="var(--ink-soft)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      {/* Vermilion Stamp / Badge Accent */}
      <circle
        cx="82"
        cy="32"
        r="10"
        fill="var(--primary)"
      />
      <path
        d="M78 32L81 35L87 29"
        stroke="var(--primary-fg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Standardized Empty State Component
 * 
 * Strict enterprise rules:
 * 1. 1 minimal flat SVG illustration in ink/ivory/vermilion. Strictly NO emojis, NO 3D.
 * 2. 1 concise sentence description.
 * 3. 1 primary action button.
 */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
  illustration,
  className,
}: EmptyStateProps) {
  const t = useTranslations('ui.emptyState');

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center p-8 md:p-12 rounded-[14px] border border-line bg-surface shadow-token',
        className
      )}
    >
      <div className="mb-5 select-none">
        {illustration || <DefaultEmptyIllustration />}
      </div>

      <h3 className="font-display text-lg font-semibold text-ink mb-1.5">
        {title || t('defaultTitle')}
      </h3>

      <p className="text-sm text-ink-soft max-w-md mb-6 leading-relaxed">
        {description || t('defaultDescription')}
      </p>

      {(onAction || onSecondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {onSecondaryAction && (
            <Button
              type="button"
              variant="outline"
              size="default"
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel || t('clearFilters')}
            </Button>
          )}

          {onAction && (
            <Button
              type="button"
              variant="default"
              size="default"
              onClick={onAction}
            >
              {actionLabel || t('defaultAction')}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
