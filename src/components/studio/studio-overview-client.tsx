'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import {
  Organization,
  StudioSession,
  StudioTask,
  StudioExpenseRequest,
} from '@/lib/data';
import { formatEGP } from '@/lib/money';
import { Button } from '@/components/ui/button';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import {
  Clock,
  Calendar,
  AlertCircle,
  Users,
  CheckSquare,
  Wallet,
  QrCode,
  Plus,
  ShieldAlert,
  ChevronRight,
  TrendingUp,
} from 'lucide-react';

interface StudioOverviewClientProps {
  activity: Organization;
  sessions: StudioSession[];
  tasks: StudioTask[];
  expenses: StudioExpenseRequest[];
}

export function StudioOverviewClient({
  activity,
  sessions,
  tasks,
  expenses,
}: StudioOverviewClientProps) {
  const t = useTranslations('studioOverview');
  const tNav = useTranslations('studioNav');
  const locale = useLocale();

  const overdueTasks = tasks.filter((t) => t.isOverdue);
  const pendingExpenses = expenses.filter((e) => e.currentStep !== 'paid');

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Overview Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
              {t('title')}
            </h1>
            <VerifiedBadge size="sm" />
          </div>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        {/* Quick Action Triggers */}
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="outline" size="sm" className="h-9 min-h-[36px]">
            <Link href={`/studio/${activity.slug}/sessions`}>
              <QrCode className="size-3.5 stroke-[1.5] me-1.5" />
              {t('scheduleSession')}
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="h-9 min-h-[36px]">
            <Link href={`/studio/${activity.slug}/tasks`}>
              <Plus className="size-3.5 stroke-[1.5] me-1.5" />
              {t('newTask')}
            </Link>
          </Button>
          <Button asChild variant="default" size="sm" className="h-9 min-h-[36px]">
            <Link href={`/studio/${activity.slug}/wallet`}>
              <Wallet className="size-3.5 stroke-[1.5] me-1.5" />
              {t('recordExpense')}
            </Link>
          </Button>
        </div>
      </div>

      {/* 4 Core Operational Metric Tiles (Linear Density) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-[10px] border border-line bg-surface p-4 shadow-token space-y-1">
          <div className="flex items-center justify-between text-ink-soft text-xs">
            <span>{t('activeMembers')}</span>
            <Users className="size-4 stroke-[1.5]" />
          </div>
          <div className="text-2xl font-bold text-ink font-mono tabular-nums">
            {activity.members}
          </div>
          <div className="text-[11px] text-[var(--nile)] font-medium flex items-center gap-1">
            <TrendingUp className="size-3 stroke-[1.5]" />
            <span>98.2% retention</span>
          </div>
        </div>

        <div className="rounded-[10px] border border-line bg-surface p-4 shadow-token space-y-1">
          <div className="flex items-center justify-between text-ink-soft text-xs">
            <span>{t('attendanceRate')}</span>
            <Clock className="size-4 stroke-[1.5]" />
          </div>
          <div className="text-2xl font-bold text-ink font-mono tabular-nums">
            92.4%
          </div>
          <div className="text-[11px] text-ink-soft">
            (Present + 0.5 * Late) / Expected
          </div>
        </div>

        <div className="rounded-[10px] border border-line bg-surface p-4 shadow-token space-y-1">
          <div className="flex items-center justify-between text-ink-soft text-xs">
            <span>{t('openTasks')}</span>
            <CheckSquare className="size-4 stroke-[1.5]" />
          </div>
          <div className="text-2xl font-bold text-ink font-mono tabular-nums">
            {tasks.filter((t) => t.status !== 'done').length}
          </div>
          <div className="text-[11px] text-danger font-medium flex items-center gap-1">
            <AlertCircle className="size-3 stroke-[1.5]" />
            <span>{overdueTasks.length} overdue</span>
          </div>
        </div>

        <div className="rounded-[10px] border border-line bg-surface p-4 shadow-token space-y-1">
          <div className="flex items-center justify-between text-ink-soft text-xs">
            <span>{t('availableBudget')}</span>
            <Wallet className="size-4 stroke-[1.5]" />
          </div>
          <div className="text-2xl font-bold text-primary font-mono tabular-nums">
            {formatEGP(17300000, locale)}
          </div>
          <div className="text-[11px] text-ink-soft">
            Available across 3 pockets
          </div>
        </div>
      </div>

      {/* Grid of Command Center Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Sessions Card */}
        <section
          aria-labelledby="sessions-card-title"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-primary stroke-[1.5]" />
              <h2 id="sessions-card-title" className="font-semibold text-ink text-sm md:text-base">
                {t('upcomingSessions')}
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
              <Link href={`/studio/${activity.slug}/sessions`}>
                {tNav('sessions')}
                <ChevronRight className="size-3.5 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          <div className="space-y-3">
            {sessions.map((session) => (
              <div
                key={session.id}
                className="p-3.5 rounded-[8px] border border-line bg-ivory/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-medium text-ink text-xs md:text-sm">
                    {locale === 'ar' ? session.topicAr : session.topic}
                  </div>
                  <div className="text-[11px] text-ink-soft flex items-center gap-2 font-mono tabular-nums">
                    <span>{session.date}</span>
                    <span>&bull;</span>
                    <span>{session.time}</span>
                  </div>
                  <div className="text-[11px] text-ink-soft">
                    {session.venue}
                  </div>
                </div>

                <Button asChild variant="outline" size="sm" className="h-8 text-xs shrink-0 min-h-[36px]">
                  <Link href={`/studio/${activity.slug}/sessions`}>
                    <QrCode className="size-3.5 stroke-[1.5] me-1" />
                    {t('openProjector')}
                  </Link>
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Active Events & Ticket Scanner Launch */}
        <section
          aria-labelledby="events-card-title"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-primary stroke-[1.5]" />
              <h2 id="events-card-title" className="font-semibold text-ink text-sm md:text-base">
                {t('activeEvents')}
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
              <Link href={`/studio/${activity.slug}/events`}>
                {tNav('events')}
                <ChevronRight className="size-3.5 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          <div className="p-4 rounded-[10px] border border-line bg-ivory/50 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-semibold text-ink text-sm">
                  Annual Engineering & Industrial Summit 2026
                </div>
                <div className="text-xs text-ink-soft font-mono tabular-nums mt-0.5">
                  Dec 05, 2026 &bull; Faculty of Engineering Auditorium
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
                Live Registrations
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-2.5 rounded-[6px] border border-line bg-surface">
                <div className="text-ink-soft text-[11px]">Passes Issued</div>
                <div className="font-mono font-bold text-ink text-base tabular-nums">480 / 500</div>
              </div>
              <div className="p-2.5 rounded-[6px] border border-line bg-surface">
                <div className="text-ink-soft text-[11px]">Remaining Seats</div>
                <div className="font-mono font-bold text-primary text-base tabular-nums">20</div>
              </div>
            </div>

            <div className="pt-2">
              <Button asChild variant="default" size="sm" className="w-full h-9 min-h-[36px]">
                <Link href={`/studio/${activity.slug}/events`}>
                  <QrCode className="size-3.5 stroke-[1.5] me-1.5" />
                  {t('launchScanner')}
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Overdue / Urgent Tasks Card */}
        <section
          aria-labelledby="tasks-card-title"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <ShieldAlert className="size-4 text-danger stroke-[1.5]" />
              <h2 id="tasks-card-title" className="font-semibold text-ink text-sm md:text-base">
                {t('overdueTasks')}
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
              <Link href={`/studio/${activity.slug}/tasks`}>
                {tNav('tasks')}
                <ChevronRight className="size-3.5 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          <div className="space-y-2.5">
            {overdueTasks.length === 0 ? (
              <div className="text-xs text-ink-soft py-4 text-center">
                {t('noOverdueTasks')}
              </div>
            ) : (
              overdueTasks.map((tk) => (
                <div
                  key={tk.id}
                  className="p-3 rounded-[8px] border border-danger/30 bg-danger/5 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-semibold text-ink truncate">
                      {locale === 'ar' ? tk.titleAr : tk.title}
                    </div>
                    <div className="text-ink-soft flex items-center gap-2 text-[11px]">
                      <span>{tk.assigneeName}</span>
                      <span>&bull;</span>
                      <span className="font-mono text-danger tabular-nums">
                        Due: {tk.dueDate}
                      </span>
                    </div>
                  </div>
                  <Button asChild variant="outline" size="sm" className="h-8 shrink-0 text-xs min-h-[36px]">
                    <Link href={`/studio/${activity.slug}/tasks`}>
                      Resolve
                    </Link>
                  </Button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Pending Expense Approvals Card */}
        <section
          aria-labelledby="expenses-card-title"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <div className="flex items-center gap-2">
              <Wallet className="size-4 text-primary stroke-[1.5]" />
              <h2 id="expenses-card-title" className="font-semibold text-ink text-sm md:text-base">
                {t('pendingExpenses')}
              </h2>
            </div>
            <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
              <Link href={`/studio/${activity.slug}/wallet`}>
                {tNav('wallet')}
                <ChevronRight className="size-3.5 stroke-[1.5] ms-1 rtl:rotate-180" />
              </Link>
            </Button>
          </div>

          <div className="space-y-2.5">
            {pendingExpenses.length === 0 ? (
              <div className="text-xs text-ink-soft py-4 text-center">
                {t('noPendingExpenses')}
              </div>
            ) : (
              pendingExpenses.map((exp) => (
                <div
                  key={exp.id}
                  className="p-3 rounded-[8px] border border-line bg-ivory/50 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="font-semibold text-ink truncate">
                      {locale === 'ar' ? exp.titleAr : exp.title}
                    </div>
                    <div className="text-ink-soft text-[11px] flex items-center gap-2">
                      <span>Requester: {exp.requesterName}</span>
                      <span>&bull;</span>
                      <span className="font-mono tabular-nums font-semibold text-ink">
                        {formatEGP(exp.amountMinor, locale)}
                      </span>
                    </div>
                  </div>
                  <Button asChild variant="default" size="sm" className="h-8 shrink-0 text-xs min-h-[36px]">
                    <Link href={`/studio/${activity.slug}/wallet`}>
                      {t('approveExpense')}
                    </Link>
                  </Button>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
