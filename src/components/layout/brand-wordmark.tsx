'use client';

import * as React from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { BRAND } from '@/lib/brand';
import { cn } from '@/lib/utils';

interface BrandWordmarkProps {
  className?: string;
  href?: string;
}

export function BrandWordmark({ className, href = '/' }: BrandWordmarkProps) {
  const locale = useLocale();

  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center text-ink select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-[6px] transition-colors',
        className
      )}
      aria-label={`${BRAND.en} | ${BRAND.ar}`}
    >
      {/* Desktop (md: 768px+): Both scripts rendered as pure typographic wordmark */}
      <div className="hidden md:inline-flex items-baseline gap-3">
        <span
          className="font-[family-name:var(--font-fraunces)] font-semibold text-xl tracking-tight lowercase leading-none text-ink"
          style={{ fontFeatureSettings: '"kern" 1' }}
        >
          {BRAND.en}
        </span>
        <span
          className="font-[family-name:var(--font-reem-kufi)] font-semibold text-xl leading-none text-ink"
          dir="rtl"
        >
          {BRAND.ar}
        </span>
      </div>

      {/* Mobile (< 768px): Single script matching the active locale */}
      <div className="md:hidden inline-flex items-center">
        {locale === 'ar' ? (
          <span
            className="font-[family-name:var(--font-reem-kufi)] font-semibold text-xl leading-none text-ink"
            dir="rtl"
          >
            {BRAND.ar}
          </span>
        ) : (
          <span
            className="font-[family-name:var(--font-fraunces)] font-semibold text-xl tracking-tight lowercase leading-none text-ink"
            style={{ fontFeatureSettings: '"kern" 1' }}
          >
            {BRAND.en}
          </span>
        )}
      </div>
    </Link>
  );
}
