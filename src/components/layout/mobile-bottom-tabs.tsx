'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Home, Compass, Calendar, LayoutDashboard, User } from 'lucide-react';
import { cn } from '@/lib/utils';

export function MobileBottomTabs() {
  const tNav = useTranslations('nav');
  const pathname = usePathname();

  const tabs = [
    {
      href: '/',
      label: tNav('tabHome'),
      icon: Home,
      isActive: pathname === '/' || pathname === '',
    },
    {
      href: '/map',
      label: tNav('map'),
      icon: Compass,
      isActive: pathname.startsWith('/map'),
    },
    {
      href: '/explore',
      label: tNav('explore'),
      icon: Calendar,
      isActive: pathname.startsWith('/explore'),
    },
    {
      href: '/studio',
      label: tNav('tabStudio'),
      icon: LayoutDashboard,
      isActive: pathname.startsWith('/studio'),
    },
    {
      href: '/me',
      label: tNav('myWorkspace'),
      icon: User,
      isActive: pathname.startsWith('/me') || pathname.startsWith('/p/'),
    },
  ];

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-line bg-surface/95 transition-colors"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto items-center px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 h-full rounded-[8px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                tab.isActive
                  ? 'text-primary font-semibold'
                  : 'text-ink-soft hover:text-ink'
              )}
            >
              <Icon className="size-5 stroke-[1.5]" />
              <span className="text-[11px] leading-none tracking-tight">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
