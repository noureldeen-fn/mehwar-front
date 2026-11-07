import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { ExploreClient } from '@/components/explore/explore-client';
import { EVENTS, UNIVERSITIES } from '@/lib/data';

export default async function ExplorePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="py-6">
      <ExploreClient initialEvents={EVENTS} universities={UNIVERSITIES} />
    </div>
  );
}
