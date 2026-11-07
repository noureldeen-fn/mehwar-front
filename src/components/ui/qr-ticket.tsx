'use client';

import * as React from 'react';
import QRCode from 'qrcode';
import { Calendar, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { VerifiedBadge } from './verified-badge';
import { Button } from './button';
import { cn } from '@/lib/utils';

export interface QrTicketProps {
  eventTitle: string;
  hostOrg: string;
  venue: string;
  dateTimeDisplay: string;
  startDateIso?: string;
  endDateIso?: string;
  attendeeName: string;
  ticketId: string;
  seatNumber?: string;
  tier?: 'general' | 'vip' | 'delegate';
  qrPayload?: string;
  className?: string;
}

/**
 * Generates and downloads a standard RFC 5545 iCalendar (.ics) file.
 */
function downloadIcsCalendarFile({
  title,
  description,
  location,
  startDate,
  endDate,
}: {
  title: string;
  description: string;
  location: string;
  startDate?: string;
  endDate?: string;
}) {
  const now = new Date();
  const formatIcsDate = (date: Date) =>
    date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const start = startDate ? new Date(startDate) : new Date(now.getTime() + 86400000);
  const end = endDate ? new Date(endDate) : new Date(start.getTime() + 3 * 3600000);

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mehwar Student Platform//Event Ticket//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:ticket-${Date.now()}@mehwar.edu`,
    `DTSTAMP:${formatIcsDate(now)}`,
    `DTSTART:${formatIcsDate(start)}`,
    `DTEND:${formatIcsDate(end)}`,
    `SUMMARY:${title.replace(/[,;]/g, ' ')}`,
    `DESCRIPTION:${description.replace(/\n/g, '\\n')}`,
    `LOCATION:${location.replace(/[,;]/g, ' ')}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${title.toLowerCase().replace(/\s+/g, '-')}-ticket.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * QR Ticket Card (Luma-inspired, clean typographic ticket)
 * 
 * Strict enterprise rules:
 * 1. Dynamic QR code rendered via HTML5 canvas with exact token colors (#121826 on #FFFDF9).
 * 2. Perforated tear-off divider line with semicircular ticket notches.
 * 3. Verified brass badge included.
 * 4. Add to Calendar generates valid RFC 5545 .ics file.
 */
export function QrTicketCard({
  eventTitle,
  hostOrg,
  venue,
  dateTimeDisplay,
  startDateIso,
  endDateIso,
  attendeeName,
  ticketId,
  seatNumber = 'GA-104',
  tier = 'general',
  qrPayload,
  className,
}: QrTicketProps) {
  const t = useTranslations('ui.qrTicket');
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  const payload = qrPayload || `MEHWAR:${ticketId}:${attendeeName}`;

  React.useEffect(() => {
    if (canvasRef.current) {
      QRCode.toCanvas(
        canvasRef.current,
        payload,
        {
          width: 140,
          margin: 1,
          color: {
            dark: '#121826',
            light: '#FFFDF9',
          },
        },
        (error) => {
          if (error) {
            console.error('QR code generation failed:', error);
          }
        }
      );
    }
  }, [payload]);

  const getTierLabel = () => {
    switch (tier) {
      case 'vip':
        return t('vip');
      case 'delegate':
        return t('delegate');
      case 'general':
      default:
        return t('generalAdmission');
    }
  };

  const handleAddToCalendar = () => {
    downloadIcsCalendarFile({
      title: eventTitle,
      description: `${t('ticketHeader')} - ${hostOrg}. ${t('seatNumber')}: ${seatNumber}. Ticket ID: ${ticketId}`,
      location: venue,
      startDate: startDateIso,
      endDate: endDateIso,
    });
  };

  return (
    <div
      className={cn(
        'relative mx-auto w-full max-w-xl rounded-[16px] border border-line bg-surface shadow-token overflow-hidden text-ink',
        className
      )}
    >
      {/* Top Section: Event Info & Accreditation */}
      <div className="p-6 md:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <VerifiedBadge size="sm" />
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ivory text-ink-soft border border-line tabular-nums">
            {ticketId}
          </span>
        </div>

        <div>
          <span className="text-xs font-medium text-ink-soft">{hostOrg}</span>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-ink mt-0.5">
            {eventTitle}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-ink-soft">
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-primary shrink-0" strokeWidth={1.5} />
            <span className="text-ink font-medium">{dateTimeDisplay}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="size-4 text-primary shrink-0" strokeWidth={1.5} />
            <span className="text-ink font-medium truncate">{venue}</span>
          </div>
        </div>
      </div>

      {/* Perforated Divider Line with Semicircular Notches */}
      <div className="relative flex items-center justify-between py-1 px-4">
        {/* Left / Start Notch */}
        <div className="absolute start-0 top-1/2 -translate-y-1/2 -ms-3 size-6 rounded-full bg-ivory border-e border-line" />

        {/* Dashed Border Line */}
        <div className="w-full border-t border-dashed border-line" />

        {/* Right / End Notch */}
        <div className="absolute end-0 top-1/2 -translate-y-1/2 -me-3 size-6 rounded-full bg-ivory border-s border-line" />
      </div>

      {/* Bottom Section: QR Code, Attendee Metadata & Calendar Action */}
      <div className="p-6 md:p-8 pt-4 bg-ivory/30 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Metadata Details */}
        <div className="w-full space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-ink-soft block mb-0.5">{t('attendee')}</span>
              <span className="font-semibold text-ink text-sm truncate block">
                {attendeeName}
              </span>
            </div>
            <div>
              <span className="text-ink-soft block mb-0.5">{t('tier')}</span>
              <span className="font-semibold text-primary text-sm block">
                {getTierLabel()}
              </span>
            </div>
            <div>
              <span className="text-ink-soft block mb-0.5">{t('seatNumber')}</span>
              <span className="font-mono text-ink text-sm tabular-nums block font-semibold">
                {seatNumber}
              </span>
            </div>
            <div>
              <span className="text-ink-soft block mb-0.5">{t('officialPass')}</span>
              <span className="font-semibold text-[var(--nile)] text-sm block">
                {t('ticketHeader')}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-ink-soft pt-1">{t('scanNotice')}</p>

          <div className="pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddToCalendar}
              className="gap-2 w-full sm:w-auto"
            >
              <Calendar className="size-4" strokeWidth={1.5} />
              <span>{t('addToCalendar')}</span>
            </Button>
          </div>
        </div>

        {/* Dynamic Canvas QR Code */}
        <div className="shrink-0 flex flex-col items-center justify-center p-2 rounded-[10px] border border-line bg-surface shadow-token">
          <canvas ref={canvasRef} className="rounded-[6px]" />
          <span className="mt-1 font-mono text-[10px] text-ink-soft tabular-nums">
            {ticketId}
          </span>
        </div>
      </div>
    </div>
  );
}

export { QrTicketCard as QrTicket };
