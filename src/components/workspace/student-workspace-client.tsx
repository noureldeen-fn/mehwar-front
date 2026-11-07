'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/routing';
import {
  StudentProfile,
  StudentTicket,
  StudentActivityMembership,
  SavedOpportunity,
} from '@/lib/data';
import { QrTicketCard } from '@/components/ui/qr-ticket';
import { VerifiedBrassBadge } from '@/components/ui/verified-badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import {
  QrCode,
  Calendar,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  GraduationCap,
  Bookmark,
  X,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudentWorkspaceClientProps {
  profile: StudentProfile;
  tickets: StudentTicket[];
  activities: StudentActivityMembership[];
  opportunities: SavedOpportunity[];
}

export function StudentWorkspaceClient({
  profile,
  tickets: initialTickets,
  activities,
  opportunities: initialOpportunities,
}: StudentWorkspaceClientProps) {
  const t = useTranslations('studentWorkspace');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const router = useRouter();

  const [activeTicketModal, setActiveTicketModal] = React.useState<StudentTicket | null>(null);
  const [ticketsList] = React.useState<StudentTicket[]>(initialTickets);
  const [opportunitiesList, setOpportunitiesList] = React.useState<SavedOpportunity[]>(initialOpportunities);
  const [checklist, setChecklist] = React.useState(profile.completenessChecklist);

  // Calculate profile completeness percent
  const completedCount = checklist.filter((item) => item.completed).length;
  const completenessPercent = Math.round((completedCount / checklist.length) * 100);

  const handleToggleCheckItem = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleRemoveOpportunity = (id: string) => {
    setOpportunitiesList((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-ivory pb-24 md:pb-16">
      {/* Top Banner / Student Greeting */}
      <section className="border-b border-line bg-surface pt-8 pb-8 ps-4 pe-4 md:ps-8 md:pe-8">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="size-16 md:size-20 rounded-full border border-line bg-ivory flex items-center justify-center font-display text-2xl md:text-3xl font-semibold text-primary shrink-0 select-none">
                {profile.name.charAt(0)}
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink" dir="auto">
                    {profile.name}
                  </h1>
                  <VerifiedBrassBadge />
                </div>
                <p className="text-sm md:text-base text-ink-soft">
                  {profile.headline}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft pt-1">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="size-3.5 stroke-[1.5]" />
                    {profile.faculty}, {profile.university}
                  </span>
                  <span>&bull;</span>
                  <span className="tabular-nums font-mono">
                    Class of {profile.graduationYear}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button asChild variant="outline" size="sm" className="h-10 min-h-[44px]">
                <Link href={`/p/${profile.handle}`}>
                  <Sparkles className="size-4 stroke-[1.5] text-primary me-1.5" />
                  {t('viewPublicProfile')}
                </Link>
              </Button>
              <Button asChild variant="default" size="sm" className="h-10 min-h-[44px]">
                <Link href="/explore">
                  <ArrowUpRight className="size-4 stroke-[1.5] me-1.5 rtl:rotate-180" />
                  {tNav('explore')}
                </Link>
              </Button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
            <div className="rounded-[10px] border border-line bg-ivory/60 p-4">
              <div className="text-xs text-ink-soft font-medium">{t('quickStats.activeTickets')}</div>
              <div className="text-2xl font-semibold text-ink tabular-nums font-mono mt-1">
                {ticketsList.filter((tk) => tk.status === 'active').length}
              </div>
            </div>
            <div className="rounded-[10px] border border-line bg-ivory/60 p-4">
              <div className="text-xs text-ink-soft font-medium">{t('quickStats.activitiesJoined')}</div>
              <div className="text-2xl font-semibold text-ink tabular-nums font-mono mt-1">
                {activities.length}
              </div>
            </div>
            <div className="rounded-[10px] border border-line bg-ivory/60 p-4">
              <div className="text-xs text-ink-soft font-medium">{t('quickStats.verifiedHours')}</div>
              <div className="text-2xl font-semibold text-ink tabular-nums font-mono mt-1">
                42
              </div>
            </div>
            <div className="rounded-[10px] border border-line bg-ivory/60 p-4">
              <div className="text-xs text-ink-soft font-medium">{t('quickStats.profileStrength')}</div>
              <div className="text-2xl font-semibold text-primary tabular-nums font-mono mt-1">
                {completenessPercent}%
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <main className="max-w-[1200px] mx-auto ps-4 pe-4 md:ps-8 md:pe-8 pt-8 space-y-12">
        {/* 1. PROFILE COMPLETENESS METER */}
        <section
          aria-labelledby="completeness-heading"
          className="rounded-[12px] border border-line bg-surface p-5 md:p-6 shadow-token"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary stroke-[1.5]" />
                <h2 id="completeness-heading" className="font-display text-lg md:text-xl font-semibold text-ink">
                  {t('completeness.title')}
                </h2>
              </div>
              <p className="text-xs md:text-sm text-ink-soft mt-1">
                {t('completeness.description')}
              </p>
            </div>
            <div className="text-sm font-semibold text-ink tabular-nums font-mono bg-ivory px-3 py-1.5 rounded-[8px] border border-line shrink-0 self-start md:self-center">
              {t('completeness.percentage', { percent: completenessPercent })}
            </div>
          </div>

          {/* Progress Track */}
          <div
            className="w-full h-2 rounded-full bg-ivory border border-line overflow-hidden mb-6"
            role="progressbar"
            aria-valuenow={completenessPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${completenessPercent}%` }}
            />
          </div>

          {/* Actionable Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {checklist.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleToggleCheckItem(item.id)}
                className={cn(
                  'flex items-start gap-3 p-3 rounded-[10px] border text-start transition-colors duration-150 cursor-pointer min-h-[48px]',
                  item.completed
                    ? 'border-line bg-ivory/40 text-ink-soft'
                    : 'border-primary/40 bg-surface text-ink hover:border-primary'
                )}
              >
                {item.completed ? (
                  <CheckCircle2 className="size-5 text-primary shrink-0 stroke-[1.5] mt-0.5" />
                ) : (
                  <Circle className="size-5 text-ink-soft shrink-0 stroke-[1.5] mt-0.5" />
                )}
                <span className={cn('text-xs md:text-sm leading-snug', item.completed && 'line-through text-ink-soft')}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 2. MY ACTIVE QR TICKETS */}
        <section aria-labelledby="tickets-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="tickets-heading" className="font-display text-xl md:text-2xl font-semibold text-ink">
                {t('tickets.title')}
              </h2>
              <p className="text-xs md:text-sm text-ink-soft">
                {t('tickets.description')}
              </p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/explore">
                {t('tickets.browseEvents')}
                <ArrowUpRight className="size-4 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          {ticketsList.length === 0 ? (
            <EmptyState
              title={t('tickets.noTicketsTitle')}
              description={t('tickets.noTicketsDesc')}
              actionLabel={t('tickets.browseEvents')}
              onAction={() => router.push('/explore')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {ticketsList.map((ticket) => (
                <div
                  key={ticket.id}
                  className="rounded-[12px] border border-line bg-surface p-5 shadow-token flex flex-col justify-between space-y-4 hover:border-ink-soft/40 transition-colors duration-150"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-ivory text-ink border border-line">
                        <QrCode className="size-3 stroke-[1.5] text-primary" />
                        {ticket.category}
                      </span>
                      <span className={cn(
                        'text-[11px] font-medium px-2 py-0.5 rounded-full border',
                        ticket.status === 'active'
                          ? 'border-primary/30 text-primary bg-primary/5'
                          : 'border-line text-ink-soft bg-ivory'
                      )}>
                        {ticket.status === 'active' ? t('tickets.statusActive') : t('tickets.statusCheckedIn')}
                      </span>
                    </div>

                    <h3 className="font-semibold text-ink text-base line-clamp-2">
                      {ticket.eventName}
                    </h3>

                    <p className="text-xs text-ink-soft">
                      {ticket.hostClub}
                    </p>

                    <div className="space-y-1 text-xs text-ink-soft pt-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="size-3.5 stroke-[1.5] shrink-0" />
                        <span className="font-mono tabular-nums">{ticket.eventDate}</span>
                        <span>&bull;</span>
                        <span className="font-mono tabular-nums">{ticket.eventTime}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <Clock className="size-3.5 stroke-[1.5] shrink-0" />
                        <span className="truncate">{ticket.eventLocation}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-ink-soft tabular-nums">
                      {ticket.ticketNumber}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTicketModal(ticket)}
                      className="h-9 min-h-[44px]"
                    >
                      <QrCode className="size-4 stroke-[1.5] me-1.5" />
                      {t('tickets.viewPass')}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 3. MY ACTIVITIES */}
        <section aria-labelledby="activities-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="activities-heading" className="font-display text-xl md:text-2xl font-semibold text-ink">
                {t('activities.title')}
              </h2>
              <p className="text-xs md:text-sm text-ink-soft">
                {t('activities.description')}
              </p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/explore">
                {t('activities.browseActivities')}
                <ArrowUpRight className="size-4 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          {activities.length === 0 ? (
            <EmptyState
              title={t('activities.noActivitiesTitle')}
              description={t('activities.noActivitiesDesc')}
              actionLabel={t('activities.browseActivities')}
              onAction={() => router.push('/explore')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activities.map((act) => (
                <div
                  key={act.id}
                  className="rounded-[12px] border border-line bg-surface p-5 shadow-token flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-primary px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                        {act.role}
                      </span>
                      <VerifiedBrassBadge />
                    </div>

                    <h3 className="font-semibold text-ink text-base md:text-lg">
                      {act.activityName}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                      <span>{act.university}</span>
                      <span>&bull;</span>
                      <span className="font-mono tabular-nums">{act.period}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-line flex flex-wrap items-center gap-2">
                    {act.hasStudioAccess && (
                      <Button asChild variant="default" size="sm" className="h-9 min-h-[44px]">
                        <Link href="/studio">
                          <Layers className="size-4 stroke-[1.5] me-1.5" />
                          {t('activities.openStudio')}
                        </Link>
                      </Button>
                    )}
                    <Button asChild variant="outline" size="sm" className="h-9 min-h-[44px]">
                      <Link href={`/a/${act.activitySlug}`}>
                        <ExternalLink className="size-4 stroke-[1.5] me-1.5" />
                        {t('activities.viewPublic')}
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. SAVED OPPORTUNITIES & DEADLINES */}
        <section aria-labelledby="opportunities-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 id="opportunities-heading" className="font-display text-xl md:text-2xl font-semibold text-ink">
                {t('opportunities.title')}
              </h2>
              <p className="text-xs md:text-sm text-ink-soft">
                {t('opportunities.description')}
              </p>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/explore">
                {t('opportunities.exploreOpportunities')}
                <ArrowUpRight className="size-4 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          {opportunitiesList.length === 0 ? (
            <EmptyState
              title={t('opportunities.noOpportunitiesTitle')}
              description={t('opportunities.noOpportunitiesDesc')}
              actionLabel={t('opportunities.exploreOpportunities')}
              onAction={() => router.push('/explore')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {opportunitiesList.map((op) => (
                <div
                  key={op.id}
                  className="rounded-[12px] border border-line bg-surface p-5 shadow-token flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-ivory text-ink border border-line">
                        {op.badgeText}
                      </span>
                      <span className="text-xs font-mono font-medium text-danger tabular-nums">
                        {t('opportunities.daysLeft', { days: op.daysRemaining })}
                      </span>
                    </div>

                    <h3 className="font-semibold text-ink text-base">
                      {op.title}
                    </h3>

                    <p className="text-xs text-ink-soft">
                      {op.organization}
                    </p>

                    <div className="text-[11px] text-ink-soft flex items-center gap-1 font-mono tabular-nums pt-1">
                      <Clock className="size-3.5 stroke-[1.5]" />
                      <span>Deadline: {op.deadline}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemoveOpportunity(op.id)}
                      className="text-xs text-ink-soft hover:text-ink min-h-[44px]"
                    >
                      <Bookmark className="size-3.5 stroke-[1.5] me-1 text-primary" />
                      {tCommon('cancel')}
                    </Button>
                    <Button asChild variant="default" size="sm" className="h-9 min-h-[44px]">
                      <Link href={op.link}>
                        {t('opportunities.applyNow')}
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* TICKET QR FULL MODAL */}
      {activeTicketModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ticket-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-lg rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 id="ticket-modal-title" className="font-display font-semibold text-ink text-lg">
                {t('tickets.viewPass')}
              </h3>
              <button
                type="button"
                onClick={() => setActiveTicketModal(null)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <QrTicketCard
              ticketId={activeTicketModal.ticketNumber}
              eventTitle={activeTicketModal.eventName}
              hostOrg={activeTicketModal.hostClub}
              attendeeName={profile.name}
              venue={activeTicketModal.eventLocation}
              dateTimeDisplay={`${activeTicketModal.eventDate} • ${activeTicketModal.eventTime}`}
              seatNumber="Zone A-12"
              tier="delegate"
            />

            <div className="text-center text-xs text-ink-soft pt-1">
              {t('tickets.scanInstructions')}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
