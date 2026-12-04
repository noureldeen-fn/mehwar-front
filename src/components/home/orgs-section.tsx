'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Users, Building, ArrowUpRight } from 'lucide-react';

export function OrgsSection() {
  const t = useTranslations('featuredOrgs');
  const tCommon = useTranslations('common');

  const organizations: Array<{
    slug: string;
    name: string;
    university: string;
    category: string;
    description: string;
    members: string;
  }> = [];

  return (
    <section id="organizations" className="space-y-6 pt-10">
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
        <Button asChild variant="outline" size="sm" className="self-start sm:self-end">
          <Link href="/explore">
            <span>{t('viewDirectory')}</span>
            <ArrowUpRight className="size-3.5 stroke-[1.5]" />
          </Link>
        </Button>
      </div>

      {/* Grid of Verified Clubs (Read.cv / Luma style) */}
      {organizations.length === 0 ? (
        <div className="rounded-[12px] border border-line bg-surface p-8 text-center text-xs text-ink-soft">
          {tCommon('emptyDescription')}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {organizations.map((org, idx) => (
          <Card key={idx} className="flex flex-col justify-between hover:border-ink-soft/40 transition-colors">
            <CardHeader className="space-y-3 pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 text-start">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base sm:text-lg">
                      {org.name}
                    </CardTitle>
                    <Badge variant="verified" className="ps-2 pe-2 py-0 text-[11px]">
                      <CheckCircle2 className="size-3 stroke-[1.5]" />
                      <span>{tCommon('verified')}</span>
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-ink-soft">
                    <Building className="size-3.5 stroke-[1.5]" />
                    <span>{org.university}</span>
                  </div>
                </div>
              </div>
              <CardDescription className="text-xs sm:text-sm text-ink-soft line-clamp-2">
                {org.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="pt-0 pb-3">
              <Badge variant="default" className="text-xs font-normal">
                {org.category}
              </Badge>
            </CardContent>

            <CardFooter className="justify-between pt-3 pb-3 text-xs text-ink-soft">
              <div className="flex items-center gap-1.5 tabular-nums">
                <Users className="size-3.5 stroke-[1.5]" />
                <span className="font-medium text-ink">{org.members}</span>
                <span>{t('members')}</span>
              </div>
              <Button asChild variant="ghost" size="sm" className="h-7 text-xs ps-2 pe-2">
                <Link href={`/a/${org.slug}`}>
                  {tCommon('viewProfile')}
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      )}
    </section>
  );
}
