'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Organization, EventItem, RecruitmentRole } from '@/lib/data';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Link } from '@/i18n/routing';
import {
  Calendar,
  Clock,
  Layers,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export interface ActivityProfileClientProps {
  activity: Organization;
  upcomingEvents: EventItem[];
}

export function ActivityProfileClient({
  activity,
  upcomingEvents,
}: ActivityProfileClientProps) {
  const t = useTranslations('activityProfile');
  const tCommon = useTranslations('common');

  const [activeTab, setActiveTab] = React.useState<
    'about' | 'tracks' | 'events' | 'recruitment' | 'leadership'
  >('about');

  // Application Modal state
  const [selectedRole, setSelectedRole] = React.useState<RecruitmentRole | null>(null);
  const [applicantName, setApplicantName] = React.useState('');
  const [applicantEmail, setApplicantEmail] = React.useState('');
  const [applicantStudentId, setApplicantStudentId] = React.useState('');
  const [applicantStatement, setApplicantStatement] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = React.useState(false);

  const handleOpenApply = (role: RecruitmentRole) => {
    setSelectedRole(role);
    setApplicationSubmitted(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setApplicationSubmitted(true);
    }, 600);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Cover Banner with 1px solid border & subtle ivory/surface tone */}
      <div className="relative h-44 sm:h-56 md:h-64 w-full rounded-[16px] border border-line bg-ivory/80 overflow-hidden shadow-token flex items-center justify-center select-none">
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none" aria-hidden="true">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="cover-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cover-grid)" />
          </svg>
        </div>
        <div className="text-center space-y-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
            {activity.universityAr}
          </span>
          <div className="font-display text-2xl sm:text-3xl font-bold text-ink/70">
            {activity.accreditationId}
          </div>
        </div>
      </div>

      {/* Profile Header Card */}
      <div className="relative -mt-16 sm:-mt-20 mx-4 sm:mx-8 rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-6 text-start">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Activity Logo Badge */}
            <div className="size-20 rounded-[12px] border border-line bg-ivory flex items-center justify-center font-display text-2xl font-bold text-primary shadow-token shrink-0">
              {activity.name.slice(0, 3)}
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <VerifiedBadge size="default" />
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ivory text-ink-soft border border-line tabular-nums">
                  {t('foundedIn', { year: activity.founded })}
                </span>
                {activity.recruitmentOpen && (
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                    باب الانضمام مفتوح
                  </span>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                {activity.nameAr}
              </h1>

              <div className="text-xs text-ink-soft font-medium flex items-center gap-2">
                <span>{activity.universityAr}</span>
                <span>&middot;</span>
                <span>{activity.categoryAr}</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="flex items-center gap-4 shrink-0 border-t md:border-t-0 md:border-s border-line pt-4 md:pt-0 md:ps-6">
            <div className="text-center">
              <span className="font-display text-xl sm:text-2xl font-semibold text-ink tabular-nums block">
                {activity.members}
              </span>
              <span className="text-[11px] text-ink-soft font-medium">
                {t('activeMembers')}
              </span>
            </div>

            <div className="h-8 w-px bg-line" />

            <div className="text-center">
              <span className="font-display text-xl sm:text-2xl font-semibold text-primary tabular-nums block">
                {activity.eventsCount}
              </span>
              <span className="text-[11px] text-ink-soft font-medium">
                {t('hostedEvents')}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-line gap-2 overflow-x-auto pt-2">
          <button
            type="button"
            onClick={() => setActiveTab('about')}
            className={cn(
              'px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
              activeTab === 'about'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-ink-soft hover:text-ink'
            )}
          >
            {t('aboutHeading')}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('tracks')}
            className={cn(
              'px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
              activeTab === 'tracks'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-ink-soft hover:text-ink'
            )}
          >
            {t('tracksHeading')}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('events')}
            className={cn(
              'px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
              activeTab === 'events'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-ink-soft hover:text-ink'
            )}
          >
            {t('upcomingEventsHeading')} ({upcomingEvents.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('recruitment')}
            className={cn(
              'px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
              activeTab === 'recruitment'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-ink-soft hover:text-ink'
            )}
          >
            {t('openRolesHeading')} ({activity.openRoles.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('leadership')}
            className={cn(
              'px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 -mb-px transition-colors whitespace-nowrap cursor-pointer',
              activeTab === 'leadership'
                ? 'border-primary text-primary font-semibold'
                : 'border-transparent text-ink-soft hover:text-ink'
            )}
          >
            {t('leadershipHeading')}
          </button>
        </div>
      </div>

      {/* Tab 1: About & Initiatives Section */}
      {activeTab === 'about' && (
        <div className="space-y-6 text-start">
          <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-4">
            <h2 className="font-display text-lg font-semibold text-ink">
              {t('aboutHeading')}
            </h2>
            <p dir="auto" className="text-sm text-ink-soft leading-relaxed max-w-3xl">
              {activity.aboutLongAr || activity.descriptionAr}
            </p>
          </div>

          {/* Key Initiatives */}
          {activity.initiatives.length > 0 && (
            <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-4">
              <h2 className="font-display text-lg font-semibold text-ink">
                {t('initiativesHeading')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activity.initiatives.map((init, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-4 rounded-[12px] bg-ivory/60 border border-line space-y-1.5"
                  >
                    <h3 className="font-semibold text-sm text-ink">{init.titleAr}</h3>
                    <p className="text-xs text-ink-soft leading-relaxed">{init.descAr}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Tracks (Divisions) Grid */}
      {activeTab === 'tracks' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-start">
          {activity.tracks.map((tr) => (
            <div
              key={tr.id}
              className="flex flex-col justify-between rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Layers className="size-4" strokeWidth={1.5} />
                  <h3 className="font-display text-base font-semibold text-ink">
                    {tr.nameAr}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  {tr.descriptionAr}
                </p>
              </div>

              <div className="pt-3 border-t border-line/60 flex items-center justify-between text-xs text-ink-soft">
                <span>{t('tracksLead')}:</span>
                <span className="font-semibold text-ink">{tr.leadAr}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Upcoming Events */}
      {activeTab === 'events' && (
        <div className="text-start">
          {upcomingEvents.length === 0 ? (
            <EmptyState
              title={t('noUpcomingEvents')}
              description="لم يتم الإعلان عن فعاليات جديدة لهذا النشاط في الوقت الحالي"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex flex-col justify-between rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-ivory text-ink-soft border border-line">
                      {ev.categoryAr}
                    </span>
                    <h3 className="font-display text-lg font-semibold text-ink">
                      {ev.nameAr}
                    </h3>
                    <div className="text-xs text-ink-soft flex items-center gap-2">
                      <Calendar className="size-3.5 text-primary" strokeWidth={1.5} />
                      <span className="tabular-nums font-medium text-ink">{ev.date}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                    <span className="text-xs text-ink-soft tabular-nums">
                      {ev.remainingSeats} مقعد متاح
                    </span>
                    <Button asChild variant="default" size="sm" className="gap-1.5">
                      <Link href={`/e/${ev.slug}`}>
                        <span>حجز مقعد</span>
                        <ArrowRight className="size-3.5 rtl:rotate-180" strokeWidth={1.5} />
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Open Recruitment Roles */}
      {activeTab === 'recruitment' && (
        <div className="text-start">
          {activity.openRoles.length === 0 ? (
            <EmptyState
              title={t('noOpenRoles')}
              description="سيتم فتح باب الانضمام والتسجيل مع بداية الفصل الأكاديمي القادم"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activity.openRoles.map((role) => (
                <div
                  key={role.id}
                  className="flex flex-col justify-between rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-ivory text-ink border border-line">
                        {role.trackAr}
                      </span>
                      <span className="text-xs text-ink-soft flex items-center gap-1 tabular-nums">
                        <Clock className="size-3" strokeWidth={1.5} />
                        <span>{role.commitmentAr}</span>
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-ink">
                      {role.titleAr}
                    </h3>

                    {/* Requirements */}
                    <div className="space-y-1.5 pt-2 border-t border-line/60">
                      <span className="text-xs font-semibold text-ink-soft block">
                        {t('requirementsLabel')}:
                      </span>
                      {role.requirementsAr.map((req, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2 text-xs text-ink">
                          <CheckCircle2
                            className="size-3.5 text-primary shrink-0 mt-0.5"
                            strokeWidth={1.5}
                          />
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                    <span className="text-xs text-ink-soft tabular-nums">
                      آخر موعد: {role.deadline}
                    </span>
                    <Button
                      type="button"
                      variant="default"
                      size="sm"
                      onClick={() => handleOpenApply(role)}
                    >
                      {t('applyRole')}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 5: Leadership Board (Read.cv style) */}
      {activeTab === 'leadership' && (
        <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-6 text-start">
          <h2 className="font-display text-lg font-semibold text-ink">
            {t('leadershipHeading')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {activity.leadership.map((member, mIdx) => (
              <div
                key={mIdx}
                className="p-4 rounded-[12px] bg-ivory/60 border border-line flex items-center gap-3.5"
              >
                <div className="size-11 rounded-full bg-surface border border-line flex items-center justify-center font-bold text-sm text-ink shrink-0 shadow-token">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-ink">{member.nameAr}</h4>
                  <span className="text-xs text-ink-soft block">{member.roleAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Join / Apply Modal */}
      {selectedRole && (
        <Dialog open={Boolean(selectedRole)} onOpenChange={() => setSelectedRole(null)}>
          <DialogContent className="max-w-md p-6 border-line bg-surface shadow-token text-start">
            <DialogTitle className="font-display text-lg font-semibold text-ink">
              {t('applyModalTitle', { role: selectedRole.titleAr })}
            </DialogTitle>

            {applicationSubmitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="size-12 rounded-full bg-[var(--success)]/10 text-[var(--success)] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="size-6" strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-base text-ink">
                  {t('applySuccessTitle')}
                </h3>
                <p className="text-xs text-ink-soft max-w-xs mx-auto leading-relaxed">
                  {t('applySuccessDesc')}
                </p>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedRole(null)}
                  >
                    إغلاق النافذة
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-ink-soft block">
                    {t('applyFullName')}
                  </label>
                  <Input
                    required
                    value={applicantName}
                    onChange={(e) => setApplicantName(e.target.value)}
                    placeholder="مثال: يوسف إبراهيم النجار"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-ink-soft block">
                    {t('applyEmail')}
                  </label>
                  <Input
                    type="email"
                    required
                    value={applicantEmail}
                    onChange={(e) => setApplicantEmail(e.target.value)}
                    placeholder="student@eng.cu.edu.eg"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-ink-soft block">
                    {t('applyStudentId')}
                  </label>
                  <Input
                    value={applicantStudentId}
                    onChange={(e) => setApplicantStudentId(e.target.value)}
                    placeholder="202410882"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-ink-soft block">
                    {t('applyStatement')}
                  </label>
                  <textarea
                    rows={3}
                    value={applicantStatement}
                    onChange={(e) => setApplicantStatement(e.target.value)}
                    className="w-full rounded-[10px] border border-line bg-surface p-3 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-primary shadow-token"
                    placeholder="نبذة عن خبراتك ودوافعك للانضمام..."
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="default"
                    onClick={() => setSelectedRole(null)}
                  >
                    {tCommon('cancel')}
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    size="default"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('applySubmitting') : t('applySubmit')}
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
