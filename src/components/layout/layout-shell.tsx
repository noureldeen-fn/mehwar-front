'use client';

import * as React from 'react';
import { usePathname } from '@/i18n/routing';
import { Header } from './header';
import { Footer } from './footer';
import { MobileBottomTabs } from './mobile-bottom-tabs';
import { LazyCommandPalette } from './lazy-command-palette';

interface LayoutShellProps {
  children: React.ReactNode;
}

export function LayoutShell({ children }: LayoutShellProps) {
  const pathname = usePathname();
  const isDedicatedWorkspace =
    pathname.startsWith('/studio') || pathname.startsWith('/admin');

  if (isDedicatedWorkspace) {
    return (
      <div className="min-h-screen bg-ivory text-ink selection:bg-primary selection:text-primary-fg">
        {children}
        <LazyCommandPalette />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink selection:bg-primary selection:text-primary-fg">
      <Header />
      <main className="flex-1 w-full max-w-[1200px] mx-auto ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8 py-8 md:py-12">
        {children}
      </main>
      <Footer />
      <MobileBottomTabs />
      <LazyCommandPalette />
    </div>
  );
}
