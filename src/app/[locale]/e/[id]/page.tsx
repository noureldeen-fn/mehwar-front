import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { EventPageClient } from '@/components/event/event-page-client';
import { EVENTS, getEventBySlug } from '@/lib/data';

export function generateStaticParams() {
  return EVENTS.map((e) => ({
    id: e.slug,
  }));
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const event = getEventBySlug(id);
  if (!event) {
    notFound();
  }

  return <EventPageClient event={event} />;
}
