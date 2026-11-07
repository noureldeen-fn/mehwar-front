import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
} from '@/lib/data';
import { StudioTracksClient } from '@/components/studio/studio-tracks-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioTracksPage({
  params,
}: {
  params: Promise<{ locale: string; activity: string }>;
}) {
  const { locale, activity: activitySlug } = await params;
  setRequestLocale(locale);

  const activity = getOrganizationBySlug(activitySlug);
  if (!activity) {
    notFound();
  }

  return <StudioTracksClient activity={activity} initialTracks={activity.tracks} />;
}
