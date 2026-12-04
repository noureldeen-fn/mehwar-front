import type { Metadata } from 'next';
import Script from 'next/script';
import { notFound } from 'next/navigation';
import { setRequestLocale, getMessages } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { fontVariables } from '@/lib/fonts';
import { AppProviders } from '@/providers/app-providers';
import { LayoutShell } from '@/components/layout/layout-shell';
import type { AbstractIntlMessages } from 'next-intl';
import '@/app/globals.css';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!routing.locales.includes(locale as Locale)) {
    return {};
  }
  const messages = (await import(`../../../messages/${locale}.json`)).default as Record<string, Record<string, string>>;
  return {
    title: messages.meta?.title ?? 'Masar',
    description: messages.meta?.description ?? '',
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = (await getMessages()) as AbstractIntlMessages;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      className={fontVariables}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-ivory text-ink antialiased">
        <Script id="masar-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem('masar-theme')||localStorage.getItem('mehwar-theme');var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark');}}catch(e){}})();`}
        </Script>
        <AppProviders locale={locale} messages={messages}>
          <LayoutShell>{children}</LayoutShell>
        </AppProviders>
      </body>
    </html>
  );
}
