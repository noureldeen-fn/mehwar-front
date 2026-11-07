import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
  getStudioSessions,
  getStudioMembers,
} from '@/lib/data';
import { StudioSessionsClient } from '@/components/studio/studio-sessions-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioSessionsPage({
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

  const sessions = getStudioSessions();
  const members = getStudioMembers();

  return (
    <StudioSessionsClient
      activity={activity}
      initialSessions={sessions}
      members={members}
    />
  );
}
