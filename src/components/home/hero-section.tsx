'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapGlimpseCard } from './map-glimpse-card';
import {
  Compass,
  LayoutDashboard,
  ShieldCheck,
  Building2,
  Calendar,
  Users,
  GraduationCap,
} from 'lucide-react';

export function HeroSection() {
  const t = useTranslations('hero');
  const tLanding = useTranslations('landing');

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
    <section className="relative space-y-12 pt-6 pb-8">
      {/* Hero Headline Box with Bilingual Wordmark & Tagline */}
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center gap-2">
          <Badge variant="verified" className="ps-3 pe-3 py-1 text-xs">
            <ShieldCheck className="size-3.5 stroke-[1.5]" />
            <span>{t('eyebrow')}</span>
          </Badge>
        </div>

        {/* Typographic Hero Wordmark: mehwar (Fraunces 600) + محور (Reem Kufi 600) */}
        <div className="flex items-center justify-center gap-3 select-none">
          <span className="font-[family-name:var(--font-fraunces)] text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-ink">
            mehwar
          </span>
          <span className="text-line text-3xl font-light select-none">/</span>
          <span className="font-[family-name:var(--font-reem-kufi)] text-4xl sm:text-5xl md:text-6xl font-semibold text-ink">
            محور
          </span>
        </div>

        {/* Exact Tagline */}
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-ink leading-[1.2]">
          {tLanding('tagline')}
        </h1>

        <p className="text-base sm:text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
          {t('subtitle')}
        </p>

        {/* Primary Call to Actions: "Explore the city" (/map) & "Bring your activity" (/studio) */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild variant="default" size="lg" className="h-12 ps-6 pe-6 gap-2">
            <Link href="/map">
              <Compass className="size-4" strokeWidth={1.5} />
              <span>{tLanding('ctaMap')}</span>
            </Link>
          </Button>

          <Button asChild variant="outline" size="lg" className="h-12 ps-6 pe-6 gap-2">
            <Link href="/studio">
              <LayoutDashboard className="size-4" strokeWidth={1.5} />
              <span>{tLanding('ctaStudio')}</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Map Glimpse Preview Card */}
      <MapGlimpseCard />

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-4">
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
