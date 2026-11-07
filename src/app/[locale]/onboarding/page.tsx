import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { OnboardingFlow } from '@/components/auth/onboarding-flow';

export default async function OnboardingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-10 px-4">
      <OnboardingFlow />
    </div>
  );
}
