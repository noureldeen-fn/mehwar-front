'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/routing';
import { useTheme } from '@/providers/theme-provider';
import { BrandWordmark } from '@/components/layout/brand-wordmark';
import { CommandPalette } from '@/components/layout/command-palette';
import { Button } from '@/components/ui/button';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { ORGANIZATIONS } from '@/lib/data';
import {
  LayoutDashboard,
  Calendar,
  Users,
  Layers,
  QrCode,
  CheckSquare,
  UserPlus,
  Wallet,
  BarChart3,
  Megaphone,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Globe,
  Sun,
  Moon,
  ChevronRight,
  Menu,
  X,
  ChevronsUpDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudioShellProps {
  children: React.ReactNode;
  activitySlug?: string;
}

export function StudioShell({ children, activitySlug: explicitActivity }: StudioShellProps) {
  const [isCollapsed, setIsCollapsed] = React.useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [orgMenuOpen, setOrgMenuOpen] = React.useState(false);

  const t = useTranslations('studioNav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, toggleTheme } = useTheme();

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  // Determine active organization slug
  const routeParts = pathname.split('/').filter(Boolean);
  const detectedActivity =
    explicitActivity ||
    (routeParts[0] === 'studio' && routeParts[1] ? routeParts[1] : 'ieee-cairo');
  const currentActivitySlug = detectedActivity;

  const currentOrg =
    ORGANIZATIONS.find((o) => o.slug === currentActivitySlug) || ORGANIZATIONS[0];

  const navItems = [
    {
      href: `/studio/${currentActivitySlug}`,
      label: t('overview'),
      icon: LayoutDashboard,
      exact: true,
    },
    {
      href: `/studio/${currentActivitySlug}/members`,
      label: t('members'),
      icon: Users,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/tracks`,
      label: t('tracks'),
      icon: Layers,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/sessions`,
      label: t('sessions'),
      icon: QrCode,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/tasks`,
      label: t('tasks'),
      icon: CheckSquare,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/events`,
      label: t('events'),
      icon: Calendar,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/recruitment`,
      label: t('recruitment'),
      icon: UserPlus,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/wallet`,
      label: t('wallet'),
      icon: Wallet,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/insights`,
      label: t('insights'),
      icon: BarChart3,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/announcements`,
      label: t('announcements'),
      icon: Megaphone,
      exact: false,
    },
    {
      href: `/studio/${currentActivitySlug}/settings`,
      label: t('settings'),
      icon: Settings,
      exact: false,
    },
  ];

  const handleOpenCommandPalette = () => {
    window.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'k', metaKey: true, ctrlKey: true })
    );
  };

  const handleSwitchOrg = (slug: string) => {
    setOrgMenuOpen(false);
    router.push(`/studio/${slug}`);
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
        <div className="flex flex-col flex-1 overflow-y-auto">
          {/* Sidebar Header with Brand Wordmark */}
          <div className="h-14 flex items-center justify-between border-b border-line px-4 shrink-0">
            {!isCollapsed ? (
              <BrandWordmark />
            ) : (
              <span className="font-display font-semibold text-lg text-ink">
                m
              </span>
            )}
            <Button
              variant="ghost"
              size="iconSm"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="text-ink-soft hover:text-ink min-h-[36px]"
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
            <div className="p-3 border-b border-line bg-ivory/40 relative">
              <button
                type="button"
                onClick={() => setOrgMenuOpen((prev) => !prev)}
                className="w-full text-start p-2 rounded-[8px] border border-line bg-surface hover:bg-ivory transition-colors flex items-center justify-between gap-2 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-medium text-ink text-xs truncate">
                      {locale === 'ar' ? currentOrg.nameAr : currentOrg.name}
                    </span>
                  </div>
                  <div className="text-[11px] text-ink-soft truncate mt-0.5">
                    {locale === 'ar' ? currentOrg.universityAr : currentOrg.university}
                  </div>
                </div>
                <ChevronsUpDown className="size-3.5 stroke-[1.5] text-ink-soft shrink-0" />
              </button>

              {orgMenuOpen && (
                <div className="absolute top-full inset-x-3 mt-1 z-40 rounded-[10px] border border-line bg-surface p-1.5 shadow-token space-y-1">
                  <div className="text-[10px] font-semibold text-ink-soft px-2 py-1">
                    {t('switchActivity')}
                  </div>
                  {ORGANIZATIONS.slice(0, 4).map((org) => (
                    <button
                      key={org.slug}
                      type="button"
                      onClick={() => handleSwitchOrg(org.slug)}
                      className={cn(
                        'w-full text-start px-2 py-1.5 rounded-[6px] text-xs transition-colors flex items-center justify-between',
                        org.slug === currentActivitySlug
                          ? 'bg-ivory font-semibold text-ink'
                          : 'text-ink-soft hover:text-ink hover:bg-ivory/60'
                      )}
                    >
                      <span className="truncate">
                        {locale === 'ar' ? org.nameAr : org.name}
                      </span>
                      {org.slug === currentActivitySlug && (
                        <VerifiedBadge size="sm" showTooltip={false} />
                      )}
                    </button>
                  ))}
                  <div className="border-t border-line pt-1 mt-1">
                    <Link
                      href="/studio/new"
                      onClick={() => setOrgMenuOpen(false)}
                      className="w-full text-start px-2 py-1.5 rounded-[6px] text-xs font-medium text-primary hover:bg-ivory flex items-center gap-1.5"
                    >
                      <span>+ {locale === 'ar' ? 'إنشاء نشاط جديد' : 'Create New Activity'}</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation Links (Linear-level density) */}
          <nav className="p-2 space-y-0.5 flex-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact
                ? pathname === item.href
                : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-2.5 py-1.5 rounded-[6px] text-xs font-medium transition-colors duration-150',
                    isActive
                      ? 'bg-ivory text-ink border border-line shadow-token font-semibold'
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

        {/* Sidebar Footer with Link to Public Masar & Admin */}
        <div className="p-3 border-t border-line space-y-1.5 shrink-0">
          {!isCollapsed && (
            <>
              <Link
                href={`/a/${currentActivitySlug}`}
                className="flex items-center justify-between px-2 py-1.5 rounded-[6px] text-xs text-ink-soft hover:text-ink hover:bg-ivory transition-colors duration-150"
              >
                <span>{locale === 'ar' ? 'صفحة النشاط العامة' : 'Public Profile'}</span>
                <ChevronRight className="size-3.5 stroke-[1.5] rtl:rotate-180" />
              </Link>
              <Link
                href="/admin"
                className="flex items-center justify-between px-2 py-1.5 rounded-[6px] text-xs text-ink-soft hover:text-ink hover:bg-ivory transition-colors duration-150"
              >
                <span>{locale === 'ar' ? 'إدارة المنصة' : 'Platform Admin'}</span>
                <ChevronRight className="size-3.5 stroke-[1.5] rtl:rotate-180" />
              </Link>
            </>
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
          <aside className="fixed inset-y-0 start-0 z-50 w-64 border-e border-line bg-surface p-4 shadow-token flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-line pb-3">
                <BrandWordmark />
                <Button
                  variant="ghost"
                  size="iconSm"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="min-h-[36px]"
                >
                  <X className="size-4 stroke-[1.5]" />
                </Button>
              </div>

              <div className="p-2 rounded-[8px] bg-ivory/60 border border-line text-xs">
                <div className="font-semibold text-ink">
                  {locale === 'ar' ? currentOrg.nameAr : currentOrg.name}
                </div>
                <div className="text-[11px] text-ink-soft mt-0.5">
                  {locale === 'ar' ? currentOrg.universityAr : currentOrg.university}
                </div>
              </div>

              <nav className="space-y-0.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = item.exact
                    ? pathname === item.href
                    : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileDrawerOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2 rounded-[8px] text-xs font-medium transition-colors duration-150',
                        isActive ? 'bg-ivory text-ink font-semibold' : 'text-ink-soft hover:text-ink hover:bg-ivory/60'
                      )}
                    >
                      <Icon className="size-4 stroke-[1.5]" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-line space-y-1">
              <Link
                href="/admin"
                onClick={() => setMobileDrawerOpen(false)}
                className="block text-xs text-ink-soft hover:text-ink py-1"
              >
                {locale === 'ar' ? 'إدارة المنصة المركزية' : 'Platform Admin'}
              </Link>
              <Link
                href="/"
                onClick={() => setMobileDrawerOpen(false)}
                className="block text-xs text-ink-soft hover:text-ink py-1"
              >
                {t('backToMasar')}
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Studio Top Header */}
        <header className="sticky top-0 z-20 h-14 border-b border-line bg-surface/95 flex items-center justify-between ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8 transition-colors duration-150">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="iconSm"
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden size-8"
              aria-label="Open sidebar"
            >
              <Menu className="size-4 stroke-[1.5]" />
            </Button>

            {/* Linear-style breadcrumb */}
            <div className="flex items-center gap-1.5 text-xs text-ink-soft font-medium">
              <Link href="/studio" className="hover:text-ink transition-colors">
                Masar Studio
              </Link>
              <span>/</span>
              <span className="text-ink font-semibold">
                {locale === 'ar' ? currentOrg.nameAr : currentOrg.name}
              </span>
            </div>
          </div>

          {/* Quick Actions & System Controls */}
          <div className="flex items-center gap-2">
            {/* Quick Search trigger (Command Palette Ctrl/Cmd+K) */}
            <button
              type="button"
              onClick={handleOpenCommandPalette}
              className="hidden sm:flex items-center gap-2 h-8 px-2.5 rounded-[6px] border border-line bg-ivory/80 text-xs text-ink-soft hover:border-ink-soft/40 hover:text-ink transition-colors duration-150 cursor-pointer"
            >
              <Search className="size-3.5 stroke-[1.5]" />
              <span className="font-mono text-[10px] tabular-nums">Ctrl+K</span>
            </button>

            {/* Language Switcher */}
            <Link
              href={pathname}
              locale={nextLocale}
              className="inline-flex items-center gap-1 h-8 px-2 rounded-[6px] border border-line bg-surface text-xs font-medium text-ink hover:bg-ivory transition-colors duration-150"
            >
              <Globe className="size-3.5 stroke-[1.5] text-ink-soft" />
              <span>{nextLocale === 'ar' ? 'العربية' : 'EN'}</span>
            </Link>

            {/* Dark Theme Toggle */}
            <Button
              variant="outline"
              size="iconSm"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="size-8"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="size-3.5 stroke-[1.5] text-ink" />
              ) : (
                <Moon className="size-3.5 stroke-[1.5] text-ink" />
              )}
            </Button>
          </div>
        </header>

        {/* Studio Main Workspace Body */}
        <main className="flex-1 overflow-x-hidden">
          {children}
        </main>
      </div>

      <CommandPalette />
    </div>
  );
}
