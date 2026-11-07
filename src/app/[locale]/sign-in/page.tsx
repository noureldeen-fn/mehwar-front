import * as React from 'react';
import { setRequestLocale } from 'next-intl/server';
import { SignInForm } from '@/components/auth/sign-in-form';

export default async function SignInPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-10 px-4">
      <SignInForm />
    </div>
  );
}
