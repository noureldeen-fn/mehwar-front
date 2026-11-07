import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { getAdminVerificationQueue } from '@/lib/data';
import { AdminPortalClient } from '@/components/admin/admin-portal-client';

export default async function AdminPortalPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const queue = getAdminVerificationQueue();

  return <AdminPortalClient initialVerificationQueue={queue} />;
}
