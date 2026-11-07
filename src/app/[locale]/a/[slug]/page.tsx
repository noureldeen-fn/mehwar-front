import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { ActivityProfileClient } from '@/components/activity/activity-profile-client';
import { ORGANIZATIONS, EVENTS, getOrganizationBySlug } from '@/lib/data';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    slug: org.slug,
  }));
}

export default async function ActivityPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const activity = getOrganizationBySlug(slug);
  if (!activity) {
    notFound();
  }

  const upcomingEvents = EVENTS.filter((e) => e.hostSlug === activity.slug);

  return (
    <div className="py-6">
      <ActivityProfileClient
        activity={activity}
        upcomingEvents={upcomingEvents}
      />
    </div>
  );
}
