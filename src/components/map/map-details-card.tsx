'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { BuildingPlacement, UniversityItem } from '@/lib/data';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { Button } from '@/components/ui/button';
import {
  X,
  Users,
  Calendar,
  Sparkles,
  ArrowRight,
  GraduationCap,
  ExternalLink,
  Flame,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MapDetailsCardProps {
  building?: BuildingPlacement | null;
  university?: UniversityItem | null;
  onClose: () => void;
}

/**
 * Map Details Card
 * 
 * Strict enterprise rules:
 * 1. Bottom Sheet on mobile (< 768px), Side Panel on desktop (>= 768px).
 * 2. WCAG 2.2 AA keyboard accessible with Esc key support.
 * 3. Verified brass badge.
 * 4. Direct CTA to Activity Profile (/a/[slug]) or Event (/e/[id]).
 */
export function MapDetailsCard({
  building,
  university,
  onClose,
}: MapDetailsCardProps) {
  const t = useTranslations('map');
  const locale = useLocale();

  // Handle ESC key to close
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!building && !university) {
    return null;
  }

  return (
    <>
      {/* Mobile Backdrop (< 768px) */}
      <div
        className="md:hidden fixed inset-0 z-40 bg-ink/20 backdrop-none transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={building ? building.activityNameAr : university?.nameAr}
        className={cn(
          'fixed z-50 bg-surface border-line shadow-token text-ink transition-transform duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)]',
          // Mobile: Bottom Sheet
          'inset-x-0 bottom-0 max-h-[85vh] rounded-t-[16px] border-t p-5 overflow-y-auto md:overflow-visible',
          // Desktop: Side Panel
          'md:inset-y-4 md:start-4 md:bottom-auto md:w-96 md:rounded-[14px] md:border md:p-6 md:max-h-[calc(100vh-2rem)] md:overflow-y-auto'
        )}
      >
        {/* Mobile Drag Indicator */}
        <div className="md:hidden mx-auto mb-3 h-1 w-12 rounded-full bg-line" />

        {/* Header: Badge & Close Button */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-line">
          <div>
            {building?.hasBrassPlaque && <VerifiedBadge size="sm" />}
            {university && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-ivory text-ink border border-line">
                <GraduationCap className="size-3.5 text-primary" strokeWidth={1.5} />
                <span>{university.governorateAr}</span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('closePanel')}
            className="size-8 flex items-center justify-center rounded-[8px] text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="size-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Content: Building / Student Activity Mode */}
        {building && (
          <div className="pt-4 space-y-4 text-start">
            <div>
              <span className="text-xs font-medium text-ink-soft block">
                {building.universityNameAr} &middot; {building.categoryAr}
              </span>
              <h3 className="font-display text-xl font-semibold text-ink mt-0.5">
                {building.activityNameAr}
              </h3>
            </div>

            {/* Metrics Chips */}
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-ivory text-ink border border-line">
                <Users className="size-3.5 text-ink-soft" strokeWidth={1.5} />
                <span className="tabular-nums font-semibold">{building.membersCount}</span>
                <span className="text-ink-soft">{t('membersLabel')}</span>
              </span>

              {building.hasRoofFlag && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[6px] bg-primary/10 text-primary border border-primary/20 font-medium">
                  <Sparkles className="size-3" strokeWidth={1.5} />
                  <span>{t('filterRecruitmentOpen')}</span>
                </span>
              )}

              {building.isFaded && (
                <span className="inline-flex items-center px-2 py-1 rounded-[6px] bg-line/40 text-ink-soft border border-line text-[11px]">
                  {t('legendFaded')}
                </span>
              )}
            </div>

            {/* Upcoming Event Box if lit */}
            {building.hasLitWindows && building.nextEventTitleAr && (
              <div className="p-3.5 rounded-[10px] bg-ivory/70 border border-line space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <Calendar className="size-3.5" strokeWidth={1.5} />
                  <span>{t('filterEvents14d')}</span>
                </div>
                <h4 className="text-sm font-semibold text-ink">
                  {building.nextEventTitleAr}
                </h4>
                {building.nextEventDate && (
                  <span className="text-xs text-ink-soft block tabular-nums">
                    {building.nextEventDate}
                  </span>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-3 border-t border-line flex flex-col gap-2">
              <Button asChild variant="default" size="default" className="w-full gap-2">
                <Link href={`/a/${building.activitySlug}`}>
                  <span>{t('viewActivityProfile')}</span>
                  <ArrowRight className="size-4 rtl:rotate-180" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>
        )}

        {/* Content: University Mode */}
        {university && (
          <div className="pt-4 space-y-4 text-start">
            <div>
              <span className="text-xs font-medium text-ink-soft block">
                {locale === 'ar' ? 'حرم جامعي معتمد' : 'Accredited Campus'}
              </span>
              <h3 className="font-display text-xl font-semibold text-ink mt-0.5">
                {university.nameAr}
              </h3>
            </div>

            <p className="text-xs text-ink-soft leading-relaxed">
              {university.descriptionAr}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-[8px] bg-ivory border border-line">
                <span className="text-ink-soft block mb-0.5">الأندية النشطة</span>
                <span className="font-display text-lg font-semibold text-ink tabular-nums">
                  {university.activeClubs}
                </span>
              </div>

              <div className="p-3 rounded-[8px] bg-ivory border border-line">
                <span className="text-ink-soft block mb-0.5">مؤشر الفعاليات</span>
                <div className="flex items-center gap-1 font-display text-lg font-semibold text-[var(--accent-bright)] tabular-nums">
                  <Flame className="size-4" strokeWidth={1.5} />
                  <span>{university.weeklyActivityVolume}%</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-line">
              <Button asChild variant="outline" size="default" className="w-full gap-2">
                <Link href={`/explore?university=${university.slug}`}>
                  <span>استعراض أنشطة الجامعة</span>
                  <ExternalLink className="size-4" strokeWidth={1.5} />
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
