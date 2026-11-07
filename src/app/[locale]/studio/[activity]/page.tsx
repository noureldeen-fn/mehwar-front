import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
  getStudioSessions,
  getStudioTasks,
  getStudioExpenses,
} from '@/lib/data';
import { StudioOverviewClient } from '@/components/studio/studio-overview-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioActivityOverviewPage({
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
  const tasks = getStudioTasks();
  const expenses = getStudioExpenses();

  return (
    <StudioOverviewClient
      activity={activity}
      sessions={sessions}
      tasks={tasks}
      expenses={expenses}
    />
  );
}
