'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import {
  GraduationCap,
  Users2,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export function ValueBlocksSection() {
  const t = useTranslations('landing');

  const blocks = [
    {
      id: 'students',
      icon: GraduationCap,
      badgeColor: 'text-primary bg-primary/10 border-primary/20',
      title: t('valueBlockStudentsTitle'),
      description: t('valueBlockStudentsDesc'),
      features: [
        t('valueBlockStudentsFeature1'),
        t('valueBlockStudentsFeature2'),
        t('valueBlockStudentsFeature3'),
      ],
    },
    {
      id: 'activities',
      icon: Users2,
      badgeColor: 'text-[var(--nile)] bg-[var(--nile)]/10 border-[var(--nile)]/20',
      title: t('valueBlockActivitiesTitle'),
      description: t('valueBlockActivitiesDesc'),
      features: [
        t('valueBlockActivitiesFeature1'),
        t('valueBlockActivitiesFeature2'),
        t('valueBlockActivitiesFeature3'),
      ],
    },
    {
      id: 'universities',
      icon: Building,
      badgeColor: 'text-[var(--brass-text)] bg-[var(--brass)]/10 border-[var(--brass)]/20',
      title: t('valueBlockUniversitiesTitle'),
      description: t('valueBlockUniversitiesDesc'),
      features: [
        t('valueBlockUniversitiesFeature1'),
        t('valueBlockUniversitiesFeature2'),
        t('valueBlockUniversitiesFeature3'),
      ],
    },
  ];

  return (
    <section className="space-y-8 pt-6 pb-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink tracking-tight">
          {t('valueBlocksTitle')}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blocks.map((block) => {
          const Icon = block.icon;
          return (
            <div
              key={block.id}
              className="flex flex-col justify-between rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-6 hover:border-ink-soft/30 transition-colors duration-150"
            >
              <div className="space-y-4 text-start">
                <div
                  className={cn(
                    'size-11 rounded-[10px] border flex items-center justify-center',
                    block.badgeColor
                  )}
                >
                  <Icon className="size-5 stroke-[1.5]" />
                </div>

                <h3 className="font-display text-xl font-semibold text-ink">
                  {block.title}
                </h3>

                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                  {block.description}
                </p>
              </div>

              <div className="pt-4 border-t border-line/60 space-y-2.5 text-start">
                {block.features.map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2.5 text-xs text-ink">
                    <CheckCircle2
                      className="size-4 shrink-0 text-[var(--success)] mt-0.5"
                      strokeWidth={1.5}
                    />
                    <span className="font-medium leading-relaxed">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
