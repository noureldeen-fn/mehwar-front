'use client';

import * as React from 'react';
import { Link } from '@/i18n/routing';
import { BRAND } from '@/lib/brand';
import { cn } from '@/lib/utils';

interface BrandWordmarkProps {
  className?: string;
  href?: string;
}

export function BrandWordmark({ className, href = '/' }: BrandWordmarkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex items-center text-ink select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-ivory rounded-[6px] transition-colors',
        className
      )}
      aria-label={BRAND.en}
    >
      <span
        className="font-[family-name:var(--font-fraunces)] font-semibold text-xl tracking-tight leading-none text-ink"
        style={{ fontFeatureSettings: '"kern" 1' }}
      >
        {BRAND.en}
      </span>
    </Link>
  );
}
