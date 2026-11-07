'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { BuildingPlacement } from '@/lib/data';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Users, Calendar, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MapListViewProps {
  buildings: BuildingPlacement[];
  onSelectBuilding: (building: BuildingPlacement) => void;
  onClearFilters?: () => void;
  className?: string;
}

/**
 * Accessible List View for the Mehwar Map
 * 
 * Strict enterprise rules:
 * 1. Guarantees full keyboard and screen-reader access to all mapped entities.
 * 2. Visual card representation with verified badges and action buttons.
 * 3. Shows empty state if zero matches.
 */
export function MapListView({
  buildings,
  onSelectBuilding,
  onClearFilters,
  className,
}: MapListViewProps) {
  const t = useTranslations('map');

  if (buildings.length === 0) {
    return (
      <EmptyState
        title={t('noResultsTitle')}
        description={t('noResultsDesc')}
        actionLabel={t('resetView')}
        onAction={onClearFilters}
        className="my-8"
      />
    );
  }

  return (
    <div
      role="region"
      aria-label={t('viewList')}
      className={cn('grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4', className)}
    >
      {buildings.map((b) => (
        <div
          key={b.id}
          className={cn(
            'flex flex-col justify-between rounded-[14px] border border-line bg-surface p-5 shadow-token space-y-4 hover:border-line transition-colors text-start',
            b.isFaded && 'opacity-60'
          )}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-ink-soft">
                {b.universityNameAr}
              </span>
              {b.hasBrassPlaque && <VerifiedBadge size="sm" />}
            </div>

            <div>
              <span className="text-xs text-ink-soft block">{b.categoryAr}</span>
              <h4 className="font-display text-lg font-semibold text-ink mt-0.5">
                {b.activityNameAr}
              </h4>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] bg-ivory text-ink border border-line">
                <Users className="size-3.5 text-ink-soft" strokeWidth={1.5} />
                <span className="tabular-nums font-semibold">{b.membersCount}</span>
                <span className="text-ink-soft">{t('membersLabel')}</span>
              </span>

              {b.hasRoofFlag && (
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[6px] bg-primary/10 text-primary border border-primary/20 font-medium">
                  <Sparkles className="size-3" strokeWidth={1.5} />
                  <span>{t('filterRecruitmentOpen')}</span>
                </span>
              )}
            </div>

            {b.hasLitWindows && b.nextEventTitleAr && (
              <div className="p-3 rounded-[8px] bg-ivory/60 border border-line text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-primary font-semibold">
                  <Calendar className="size-3.5" strokeWidth={1.5} />
                  <span>{t('filterEvents14d')}</span>
                </div>
                <div className="font-medium text-ink">{b.nextEventTitleAr}</div>
                {b.nextEventDate && (
                  <div className="text-[11px] text-ink-soft tabular-nums">
                    {b.nextEventDate}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onSelectBuilding(b)}
            >
              <span>{t('viewMap')}</span>
            </Button>

            <Button asChild variant="default" size="sm" className="gap-1.5">
              <Link href={`/a/${b.activitySlug}`}>
                <span>{t('viewActivityProfile')}</span>
                <ArrowRight className="size-3.5 rtl:rotate-180" strokeWidth={1.5} />
              </Link>
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
