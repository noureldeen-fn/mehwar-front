'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { X, Search, Globe, Sun, Moon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/providers/theme-provider';
import { BrandWordmark } from './brand-wordmark';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  const navItems = [
    { href: '/#explore', label: tNav('explore') },
    { href: '/#organizations', label: tNav('organizations') },
    { href: '/#events', label: tNav('events') },
    { href: '/#opportunities', label: tNav('opportunities') },
    { href: '/#universities', label: tNav('universities') },
    { href: '/studio', label: tNav('studio') },
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Subtle backdrop */}
      <div
        className="fixed inset-0 bg-ink/30 transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel with logical start positioning */}
      <aside className="fixed inset-y-0 start-0 z-50 w-full max-w-xs border-e border-line bg-surface p-6 shadow-token flex flex-col justify-between transition-transform duration-250 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
        <div className="space-y-6">
          {/* Header with Text-Only Brand Wordmark */}
          <div className="flex items-center justify-between border-b border-line pb-4">
            <BrandWordmark />
            <Button
              variant="ghost"
              size="iconSm"
              onClick={onClose}
              aria-label={tNav('closeMenu')}
            >
              <X className="size-4 stroke-[1.5]" />
            </Button>
          </div>

          {/* Search Trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                onClose();
                window.dispatchEvent(
                  new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true })
                );
              }}
              className="flex items-center w-full rounded-[10px] border border-line bg-ivory ps-3 pe-3 py-2 text-xs text-ink-soft cursor-pointer text-start"
            >
              <Search className="size-4 stroke-[1.5] me-2 text-ink-soft" />
              <span>{tNav('commandSearchPlaceholder')}</span>
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between rounded-[8px] ps-3 pe-3 py-2.5 text-sm font-medium text-ink hover:bg-ivory transition-colors duration-150"
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>

        {/* Footer actions */}
        <div className="space-y-4 pt-4 border-t border-line">
          {/* Controls */}
          <div className="flex items-center justify-between gap-2">
            <Link
              href={pathname}
              locale={nextLocale}
              onClick={onClose}
              className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 rounded-[8px] border border-line bg-ivory text-xs font-medium text-ink hover:bg-surface transition-colors duration-150"
            >
              <Globe className="size-4 stroke-[1.5]" />
              <span>{nextLocale === 'ar' ? 'العربية' : 'English'}</span>
            </Link>

            <Button
              variant="outline"
              size="iconSm"
              onClick={toggleTheme}
              aria-label={tNav('themeToggle')}
              className="size-9"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="size-4 stroke-[1.5]" />
              ) : (
                <Moon className="size-4 stroke-[1.5]" />
              )}
            </Button>
          </div>

          {/* Auth Actions */}
          <div className="flex flex-col gap-2">
            <Button variant="outline" className="w-full text-xs h-9">
              {tNav('signIn')}
            </Button>
            <Button variant="default" className="w-full text-xs h-9">
              {tNav('getStarted')}
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
