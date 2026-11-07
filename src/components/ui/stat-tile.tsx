'use client';

import * as React from 'react';
import { ArrowDownRight, ArrowUpRight, HelpCircle, Minus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface StatTileProps {
  title: string;
  value?: number | string | null;
  unit?: string;
  changePercent?: number | null;
  changePeriodLabel?: string;
  sparklineData?: number[];
  formula?: string;
  className?: string;
}

/**
 * Generates an SVG path data string for a sparkline given a sequence of numbers.
 */
function generateSparklinePath(data: number[], width: number = 96, height: number = 32): string {
  if (!data || data.length < 2) return '';

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min === 0 ? 1 : max - min;
  const padding = 2;
  const availableHeight = height - padding * 2;

  const points = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * width;
    const y = height - padding - ((val - min) / range) * availableHeight;
    return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
  });

  return points.reduce((path, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${path} L ${pt.x} ${pt.y}`;
  }, '');
}

/**
 * Stat Tile Component
 * 
 * Strict enterprise rules:
 * 1. Numbers must enforce tabular-nums and Western digits (0-9).
 * 2. If value is null/undefined, render localized "No data" - NEVER 0.
 * 3. Inline SVG sparkline in --nile (#0F6E66).
 * 4. Displays exact formula definition via accessible popover/dialog.
 */
export function StatTile({
  title,
  value,
  unit,
  changePercent,
  changePeriodLabel,
  sparklineData,
  formula,
  className,
}: StatTileProps) {
  const t = useTranslations('ui.statTile');
  const [showFormula, setShowFormula] = React.useState(false);

  const hasData = value !== null && value !== undefined;
  const sparklinePath = React.useMemo(() => {
    if (!sparklineData || sparklineData.length < 2) return null;
    return generateSparklinePath(sparklineData, 96, 32);
  }, [sparklineData]);

  // Determine trend direction
  const isPositive = typeof changePercent === 'number' && changePercent > 0;
  const isNegative = typeof changePercent === 'number' && changePercent < 0;
  const isNeutral = typeof changePercent === 'number' && changePercent === 0;

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between rounded-[12px] border border-line bg-surface p-5 shadow-token transition-colors',
        className
      )}
    >
      {/* Header: Title and Formula Info */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-xs font-medium text-ink-soft">{title}</span>

        {formula && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowFormula((prev) => !prev)}
              aria-label={t('formulaLabel')}
              title={t('formulaLabel')}
              className="flex size-6 items-center justify-center rounded-[6px] text-ink-soft hover:bg-ivory hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <HelpCircle className="size-3.5" strokeWidth={1.5} />
            </button>

            {showFormula && (
              <div
                role="tooltip"
                className="absolute end-0 top-7 z-30 w-64 rounded-[8px] border border-line bg-surface p-3 text-xs text-ink shadow-token animate-in fade-in-80"
              >
                <div className="mb-1 font-semibold text-ink-soft">{t('formulaLabel')}</div>
                <div className="font-mono text-[11px] bg-ivory p-2 rounded-[6px] text-ink border border-line">
                  {formula}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Metric Value */}
      <div className="my-3 flex items-baseline gap-2">
        {hasData ? (
          <>
            <span
              data-tabular-nums="true"
              className="font-display text-2xl lg:text-3xl font-semibold text-ink tabular-nums tracking-tight"
            >
              {typeof value === 'number' ? value.toLocaleString('en-US') : value}
            </span>
            {unit && <span className="text-xs font-medium text-ink-soft">{unit}</span>}
          </>
        ) : (
          <span className="text-base font-medium text-ink-soft/70 italic">
            {t('noData')}
          </span>
        )}
      </div>

      {/* Footer: Trend Badge and Inline Sparkline */}
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-line/60">
        <div className="flex items-center gap-1.5 text-xs">
          {typeof changePercent === 'number' ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-medium tabular-nums',
                isPositive && 'bg-[var(--nile)]/10 text-[var(--nile)]',
                isNegative && 'bg-[var(--danger)]/10 text-[var(--danger)]',
                isNeutral && 'bg-ivory text-ink-soft'
              )}
            >
              {isPositive && (
                <ArrowUpRight className="size-3 shrink-0 rtl:rotate-90" strokeWidth={1.5} />
              )}
              {isNegative && (
                <ArrowDownRight className="size-3 shrink-0 rtl:-rotate-90" strokeWidth={1.5} />
              )}
              {isNeutral && <Minus className="size-3 shrink-0" strokeWidth={1.5} />}
              <span>{Math.abs(changePercent)}%</span>
            </span>
          ) : (
            <span className="text-xs text-ink-soft">{t('neutral')}</span>
          )}

          {changePeriodLabel && (
            <span className="text-[11px] text-ink-soft truncate max-w-[120px]">
              {changePeriodLabel}
            </span>
          )}
        </div>

        {/* Inline SVG Sparkline in --nile (#0F6E66) */}
        {sparklinePath && (
          <div className="shrink-0" aria-hidden="true">
            <svg
              width="96"
              height="32"
              viewBox="0 0 96 32"
              fill="none"
              className="text-[var(--nile)] overflow-visible"
            >
              <path
                d={sparklinePath}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
