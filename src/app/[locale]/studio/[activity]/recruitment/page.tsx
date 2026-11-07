import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
  getStudioApplicants,
} from '@/lib/data';
import { StudioRecruitmentClient } from '@/components/studio/studio-recruitment-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioRecruitmentPage({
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

  const applicants = getStudioApplicants();

  return (
    <StudioRecruitmentClient
      activity={activity}
      initialApplicants={applicants}
    />
  );
}
