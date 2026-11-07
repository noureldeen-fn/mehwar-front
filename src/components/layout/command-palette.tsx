'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useTheme } from '@/providers/theme-provider';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Search, Globe, Sun, Moon, ArrowUpRight, Building, Calendar, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const t = useTranslations('commandPalette');
  const tNav = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { resolvedTheme, toggleTheme } = useTheme();

  const nextLocale = locale === 'ar' ? 'en' : 'ar';

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const items = React.useMemo(() => {
    return [
      {
        id: 'nav-explore',
        category: t('groupNavigation'),
        title: tNav('explore'),
        icon: ArrowUpRight,
        action: () => {
          router.push('/#explore');
          setOpen(false);
        },
      },
      {
        id: 'nav-orgs',
        category: t('groupNavigation'),
        title: tNav('organizations'),
        icon: Building,
        action: () => {
          router.push('/#organizations');
          setOpen(false);
        },
      },
      {
        id: 'nav-events',
        category: t('groupNavigation'),
        title: tNav('events'),
        icon: Calendar,
        action: () => {
          router.push('/#events');
          setOpen(false);
        },
      },
      {
        id: 'nav-studio',
        category: t('groupNavigation'),
        title: tNav('studio'),
        icon: LayoutDashboard,
        action: () => {
          router.push('/studio');
          setOpen(false);
        },
      },
      {
        id: 'action-lang',
        category: t('groupActions'),
        title: t('switchLanguage', {
          target: nextLocale === 'ar' ? 'العربية' : 'English',
        }),
        icon: Globe,
        action: () => {
          router.replace(pathname, { locale: nextLocale });
          setOpen(false);
        },
      },
      {
        id: 'action-theme',
        category: t('groupActions'),
        title: t('toggleTheme'),
        icon: resolvedTheme === 'dark' ? Sun : Moon,
        action: () => {
          toggleTheme();
          setOpen(false);
        },
      },
    ];
  }, [t, tNav, nextLocale, resolvedTheme, router, pathname, toggleTheme]);

  const filteredItems = React.useMemo(() => {
    if (!query.trim()) return items;
    return items.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [items, query]);

  const handleQueryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setSelectedIndex(0);
  };

  const handleSelect = (idx: number) => {
    const item = filteredItems[idx];
    if (item) {
      item.action();
    }
  };

  const handleKeyDownList = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : prev - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(selectedIndex);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-0 overflow-hidden max-w-xl border-line bg-surface shadow-token gap-0">
          <DialogTitle className="sr-only">
            {tNav('commandSearchPlaceholder')}
          </DialogTitle>
          {/* Search Box Header */}
          <div className="flex items-center border-b border-line px-4 h-12 bg-surface">
            <Search className="size-4 stroke-[1.5] text-ink-soft me-3 shrink-0" />
            <input
              value={query}
              onChange={handleQueryChange}
              onKeyDown={handleKeyDownList}
              placeholder={t('placeholder')}
              className="w-full bg-transparent text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none"
              autoFocus
            />
          </div>

          {/* Items List */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(idx)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={cn(
                      'w-full flex items-center justify-between ps-3 pe-3 py-2.5 rounded-[8px] text-xs transition-colors duration-150 cursor-pointer text-start',
                      isSelected
                        ? 'bg-ivory text-ink font-medium'
                        : 'text-ink-soft hover:bg-ivory/60 hover:text-ink'
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="size-4 stroke-[1.5] shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <span className="text-[10px] text-ink-soft/70">
                      {item.category}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs text-ink-soft">
                {t('noResults')}
              </div>
            )}
          </div>

          {/* Footer keyboard hints */}
          <div className="border-t border-line/60 bg-ivory/50 px-4 py-2 flex items-center justify-between text-[11px] text-ink-soft">
            <span>{t('enterToSelect')}</span>
            <span>{t('escToClose')}</span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
