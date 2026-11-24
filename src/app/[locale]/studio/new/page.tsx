import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { CreateActivityClient } from '@/components/studio/create-activity-client';

export default async function StudioCreateActivityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <CreateActivityClient />;
}
