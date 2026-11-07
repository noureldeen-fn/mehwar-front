import { setRequestLocale } from 'next-intl/server';
import { redirect } from '@/i18n/routing';

export default async function StudioRootPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  redirect({ href: '/studio/ieee-cairo', locale });
}
