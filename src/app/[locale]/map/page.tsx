import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { MapPageClient } from '@/components/map/map-page-client';

export default async function MapPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <MapPageClient />;
}
