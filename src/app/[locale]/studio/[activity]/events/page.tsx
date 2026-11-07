import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
  EVENTS,
} from '@/lib/data';
import { StudioEventsClient } from '@/components/studio/studio-events-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioEventsPage({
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

  const activityEvents = EVENTS.filter((e) => e.hostSlug === activity.slug);
  const eventsToDisplay = activityEvents.length > 0 ? activityEvents : EVENTS.slice(0, 2);

  return (
    <StudioEventsClient activity={activity} events={eventsToDisplay} />
  );
}
