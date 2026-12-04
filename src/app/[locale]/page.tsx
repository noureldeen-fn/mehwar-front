import * as React from 'react';
import dynamic from 'next/dynamic';
import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/home/hero-section';
import { ValueBlocksSection } from '@/components/home/value-blocks-section';

const OrgsSection = dynamic(() =>
  import('@/components/home/orgs-section').then((mod) => mod.OrgsSection)
);
const EventsSection = dynamic(() =>
  import('@/components/home/events-section').then((mod) => mod.EventsSection)
);
const RegistrationSection = dynamic(() =>
  import('@/components/home/registration-section').then((mod) => mod.RegistrationSection)
);

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="space-y-16">
      <HeroSection />
      <ValueBlocksSection />
      <OrgsSection />
      <EventsSection />
      <RegistrationSection />
    </div>
  );
}
