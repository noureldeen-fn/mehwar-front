'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization, StudioApplicant } from '@/lib/data';
import {
  useStudioApplicantsQuery,
  useUpdateApplicantStageMutation,
} from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import {
  Star,
  Check,
  Filter,
} from 'lucide-react';

interface StudioRecruitmentClientProps {
  activity: Organization;
  initialApplicants: StudioApplicant[];
}

export function StudioRecruitmentClient({
  activity,
  initialApplicants,
}: StudioRecruitmentClientProps) {
  const t = useTranslations('studioRecruitment');
  const locale = useLocale();

  const { data: applicants = initialApplicants } = useStudioApplicantsQuery(
    activity.slug,
    initialApplicants
  );
  const updateStageMutation = useUpdateApplicantStageMutation(activity.slug);
  const [selectedTrack, setSelectedTrack] = React.useState('all');

  const stages: Array<{ id: StudioApplicant['stage']; label: string }> = [
    { id: 'applied', label: t('stageApplied') },
    { id: 'interview', label: t('stageInterview') },
    { id: 'accepted', label: t('stageAccepted') },
    { id: 'rejected', label: t('stageRejected') },
  ];

  const handleMoveStage = (applicantId: string, newStage: StudioApplicant['stage']) => {
    updateStageMutation.mutate({ applicantId, stage: newStage });
  };

  const filteredApplicants = React.useMemo(() => {
    if (selectedTrack === 'all') return applicants;
    return applicants.filter((a) => a.trackApplied === selectedTrack);
  }, [applicants, selectedTrack]);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="size-3.5 stroke-[1.5] text-ink-soft" />
          <select
            value={selectedTrack}
            onChange={(e) => setSelectedTrack(e.target.value)}
            className="h-9 px-2.5 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="all">All Tracks</option>
            {activity.tracks.map((tr) => (
              <option key={tr.id} value={tr.name}>
                {tr.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4-Stage Recruitment Pipeline Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
        {stages.map((stage) => {
          const stageApps = filteredApplicants.filter((a) => a.stage === stage.id);
          return (
            <div
              key={stage.id}
              className="rounded-[12px] border border-line bg-surface p-3.5 shadow-token space-y-3 min-h-[420px] flex flex-col"
            >
              <div className="flex items-center justify-between pb-2 border-b border-line">
                <span className="font-semibold text-ink text-xs uppercase tracking-wider">
                  {stage.label}
                </span>
                <span className="size-5 rounded-full bg-ivory border border-line text-[11px] font-mono tabular-nums text-ink flex items-center justify-center font-bold">
                  {stageApps.length}
                </span>
              </div>

              <div className="space-y-2.5 flex-1">
                {stageApps.length === 0 ? (
                  <div className="text-xs text-ink-soft py-8 text-center">
                    {t('emptyStage')}
                  </div>
                ) : (
                  stageApps.map((candidate) => (
                    <div
                      key={candidate.id}
                      className="p-3.5 rounded-[10px] border border-line bg-surface shadow-sm space-y-2.5 hover:border-ink-soft/40 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-ink text-sm">
                            {candidate.name}
                          </div>
                          <div className="text-[11px] text-ink-soft mt-0.5">
                            {candidate.faculty} &bull; {candidate.university}
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 text-xs font-mono font-bold text-brass bg-brass/10 px-1.5 py-0.5 rounded border border-brass/20">
                          <Star className="size-3 fill-brass stroke-none" />
                          <span>{candidate.score.toFixed(1)}</span>
                        </div>
                      </div>

                      <div className="text-[11px] font-medium text-primary">
                        {candidate.trackApplied}
                      </div>

                      <p className="text-[11px] text-ink-soft leading-relaxed bg-ivory/60 p-2 rounded-[6px] border border-line/50">
                        {candidate.evaluationNotes}
                      </p>

                      {/* Stage Movement Controls */}
                      <div className="pt-2 border-t border-line flex items-center justify-between gap-1 text-[11px]">
                        {stage.id === 'applied' && (
                          <Button
                            type="button"
                            variant="default"
                            size="sm"
                            onClick={() => handleMoveStage(candidate.id, 'interview')}
                            className="w-full h-8 text-xs min-h-[32px]"
                          >
                            {t('moveToInterview')}
                          </Button>
                        )}
                        {stage.id === 'interview' && (
                          <div className="flex items-center gap-1.5 w-full">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleMoveStage(candidate.id, 'rejected')}
                              className="flex-1 h-8 text-xs min-h-[32px] text-danger"
                            >
                              Decline
                            </Button>
                            <Button
                              type="button"
                              variant="default"
                              size="sm"
                              onClick={() => handleMoveStage(candidate.id, 'accepted')}
                              className="flex-1 h-8 text-xs min-h-[32px]"
                            >
                              Accept
                            </Button>
                          </div>
                        )}
                        {stage.id === 'accepted' && (
                          <span className="text-[11px] font-semibold text-[var(--success)] flex items-center gap-1">
                            <Check className="size-3.5 stroke-[1.5]" />
                            Accepted to Cohort
                          </span>
                        )}
                        {stage.id === 'rejected' && (
                          <span className="text-[11px] text-ink-soft">
                            Declined
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
