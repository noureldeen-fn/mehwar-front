'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { Search, Globe, Sun, Moon, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/providers/theme-provider';
import { BrandWordmark } from './brand-wordmark';
import { MobileNav } from './mobile-nav';

export function Header() {
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  const navLinks = [
    { href: '/#explore', label: tNav('explore') },
    { href: '/#organizations', label: tNav('organizations') },
    { href: '/#events', label: tNav('events') },
    { href: '/#opportunities', label: tNav('opportunities') },
    { href: '/#universities', label: tNav('universities') },
    { href: '/studio', label: tNav('studio') },
  ];

  const handleOpenSearch = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true })
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-surface/95 transition-colors duration-150">
      <div className="max-w-[1200px] mx-auto flex h-16 items-center justify-between ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8">
        {/* Brand Wordmark (Text-Only, No Graphic Icon) & Primary Nav */}
        <div className="flex items-center gap-6 lg:gap-8">
          <BrandWordmark />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="ps-3 pe-3 py-1.5 text-sm font-medium text-ink-soft hover:text-ink hover:bg-ivory rounded-[8px] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Search, Controls & Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Search trigger (Linear style) */}
          <button
            type="button"
            onClick={handleOpenSearch}
            className="hidden md:flex items-center gap-2 h-9 ps-3 pe-2.5 rounded-[8px] border border-line bg-ivory/80 text-xs text-ink-soft hover:border-ink-soft/40 hover:text-ink transition-colors duration-150 cursor-pointer"
            aria-label={tNav('commandSearchPlaceholder')}
          >
            <Search className="size-4 stroke-[1.5]" />
            <span className="hidden xl:inline-block max-w-[140px] truncate">
              {tNav('commandSearchPlaceholder')}
            </span>
            <kbd className="ms-1.5 hidden lg:inline-flex items-center gap-0.5 rounded-[4px] border border-line bg-surface ps-1.5 pe-1.5 py-0.5 text-[10px] font-mono text-ink-soft tabular-nums">
              {tNav('commandKbd')}
            </kbd>
          </button>

          {/* Language Switcher */}
          <Link
            href={pathname}
            locale={nextLocale}
            className="inline-flex items-center gap-1.5 h-9 ps-2.5 pe-2.5 rounded-[8px] border border-line bg-surface text-xs font-medium text-ink hover:bg-ivory transition-colors duration-150"
            aria-label={tNav('toggleLanguage')}
          >
            <Globe className="size-4 stroke-[1.5] text-ink-soft" />
            <span className="font-medium">
              {nextLocale === 'ar' ? 'العربية' : 'EN'}
            </span>
          </Link>

          {/* Theme Switcher */}
          <Button
            variant="outline"
            size="iconSm"
            onClick={toggleTheme}
            aria-label={tNav('themeToggle')}
            className="size-9"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="size-4 stroke-[1.5] text-ink" />
            ) : (
              <Moon className="size-4 stroke-[1.5] text-ink" />
            )}
          </Button>

          {/* Auth Action */}
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="ghost" size="sm" className="hidden xl:inline-flex">
              {tNav('signIn')}
            </Button>
            <Button variant="default" size="sm">
              {tNav('getStarted')}
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <Button
            variant="outline"
            size="iconSm"
            onClick={() => setMobileNavOpen(true)}
            className="lg:hidden size-9"
            aria-label={tNav('openMenu')}
          >
            <Menu className="size-4 stroke-[1.5]" />
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
    </header>
  );
}
