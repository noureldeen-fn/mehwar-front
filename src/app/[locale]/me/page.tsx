import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import {
  DEFAULT_STUDENT_PROFILE,
  getStudentTickets,
  getStudentActivities,
  getStudentSavedOpportunities,
} from '@/lib/data';
import { StudentWorkspaceClient } from '@/components/workspace/student-workspace-client';

export default async function StudentWorkspacePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const profile = DEFAULT_STUDENT_PROFILE;
  const tickets = getStudentTickets();
  const activities = getStudentActivities();
  const opportunities = getStudentSavedOpportunities();

  return (
    <StudentWorkspaceClient
      profile={profile}
      tickets={tickets}
      activities={activities}
      opportunities={opportunities}
    />
  );
}
