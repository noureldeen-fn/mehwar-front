'use client';

import * as React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

export interface DatePickerProps {
  value?: Date | string | null;
  onChange?: (date: Date | null) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  disabled?: boolean;
  className?: string;
  id?: string;
}

const GREGORIAN_MONTHS_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const GREGORIAN_MONTHS_EN = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const WEEKDAYS_AR = ['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'];
const WEEKDAYS_EN = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

/**
 * Format date into Gregorian text with Western digits (0-9).
 */
function formatDateDisplay(date: Date, locale: string): string {
  const day = date.getDate();
  const monthIdx = date.getMonth();
  const year = date.getFullYear();

  if (locale === 'ar') {
    return `${day} ${GREGORIAN_MONTHS_AR[monthIdx]} ${year}`;
  }
  return `${GREGORIAN_MONTHS_EN[monthIdx]} ${day}, ${year}`;
}

/**
 * Bilingual Gregorian Date Picker
 * 
 * Strict enterprise rules:
 * 1. Uses Gregorian calendar in both locales with Western digits (0-9) and tabular-nums.
 * 2. In Arabic, renders official Arabic Gregorian month names (يناير، فبراير...).
 * 3. 10px radius, 44px minimum tap targets, full keyboard accessibility.
 */
export function DatePicker({
  value,
  onChange,
  placeholder,
  minDate,
  maxDate,
  disabled = false,
  className,
  id,
}: DatePickerProps) {
  const locale = useLocale();
  const t = useTranslations('ui.datePicker');

  const selectedDate = React.useMemo(() => {
    if (!value) return null;
    return typeof value === 'string' ? new Date(value) : value;
  }, [value]);

  const [open, setOpen] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Month view state
  const [viewYear, setViewYear] = React.useState(() =>
    selectedDate ? selectedDate.getFullYear() : new Date().getFullYear()
  );
  const [viewMonth, setViewMonth] = React.useState(() =>
    selectedDate ? selectedDate.getMonth() : new Date().getMonth()
  );

  // Close when clicked outside
  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const monthNames = locale === 'ar' ? GREGORIAN_MONTHS_AR : GREGORIAN_MONTHS_EN;
  const weekdays = locale === 'ar' ? WEEKDAYS_AR : WEEKDAYS_EN;

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  // Calendar days grid calculation (Saturday start)
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay(); // 0 is Sunday, 6 is Saturday
  // Convert standard JS Sunday=0 to Saturday=0
  const startOffset = (firstDayOfWeek + 1) % 7;

  const calendarDays = React.useMemo(() => {
    const days: Array<{ day: number; date: Date; isCurrentMonth: boolean }> = [];

    // Empty offset slots
    for (let i = 0; i < startOffset; i++) {
      days.push({ day: 0, date: new Date(), isCurrentMonth: false });
    }

    // Days in current month
    for (let d = 1; d <= daysInMonth; d++) {
      const dDate = new Date(viewYear, viewMonth, d);
      days.push({ day: d, date: dDate, isCurrentMonth: true });
    }

    return days;
  }, [viewYear, viewMonth, daysInMonth, startOffset]);

  const isSelected = (date: Date) => {
    if (!selectedDate) return false;
    return (
      date.getFullYear() === selectedDate.getFullYear() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getDate() === selectedDate.getDate()
    );
  };

  const isToday = (date: Date) => {
    const now = new Date();
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  };

  const isDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      {/* Trigger Button */}
      <button
        id={id}
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          'flex h-11 min-h-[44px] w-full items-center justify-between rounded-[10px] border border-line bg-surface ps-3.5 pe-3.5 py-2 text-sm text-ink shadow-token transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 text-start cursor-pointer select-none'
        )}
      >
        <div className="flex items-center gap-2.5 truncate">
          <CalendarIcon className="size-4 shrink-0 text-primary" strokeWidth={1.5} />
          <span className={cn('tabular-nums truncate', !selectedDate && 'text-ink-soft/60')}>
            {selectedDate
              ? formatDateDisplay(selectedDate, locale)
              : placeholder || t('selectDate')}
          </span>
        </div>

        {selectedDate && !disabled && (
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              onChange?.(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
                onChange?.(null);
              }
            }}
            aria-label={t('clear')}
            className="size-6 flex items-center justify-center rounded text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer"
          >
            <X className="size-3.5" strokeWidth={1.5} />
          </span>
        )}
      </button>

      {/* Calendar Popover */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="absolute z-50 mt-1.5 w-72 rounded-[12px] border border-line bg-surface p-4 text-ink shadow-token animate-in fade-in-80 select-none"
        >
          {/* Calendar Header */}
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={handlePrevMonth}
              aria-label={t('prevMonth')}
              className="size-8 flex items-center justify-center rounded-[8px] text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer"
            >
              <ChevronLeft className="size-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>

            <span className="font-semibold text-sm text-ink tabular-nums">
              {monthNames[viewMonth]} {viewYear}
            </span>

            <button
              type="button"
              onClick={handleNextMonth}
              aria-label={t('nextMonth')}
              className="size-8 flex items-center justify-center rounded-[8px] text-ink-soft hover:bg-ivory hover:text-ink cursor-pointer"
            >
              <ChevronRight className="size-4 rtl:rotate-180" strokeWidth={1.5} />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center mb-2">
            {weekdays.map((wd) => (
              <span key={wd} className="text-[11px] font-medium text-ink-soft">
                {wd}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {calendarDays.map((slot, idx) => {
              if (!slot.isCurrentMonth) {
                return <div key={`empty-${idx}`} className="size-8" />;
              }

              const selected = isSelected(slot.date);
              const today = isToday(slot.date);
              const dateDisabled = isDisabled(slot.date);

              return (
                <button
                  key={`day-${slot.day}`}
                  type="button"
                  disabled={dateDisabled}
                  onClick={() => {
                    onChange?.(slot.date);
                    setOpen(false);
                  }}
                  className={cn(
                    'size-8 text-xs rounded-[8px] flex items-center justify-center font-medium tabular-nums transition-colors cursor-pointer',
                    selected
                      ? 'bg-primary text-primary-fg font-semibold shadow-token'
                      : 'hover:bg-ivory text-ink',
                    today && !selected && 'border border-primary text-primary font-semibold',
                    dateDisabled && 'opacity-30 cursor-not-allowed hover:bg-transparent'
                  )}
                >
                  {slot.day}
                </button>
              );
            })}
          </div>

          {/* Footer Controls: Today button */}
          <div className="flex items-center justify-between pt-3 mt-3 border-t border-line text-xs">
            <span className="text-[10px] text-ink-soft">{t('gregorianNotice')}</span>
            <button
              type="button"
              onClick={() => {
                const now = new Date();
                setViewYear(now.getFullYear());
                setViewMonth(now.getMonth());
                onChange?.(now);
                setOpen(false);
              }}
              className="text-primary hover:underline font-medium cursor-pointer"
            >
              {t('today')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
