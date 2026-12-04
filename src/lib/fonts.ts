import { Fraunces, Reem_Kufi, Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';

export const fraunces = Fraunces({
  weight: '600',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
});

export const reemKufi = Reem_Kufi({
  weight: '600',
  subsets: ['arabic'],
  display: 'swap',
  preload: false,
  variable: '--font-reem-kufi',
});

export const inter = Inter({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  weight: ['400', '500', '600'],
  subsets: ['arabic'],
  display: 'swap',
  preload: false,
  variable: '--font-ibm-plex-arabic',
});

export const fontVariables = `${fraunces.variable} ${reemKufi.variable} ${inter.variable} ${ibmPlexSansArabic.variable}`;
