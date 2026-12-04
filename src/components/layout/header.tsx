'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Search, Globe, Sun, Moon, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/providers/theme-provider';
import { BrandWordmark } from './brand-wordmark';

const MobileNav = dynamic(
  () => import('./mobile-nav').then((mod) => mod.MobileNav),
  { ssr: false }
);

export function Header() {
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  const navLinks = [
    { href: '/explore', label: tNav('explore') },
    { href: '/studio', label: tNav('studio') },
    { href: '/me', label: tNav('myWorkspace') },
  ];

  const handleOpenSearch = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true })
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full pt-3 pb-2 ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8">
      <div className="max-w-[1200px] mx-auto flex h-14 items-center justify-between gap-3 rounded-full border border-line bg-surface px-4 sm:px-5 shadow-token transition-colors duration-150">
        {/* Brand Wordmark (Text-Only, No Graphic Icon) */}
        <div className="flex items-center shrink-0">
          <BrandWordmark />
        </div>

        {/* Center Clean Navigation Links with Pill Hover & Active Highlight */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? 'ps-4 pe-4 py-1.5 text-xs font-semibold text-primary bg-primary/10 rounded-full transition-all duration-150'
                    : 'ps-4 pe-4 py-1.5 text-xs font-medium text-ink-soft rounded-full hover:text-primary hover:bg-primary/10 transition-all duration-150'
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls & Actions (All Pill / Rounded-Full) */}
        <div className="flex items-center gap-2">
          {/* Quick Search trigger */}
          <button
            type="button"
            onClick={handleOpenSearch}
            className="hidden md:flex items-center gap-2 h-9 ps-3 pe-2.5 rounded-full border border-line bg-ivory/60 text-xs text-ink-soft hover:bg-ivory hover:text-ink transition-all duration-150 cursor-pointer"
            aria-label={tNav('commandSearchPlaceholder')}
          >
            <Search className="size-3.5 stroke-[1.5]" />
            <span className="hidden xl:inline-block max-w-[100px] truncate">
              {tNav('commandSearchPlaceholder')}
            </span>
            <kbd className="ms-0.5 hidden lg:inline-flex items-center gap-0.5 rounded-full border border-line bg-surface ps-2 pe-2 py-0.5 text-[10px] font-mono text-ink-soft tabular-nums">
              {tNav('commandKbd')}
            </kbd>
          </button>

          {/* Language Switcher */}
          <Link
            href={pathname}
            locale={nextLocale}
            className="inline-flex items-center gap-1.5 h-9 ps-3 pe-3 rounded-full border border-line bg-surface text-xs font-medium text-ink hover:bg-ivory transition-all duration-150"
            aria-label={tNav('toggleLanguage')}
          >
            <Globe className="size-3.5 stroke-[1.5] text-ink-soft" />
            <span className="font-medium">
              {nextLocale === 'AR' ? 'AR' : 'EN'}
            </span>
          </Link>

          {/* Theme Switcher */}
          <Button
            variant="outline"
            size="iconSm"
            onClick={toggleTheme}
            aria-label={tNav('themeToggle')}
            className="size-9 rounded-full transition-all duration-150"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="size-3.5 stroke-[1.5] text-ink" />
            ) : (
              <Moon className="size-3.5 stroke-[1.5] text-ink" />
            )}
          </Button>

          {/* Auth Action */}
          <div className="hidden sm:flex items-center gap-1.5">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden xl:inline-flex h-9 text-xs rounded-full ps-3.5 pe-3.5 hover:bg-ivory"
            >
              <Link href="/sign-in">{tNav('signIn')}</Link>
            </Button>
            <Button
              asChild
              variant="default"
              size="sm"
              className="h-9 text-xs rounded-full ps-4 pe-4"
            >
              <Link href="/onboarding">{tNav('getStarted')}</Link>
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <Button
            variant="outline"
            size="iconSm"
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden size-9 rounded-full"
            aria-label={tNav('openMenu')}
          >
            <Menu className="size-4 stroke-[1.5]" />
          </Button>
        </div>
      </div>

      {/* Mobile Drawer (loaded only when opened) */}
      {mobileNavOpen && (
        <MobileNav
          isOpen={mobileNavOpen}
          onClose={() => setMobileNavOpen(false)}
        />
      )}
    </header>
  );
}
