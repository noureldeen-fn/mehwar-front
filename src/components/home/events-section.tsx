'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';
import { Search, Calendar, MapPin, SlidersHorizontal } from 'lucide-react';

export function EventsSection() {
  const t = useTranslations('eventsTable');
  const tCommon = useTranslations('common');

  const [searchQuery, setSearchQuery] = React.useState('');

  const events = [
    {
      id: '1',
      slug: 'ai-hackathon-2026',
      name: t('event1Name'),
      host: t('event1Host'),
      university: t('event1Uni'),
      category: t('event1Category'),
      date: t('event1Date'),
      capacity: t('event1Capacity'),
      status: 'open',
    },
    {
      id: '2',
      slug: 'industrial-summit-2026',
      name: t('event2Name'),
      host: t('event2Host'),
      university: t('event2Uni'),
      category: t('event2Category'),
      date: t('event2Date'),
      capacity: t('event2Capacity'),
      status: 'upcoming',
    },
    {
      id: '3',
      slug: 'sustainable-enterprise-expo',
      name: t('event3Name'),
      host: t('event3Host'),
      university: t('event3Uni'),
      category: t('event3Category'),
      date: t('event3Date'),
      capacity: t('event3Capacity'),
      status: 'soldOut',
    },
    {
      id: '4',
      slug: 'formula-student-trials',
      name: t('event4Name'),
      host: t('event4Host'),
      university: t('event4Uni'),
      category: t('event4Category'),
      date: t('event4Date'),
      capacity: t('event4Capacity'),
      status: 'open',
    },
    {
      id: '5',
      slug: 'industrial-summit-2026',
      name: t('event5Name'),
      host: t('event5Host'),
      university: t('event5Uni'),
      category: t('event5Category'),
      date: t('event5Date'),
      capacity: t('event5Capacity'),
      status: 'upcoming',
    },
  ];

  const filteredEvents = events.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.university.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.host.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'open':
        return <Badge variant="success">{t('statusOpen')}</Badge>;
      case 'upcoming':
        return <Badge variant="nile">{t('statusUpcoming')}</Badge>;
      case 'soldOut':
        return <Badge variant="warning">{t('statusSoldOut')}</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <section id="events" className="space-y-6 pt-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-start">
        <div className="space-y-1.5">
          <Badge variant="outline" className="text-xs">
            {t('sectionEyebrow')}
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
            {t('sectionTitle')}
          </h2>
          <p className="text-sm text-ink-soft max-w-xl">
            {t('sectionSubtitle')}
          </p>
        </div>
      </div>

      {/* Filter and Search Bar (Stripe Dashboard Density) */}
      <div className="rounded-[12px] border border-line bg-surface p-3 shadow-token flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <div className="relative flex-1">
          <Search className="size-4 stroke-[1.5] absolute start-3 top-1/2 -translate-y-1/2 text-ink-soft" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="ps-9 pe-4 h-9 text-xs border-line bg-ivory/50"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 text-xs">
            <SlidersHorizontal className="size-3.5 stroke-[1.5]" />
            <span>{tCommon('filter')}</span>
          </Button>
          <span className="text-xs text-ink-soft tabular-nums ps-2">
            {t('rowsCount', { count: filteredEvents.length, total: events.length })}
          </span>
        </div>
      </div>

      {/* Enterprise Data Table */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('columns.eventName')}</TableHead>
            <TableHead>{t('columns.hostClub')}</TableHead>
            <TableHead>{t('columns.university')}</TableHead>
            <TableHead>{t('columns.category')}</TableHead>
            <TableHead>{t('columns.date')}</TableHead>
            <TableHead>{t('columns.status')}</TableHead>
            <TableHead>{t('columns.capacity')}</TableHead>
            <TableHead className="text-end">{t('columns.actions')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="font-medium text-ink">
                  {event.name}
                </TableCell>
                <TableCell className="text-ink-soft text-xs sm:text-sm">
                  {event.host}
                </TableCell>
                <TableCell className="text-ink-soft text-xs sm:text-sm">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="size-3.5 stroke-[1.5] text-ink-soft shrink-0" />
                    <span>{event.university}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="inline-block px-2 py-0.5 rounded-[6px] border border-line bg-ivory text-xs text-ink-soft">
                    {event.category}
                  </span>
                </TableCell>
                <TableCell className="tabular-nums font-mono text-xs text-ink">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="size-3.5 stroke-[1.5] text-ink-soft" />
                    <span>{event.date}</span>
                  </div>
                </TableCell>
                <TableCell>{getStatusBadge(event.status)}</TableCell>
                <TableCell className="tabular-nums font-mono text-xs text-ink">
                  {event.capacity}
                </TableCell>
                <TableCell className="text-end">
                  <Button
                    asChild
                    variant={event.status === 'open' ? 'default' : 'outline'}
                    size="sm"
                    className="h-8 text-xs ps-3 pe-3"
                  >
                    <Link href={`/e/${event.slug}`}>
                      {event.status === 'open'
                        ? t('actionRegister')
                        : t('actionDetails')}
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="h-32 text-center text-ink-soft">
                <div className="space-y-1">
                  <p className="font-medium text-ink">{tCommon('emptyTitle')}</p>
                  <p className="text-xs">{tCommon('emptyDescription')}</p>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </section>
  );
}
