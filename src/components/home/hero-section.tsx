'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ShieldCheck, Building2, Calendar, Users, GraduationCap } from 'lucide-react';

export function HeroSection() {
  const t = useTranslations('hero');

  const stats = [
    {
      label: t('statOrganizations'),
      value: t('statOrganizationsValue'),
      icon: Building2,
    },
    {
      label: t('statEvents'),
      value: t('statEventsValue'),
      icon: Calendar,
    },
    {
      label: t('statUniversities'),
      value: t('statUniversitiesValue'),
      icon: GraduationCap,
    },
    {
      label: t('statStudents'),
      value: t('statStudentsValue'),
      icon: Users,
    },
  ];

  return (
    <section className="relative space-y-12 pt-4 pb-8">
      {/* Hero Headline Box */}
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2">
          <Badge variant="verified" className="ps-3 pe-3 py-1 text-xs">
            <ShieldCheck className="size-3.5 stroke-[1.5]" />
            <span>{t('eyebrow')}</span>
          </Badge>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-ink leading-[1.15]">
          {t('title')}
        </h1>

        <p className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
          {t('subtitle')}
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button variant="default" size="lg" className="h-11 ps-6 pe-6">
            <span>{t('ctaExplore')}</span>
            <ArrowUpRight className="size-4 stroke-[1.5]" />
          </Button>
          <Button variant="outline" size="lg" className="h-11 ps-6 pe-6">
            <span>{t('ctaStudio')}</span>
          </Button>
        </div>
      </div>

      {/* KPI Stats Grid (Linear / Stripe style) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="rounded-[12px] border border-line bg-surface p-5 shadow-token text-start space-y-2 transition-colors hover:border-line"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-soft">
                  {stat.label}
                </span>
                <div className="size-7 rounded-[6px] border border-line bg-ivory flex items-center justify-center text-ink-soft">
                  <Icon className="size-3.5 stroke-[1.5]" />
                </div>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-semibold text-ink tabular-nums">
                {stat.value}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
