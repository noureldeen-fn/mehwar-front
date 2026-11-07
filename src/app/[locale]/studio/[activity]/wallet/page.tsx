import * as React from 'react';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import {
  ORGANIZATIONS,
  getOrganizationBySlug,
  getStudioPockets,
  getStudioLedger,
  getStudioExpenses,
} from '@/lib/data';
import { StudioWalletClient } from '@/components/studio/studio-wallet-client';

export function generateStaticParams() {
  return ORGANIZATIONS.map((org) => ({
    activity: org.slug,
  }));
}

export default async function StudioWalletPage({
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

  const pockets = getStudioPockets();
  const ledger = getStudioLedger();
  const expenses = getStudioExpenses();

  return (
    <StudioWalletClient
      activity={activity}
      initialPockets={pockets}
      initialLedger={ledger}
      initialExpenses={expenses}
    />
  );
}
