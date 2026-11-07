'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { BrandWordmark } from './brand-wordmark';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="w-full border-t border-line bg-surface mt-20 mb-16 md:mb-0">
      <div className="max-w-[1200px] mx-auto ps-4 pe-4 md:ps-6 md:pe-6 lg:ps-8 lg:pe-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-line">
          {/* Brand Wordmark and Description */}
          <div className="lg:col-span-2 space-y-4 text-start">
            <BrandWordmark />
            <p className="text-sm text-ink-soft leading-relaxed max-w-sm">
              {t('description')}
            </p>
            <div className="pt-2 text-xs text-ink-soft/80 flex items-center gap-2">
              <span className="size-2 rounded-full bg-[var(--nile)] inline-block" />
              <span>{t('regionNotice')}</span>
            </div>
          </div>

          {/* Col 1: Platform */}
          <div className="space-y-3 text-start">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
              {t('colPlatformTitle')}
            </h4>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>
                <Link href="/#explore" className="hover:text-ink transition-colors duration-150">
                  {t('colPlatformLinks.explore')}
                </Link>
              </li>
              <li>
                <Link href="/#organizations" className="hover:text-ink transition-colors duration-150">
                  {t('colPlatformLinks.directory')}
                </Link>
              </li>
              <li>
                <Link href="/#events" className="hover:text-ink transition-colors duration-150">
                  {t('colPlatformLinks.calendar')}
                </Link>
              </li>
              <li>
                <Link href="/#showcase" className="hover:text-ink transition-colors duration-150">
                  {t('colPlatformLinks.showcase')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Universities */}
          <div className="space-y-3 text-start">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
              {t('colUniversitiesTitle')}
            </h4>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-default">
                  {t('colUniversitiesLinks.cairoUni')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-default">
                  {t('colUniversitiesLinks.ainShamsUni')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-default">
                  {t('colUniversitiesLinks.aucUni')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-default">
                  {t('colUniversitiesLinks.alexUni')}
                </span>
              </li>
            </ul>
          </div>

          {/* Col 3: Ecosystem & Legal */}
          <div className="space-y-3 text-start">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-ink">
              {t('colLegalTitle')}
            </h4>
            <ul className="space-y-2 text-sm text-ink-soft">
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-pointer">
                  {t('colLegalLinks.privacy')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-pointer">
                  {t('colLegalLinks.terms')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-pointer">
                  {t('colLegalLinks.studentCode')}
                </span>
              </li>
              <li>
                <span className="hover:text-ink transition-colors duration-150 cursor-pointer">
                  {t('colLegalLinks.security')}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-soft">
          <p className="tabular-nums">{t('copyright')}</p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 border border-line rounded-full ps-2 pe-2 py-0.5 bg-ivory">
              <span className="size-1.5 rounded-full bg-[var(--success)]" />
              <span>v1.0.0</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
