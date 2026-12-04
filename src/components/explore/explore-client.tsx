'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { EventItem, UniversityItem } from '@/lib/data';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Search,
  Calendar,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ExploreClientProps {
  initialEvents: EventItem[];
  universities: UniversityItem[];
}

export function ExploreClient({ initialEvents, universities }: ExploreClientProps) {
  const t = useTranslations('explore');
  const tCommon = useTranslations('common');
  const locale = useLocale();

  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedUniversity, setSelectedUniversity] = React.useState<string>('all');
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [openSeatsOnly, setOpenSeatsOnly] = React.useState(false);

  const categories = React.useMemo(() => {
    const set = new Set<string>();
    initialEvents.forEach((e) => set.add(e.category));
    return Array.from(set);
  }, [initialEvents]);

  const filteredEvents = React.useMemo(() => {
    return initialEvents.filter((ev) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = ev.name.toLowerCase().includes(q) || ev.nameAr.includes(q);
        const matchesHost = ev.hostClub.toLowerCase().includes(q) || ev.hostClubAr.includes(q);
        const matchesUni = ev.university.toLowerCase().includes(q) || ev.universityAr.includes(q);
        if (!matchesName && !matchesHost && !matchesUni) return false;
      }

      if (selectedUniversity !== 'all' && ev.universitySlug !== selectedUniversity) {
        return false;
      }

      if (selectedCategory !== 'all' && ev.category !== selectedCategory) {
        return false;
      }

      if (openSeatsOnly && ev.remainingSeats <= 0) {
        return false;
      }

      return true;
    });
  }, [initialEvents, searchQuery, selectedUniversity, selectedCategory, openSeatsOnly]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedUniversity('all');
    setSelectedCategory('all');
    setOpenSeatsOnly(false);
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="space-y-2 text-start">
        <h1 className="font-display text-3xl font-semibold text-ink tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-ink-soft max-w-2xl leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="p-4 sm:p-5 rounded-[16px] border border-line bg-surface shadow-token space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search
              className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4 text-ink-soft opacity-60"
              strokeWidth={1.5}
            />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="ps-10"
            />
          </div>

          {/* University Dropdown */}
          <div className="sm:w-56">
            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              aria-label={t('filterUniversity')}
              className="h-11 min-h-[44px] w-full rounded-[10px] border border-line bg-surface ps-3.5 pe-8 py-2 text-xs font-medium text-ink shadow-token focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer text-start"
            >
              <option value="all">{t('allUniversities')}</option>
              {universities.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="sm:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              aria-label={t('filterCategory')}
              className="h-11 min-h-[44px] w-full rounded-[10px] border border-line bg-surface ps-3.5 pe-8 py-2 text-xs font-medium text-ink shadow-token focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer text-start"
            >
              <option value="all">{t('allCategories')}</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filter Toggles Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-line/60 text-xs">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={openSeatsOnly}
                onChange={(e) => setOpenSeatsOnly(e.target.checked)}
                className="rounded border-line text-primary focus:ring-primary"
              />
              <span className="font-medium text-ink">{t('filterOpenOnly')}</span>
            </label>
          </div>

          <span className="text-ink-soft tabular-nums">
            {t('resultsCount', { count: filteredEvents.length })}
          </span>
        </div>
      </div>

      {/* Events Results Grid */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          title={t('emptyTitle')}
          description={t('emptyDesc')}
          actionLabel={tCommon('reset')}
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((ev) => {
            const hasSeats = ev.remainingSeats > 0;
            return (
              <div
                key={ev.id}
                className="flex flex-col justify-between rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-5 hover:border-line transition-colors text-start"
              >
                <div className="space-y-3.5">
                  {/* Card Header: Category & Seats Badge */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-ivory text-ink-soft border border-line text-xs font-medium">
                      {locale === 'ar' ? ev.categoryAr : ev.category}
                    </span>

                    <span
                      className={cn(
                        'px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums',
                        hasSeats
                          ? 'bg-[var(--nile)]/10 text-[var(--nile)] border border-[var(--nile)]/20'
                          : 'bg-ivory text-ink-soft border border-line'
                      )}
                    >
                      {hasSeats
                        ? t('remainingSeatsLabel', { count: ev.remainingSeats })
                        : t('soldOut')}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-lg font-semibold text-ink leading-snug">
                    {locale === 'ar' ? ev.nameAr : ev.name}
                  </h3>

                  {/* Host Organization */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-ink-soft block font-medium truncate">
                      {locale === 'ar' ? ev.hostClubAr : ev.hostClub}
                    </span>
                    <VerifiedBadge size="sm" showTooltip={false} />
                  </div>

                  {/* Metadata: Date & Location */}
                  <div className="space-y-1.5 pt-2 border-t border-line/60 text-xs text-ink-soft">
                    <div className="flex items-center gap-2">
                      <Calendar className="size-3.5 text-primary shrink-0" strokeWidth={1.5} />
                      <span className="text-ink font-medium tabular-nums">{ev.date} &middot; {ev.time}</span>
                    </div>

                    <div className="flex items-center gap-2 truncate">
                      <MapPin className="size-3.5 text-primary shrink-0" strokeWidth={1.5} />
                      <span className="text-ink truncate">
                        {locale === 'ar' ? ev.locationAr : ev.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-ivory text-ink-soft border border-line">
                    {ev.format === 'on-campus' ? t('onCampus') : t('virtual')}
                  </span>

                  <Button asChild variant="default" size="sm" className="gap-1.5">
                    <Link href={`/e/${ev.slug}`}>
                      <span>{tCommon('details')}</span>
                      <ArrowRight className="size-3.5 rtl:rotate-180" strokeWidth={1.5} />
                    </Link>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
