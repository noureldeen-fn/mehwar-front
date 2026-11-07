import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  STUDENT_PROFILES,
  getStudentProfileByHandle,
  getStudentTimeline,
  getStudentSkills,
  getStudentCertificates,
} from '@/lib/data';
import { VerifiedProfileClient } from '@/components/profile/verified-profile-client';

export function generateStaticParams() {
  return STUDENT_PROFILES.map((p) => ({
    handle: p.handle,
  }));
}

export default async function VerifiedProfilePage({
  params,
}: {
  params: Promise<{ locale: string; handle: string }>;
}) {
  const { locale, handle } = await params;
  setRequestLocale(locale);

  const profile = getStudentProfileByHandle(handle);
  if (!profile) {
    notFound();
  }

  const timeline = getStudentTimeline();
  const skills = getStudentSkills();
  const certificates = getStudentCertificates();

  return (
    <VerifiedProfileClient
      profile={profile}
      timeline={timeline}
      skills={skills}
      certificates={certificates}
    />
  );
}
