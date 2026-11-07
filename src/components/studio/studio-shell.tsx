'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/i18n/routing';
import { useTheme } from '@/providers/theme-provider';
import { BrandWordmark } from '@/components/layout/brand-wordmark';
import { CommandPalette } from '@/components/layout/command-palette';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  LayoutDashboard,
  Calendar,
  ClipboardCheck,
  Users,
  Wallet,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Globe,
  Sun,
  Moon,
  ChevronRight,
  ShieldCheck,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioShellProps {
  children: React.ReactNode;
}

export function StudioShell({ children }: StudioShellProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);

  const t = useTranslations('studioPage');
  const tNav = useTranslations('nav');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  const navItems = [
    { href: '/studio', label: t('navOverview'), icon: LayoutDashboard },
    { href: '/studio#events', label: t('navEvents'), icon: Calendar },
    { href: '/studio#approvals', label: t('navApprovals'), icon: ClipboardCheck },
    { href: '/studio#members', label: t('navMembers'), icon: Users },
    { href: '/studio#finances', label: t('navFinances'), icon: Wallet },
    { href: '/studio#settings', label: t('navSettings'), icon: Settings },
  ];

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true })
    );
  };

  return (
    <div className="min-h-screen flex bg-ivory text-ink selection:bg-primary selection:text-primary-fg">
      {/* Desktop Sidebar (lg: 1024px breakpoint) */}
      <aside
        className={cn(
          'hidden lg:flex flex-col justify-between border-e border-line bg-surface transition-[width] duration-220 ease-[cubic-bezier(0.2,0.8,0.2,1)] sticky top-0 h-screen z-30 select-none shrink-0',
          isCollapsed ? 'w-16' : 'w-64'
        )}
      >
        <div className="flex flex-col">
          {/* Sidebar Header with Brand Wordmark */}
          <div className="h-16 flex items-center justify-between border-b border-line px-4">
            {!isCollapsed ? (
              <BrandWordmark />
            ) : (
              <span className="font-[family-name:var(--font-fraunces)] font-semibold text-lg text-ink">
                m
              </span>
            )}
            <Button
              variant="ghost"
              size="iconSm"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? t('expandSidebar') : t('collapseSidebar')}
              className="text-ink-soft hover:text-ink"
            >
              {isCollapsed ? (
                <PanelLeftOpen className="size-4 stroke-[1.5]" />
              ) : (
                <PanelLeftClose className="size-4 stroke-[1.5]" />
              )}
            </Button>
          </div>

          {/* Organization & Campus Switcher */}
          {!isCollapsed && (
            <div className="p-3 border-b border-line bg-ivory/40">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-ink truncate">
                  فرع جامعة القاهرة
                </span>
                <Badge variant="verified" className="text-[10px] py-0 px-1.5">
                  <ShieldCheck className="size-3 stroke-[1.5]" />
                  <span>{tCommon('verified')}</span>
                </Badge>
              </div>
              <p className="text-[11px] text-ink-soft truncate mt-0.5">
                اتحاد مهندسي الكهرباء
              </p>
            </div>
          )}

          {/* Navigation Links */}
          <nav className="p-2 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-[8px] text-xs font-medium transition-colors duration-150',
                    isActive
                      ? 'bg-ivory text-ink border border-line shadow-token'
                      : 'text-ink-soft hover:text-ink hover:bg-ivory/60'
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  <Icon className="size-4 stroke-[1.5] shrink-0" />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer with Collapse Hint & Home Link */}
        <div className="p-3 border-t border-line space-y-2">
          {!isCollapsed && (
            <Link
              href="/"
              className="flex items-center justify-between px-2 py-1.5 rounded-[6px] text-xs text-ink-soft hover:text-ink hover:bg-ivory transition-colors duration-150"
            >
              <span>{tNav('explore')}</span>
              <ChevronRight className={cn('size-3.5 stroke-[1.5]', locale === 'ar' && 'rotate-180')} />
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar Sheet (< 1024px) */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-ink/30 transition-opacity duration-200"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 start-0 z-50 w-64 border-e border-line bg-surface p-4 shadow-token flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <BrandWordmark />
                <Button
                  variant="ghost"
                  size="iconSm"
                  onClick={() => setMobileDrawerOpen(false)}
                >
                  <X className="size-4 stroke-[1.5]" />
                </Button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileDrawerOpen(false)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-[8px] text-xs font-medium text-ink hover:bg-ivory transition-colors duration-150"
                    >
                      <Icon className="size-4 stroke-[1.5]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Studio Top Header */}
        <header className="sticky top-0 z-20 h-16 border-b border-line bg-surface/95 flex items-center justify-between ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8 transition-colors duration-150">
          {/* Breadcrumb & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="iconSm"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden size-9"
              aria-label={tNav('openMenu')}
            >
              <Menu className="size-4 stroke-[1.5]" />
            </Button>

            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-1.5 text-xs text-ink-soft" aria-label="Breadcrumb">
              <Link href="/studio" className="hover:text-ink transition-colors duration-150 font-medium">
                {t('breadcrumbStudio')}
              </Link>
              <span className="text-ink-soft/40">/</span>
              <span className="text-ink font-semibold">{t('breadcrumbOverview')}</span>
            </nav>
          </div>

          {/* Quick Actions & Header Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={handleOpenCommandPalette}
              className="flex items-center gap-2 h-9 ps-3 pe-2.5 rounded-[8px] border border-line bg-ivory/80 text-xs text-ink-soft hover:border-ink-soft/40 hover:text-ink transition-colors duration-150 cursor-pointer"
              aria-label={tNav('commandSearchPlaceholder')}
            >
              <Search className="size-4 stroke-[1.5]" />
              <span className="hidden md:inline-block">
                {tNav('commandSearchPlaceholder')}
              </span>
              <kbd className="ms-1.5 hidden sm:inline-flex items-center gap-0.5 rounded-[4px] border border-line bg-surface ps-1.5 pe-1.5 py-0.5 text-[10px] font-mono text-ink-soft tabular-nums">
                {tNav('commandKbd')}
              </kbd>
            </button>

            {/* Locale Switcher */}
            <Link
              href={pathname}
              locale={nextLocale}
              className="inline-flex items-center gap-1.5 h-9 ps-2.5 pe-2.5 rounded-[8px] border border-line bg-surface text-xs font-medium text-ink hover:bg-ivory transition-colors duration-150"
              aria-label={tNav('toggleLanguage')}
            >
              <Globe className="size-4 stroke-[1.5] text-ink-soft" />
              <span>{nextLocale === 'ar' ? 'العربية' : 'EN'}</span>
            </Link>

            {/* Theme Toggle */}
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
          </div>
        </header>

        {/* Content Area - Full width support for tables & dense dashboards */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 w-full">
          {children}
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
