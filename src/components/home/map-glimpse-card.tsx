'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MapGlimpseCard() {
  const t = useTranslations('landing');
  const locale = useLocale();

  return (
    <div className="relative mx-auto w-full max-w-4xl rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token overflow-hidden">
      {/* Background subtle geometric canvas pattern (No gradients, pure lines) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none" aria-hidden="true">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid-pattern" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern)" />
        </svg>
      </div>

      <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left / Info Column */}
        <div className="space-y-4 text-start max-w-md">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--nile)]/10 text-[var(--nile)] border border-[var(--nile)]/20 text-xs font-medium">
            <Sparkles className="size-3.5" strokeWidth={1.5} />
            <span>{t('mapGlimpseBadge')}</span>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-tight">
            {t('mapGlimpseTitle')}
          </h3>

          <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
            {t('mapGlimpseSubtitle')}
          </p>

          <div className="pt-2">
            <Button asChild variant="default" size="default" className="gap-2">
              <Link href="/map">
                <Compass className="size-4" strokeWidth={1.5} />
                <span>{t('mapGlimpseCta')}</span>
                <ArrowRight className="size-4 rtl:rotate-180" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right / Isometric Campus Glimpse Simulation */}
        <div className="relative w-full md:w-80 h-56 rounded-[12px] border border-line bg-ivory/60 p-4 flex items-center justify-center overflow-hidden shrink-0">
          {/* Simulated isometric mini district */}
          <div className="relative size-full flex items-center justify-center">
            {/* Campus Center Glow Circle */}
            <div className="absolute size-44 rounded-full border border-dashed border-[var(--accent-bright)]/40 bg-[var(--accent-bright)]/5 animate-pulse" />

            {/* Isometric Building 1 (Tall, Lit Windows) */}
            <div className="absolute -translate-x-8 -translate-y-4 flex flex-col items-center">
              <div className="relative w-14 h-16 rounded-[4px] border border-line bg-surface shadow-token flex flex-col justify-between p-1">
                {/* Roof Flag */}
                <div className="absolute -top-3.5 end-1 size-3 border-s-2 border-b-2 border-primary rotate-45" />
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <div className="size-2 rounded-[1px] bg-[var(--accent-bright)] animate-pulse" />
                  <div className="size-2 rounded-[1px] bg-[var(--accent-bright)]" />
                  <div className="size-2 rounded-[1px] bg-[var(--accent-bright)]" />
                  <div className="size-2 rounded-[1px] bg-[var(--accent-bright)] animate-pulse" />
                </div>
                <div className="text-[8px] font-semibold text-ink-soft text-center truncate">
                  IEEE
                </div>
              </div>
            </div>

            {/* Isometric Building 2 (Medium, Enactus) */}
            <div className="absolute translate-x-10 translate-y-3 flex flex-col items-center">
              <div className="relative w-12 h-12 rounded-[4px] border border-line bg-surface shadow-token flex flex-col justify-between p-1">
                <div className="grid grid-cols-2 gap-1 pt-1">
                  <div className="size-1.5 rounded-[1px] bg-[var(--accent-bright)]" />
                  <div className="size-1.5 rounded-[1px] bg-line" />
                </div>
                <div className="text-[8px] font-semibold text-ink-soft text-center truncate">
                  Enactus
                </div>
              </div>
            </div>

            {/* Isometric Building 3 (Compact, GDSC) */}
            <div className="absolute -translate-x-12 translate-y-8 flex flex-col items-center">
              <div className="relative w-10 h-10 rounded-[4px] border border-line bg-surface shadow-token flex flex-col justify-between p-1">
                <div className="size-1.5 rounded-[1px] bg-[var(--accent-bright)]" />
                <div className="text-[7px] font-semibold text-ink-soft text-center truncate">
                  GDSC
                </div>
              </div>
            </div>

            {/* Central Campus Badge */}
            <div className="relative z-10 px-3 py-1.5 rounded-full border border-line bg-surface text-ink shadow-token text-xs font-medium flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-primary" />
              <span className="font-semibold text-[11px]">
                {locale === 'ar' ? 'حرم جامعة القاهرة' : 'Cairo University Campus'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
