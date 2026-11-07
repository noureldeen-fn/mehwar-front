import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { HeroSection } from '@/components/home/hero-section';
import { ValueBlocksSection } from '@/components/home/value-blocks-section';
import { OrgsSection } from '@/components/home/orgs-section';
import { EventsSection } from '@/components/home/events-section';
import { RegistrationSection } from '@/components/home/registration-section';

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
