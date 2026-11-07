'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { EventItem } from '@/lib/data';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { QrTicketCard } from '@/components/ui/qr-ticket';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  MapPin,
  CheckCircle2,
  ArrowLeft,
  Ticket,
} from 'lucide-react';

export interface EventPageClientProps {
  event: EventItem;
}

export function EventPageClient({ event }: EventPageClientProps) {
  const t = useTranslations('eventPage');

  // Registration state
  const [isRegistered, setIsRegistered] = React.useState(false);
  const [isRegistering, setIsRegistering] = React.useState(false);
  const [attendeeName] = React.useState('سيف الدين عثمان');
  const [ticketId] = React.useState(`MHW-2026-${event.id.replace(/\D/g, '') || '88412'}`);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    setTimeout(() => {
      setIsRegistering(false);
      setIsRegistered(true);
    }, 700);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 py-4 pb-12 text-start">
      {/* Back Link */}
      <div>
        <Button asChild variant="ghost" size="sm" className="gap-2 text-ink-soft">
          <Link href="/explore">
            <ArrowLeft className="size-4 rtl:rotate-180" strokeWidth={1.5} />
            <span>{t('backToExplore')}</span>
          </Link>
        </Button>
      </div>

      {/* Main Luma-Inspired Clean Event Header */}
      <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-10 shadow-token space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <VerifiedBadge size="default" />
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-ivory text-ink-soft border border-line">
              {event.categoryAr}
            </span>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--nile)]/10 text-[var(--nile)] border border-[var(--nile)]/20 tabular-nums">
            {t('seatsLeft', { count: event.remainingSeats })}
          </span>
        </div>

        <h1 className="font-display text-2xl sm:text-4xl font-semibold text-ink leading-tight">
          {event.nameAr}
        </h1>

        {/* Organizer Link */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-ink-soft">
          <span>{t('organizedBy')}:</span>
          <Link
            href={`/a/${event.hostSlug}`}
            className="font-semibold text-primary hover:underline"
          >
            {event.hostClubAr}
          </Link>
        </div>

        {/* Date and Location Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-line/60">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-[10px] bg-ivory border border-line flex items-center justify-center text-primary shrink-0">
              <Calendar className="size-5" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-xs text-ink-soft block font-medium">
                {t('dateTime')}
              </span>
              <span className="text-sm font-semibold text-ink tabular-nums block">
                {event.date}
              </span>
              <span className="text-xs text-ink-soft tabular-nums block">
                {event.time}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="size-10 rounded-[10px] bg-ivory border border-line flex items-center justify-center text-primary shrink-0">
              <MapPin className="size-5" strokeWidth={1.5} />
            </div>
            <div>
              <span className="text-xs text-ink-soft block font-medium">
                {t('venueLocation')}
              </span>
              <span className="text-sm font-semibold text-ink block truncate">
                {event.locationAr}
              </span>
              <span className="text-xs text-ink-soft block truncate">
                {event.universityAr}
              </span>
            </div>
          </div>
        </div>

        {/* Registration CTA / Status */}
        {!isRegistered ? (
          <div className="pt-4 border-t border-line flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="text-xs text-ink-soft">
              التسجيل مجاني ومتاح لجميع طلاب الجامعات المصرية
            </div>

            <Button
              type="button"
              variant="default"
              size="lg"
              disabled={isRegistering || event.remainingSeats <= 0}
              onClick={handleRegister}
              className="gap-2 sm:w-auto"
            >
              <Ticket className="size-4" strokeWidth={1.5} />
              <span>{isRegistering ? t('registering') : t('registerButton')}</span>
            </Button>
          </div>
        ) : (
          <div className="p-4 rounded-[12px] bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/30 flex items-center gap-3">
            <CheckCircle2 className="size-5 shrink-0" strokeWidth={1.5} />
            <div className="text-xs leading-relaxed">
              <span className="font-semibold block">{t('confirmedPassTitle')}</span>
              <span>{t('confirmedPassDesc')}</span>
            </div>
          </div>
        )}
      </div>

      {/* Post-Registration QR Ticket Pass Display */}
      {isRegistered && (
        <div className="space-y-4">
          <div className="text-center">
            <h2 className="font-display text-xl font-semibold text-ink">
              تذكرة الدخول المعتمدة
            </h2>
            <p className="text-xs text-ink-soft mt-0.5">
              احفظ هذه التذكرة أو أضفها إلى تقويمك واستعرضها عند مدخل القاعة
            </p>
          </div>

          <QrTicketCard
            eventTitle={event.nameAr}
            hostOrg={event.hostClubAr}
            venue={event.locationAr}
            dateTimeDisplay={`${event.date} · ${event.time}`}
            startDateIso={`${event.date}T08:00:00Z`}
            endDateIso={`${event.date}T16:00:00Z`}
            attendeeName={attendeeName}
            ticketId={ticketId}
            seatNumber="GA-082"
            tier="general"
          />
        </div>
      )}

      {/* Event Description */}
      <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-4">
        <h2 className="font-display text-lg font-semibold text-ink">
          تفاصيل ونبذة الفعالية
        </h2>
        <p className="text-sm text-ink-soft leading-relaxed">
          {event.descriptionAr}
        </p>
      </div>

      {/* Agenda Timeline */}
      {event.agenda.length > 0 && (
        <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-6">
          <h2 className="font-display text-lg font-semibold text-ink">
            {t('agenda')}
          </h2>

          <div className="relative space-y-4 ps-4 border-s-2 border-line">
            {event.agenda.map((item, idx) => (
              <div key={idx} className="relative flex items-start gap-4">
                <span className="absolute -start-[21px] top-1.5 size-2.5 rounded-full bg-primary" />
                <span className="font-mono text-xs font-semibold text-primary tabular-nums shrink-0 mt-0.5">
                  {item.time}
                </span>
                <span className="text-sm font-medium text-ink">
                  {item.titleAr}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Distinguished Speakers */}
      {event.speakers && event.speakers.length > 0 && (
        <div className="rounded-[16px] border border-line bg-surface p-6 sm:p-8 shadow-token space-y-6">
          <h2 className="font-display text-lg font-semibold text-ink">
            {t('speakers')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {event.speakers.map((sp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-[12px] bg-ivory/60 border border-line flex items-center gap-3.5"
              >
                <div className="size-11 rounded-full bg-surface border border-line flex items-center justify-center font-bold text-sm text-ink shrink-0">
                  {sp.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-ink">{sp.nameAr}</h4>
                  <span className="text-xs text-ink-soft block">
                    {sp.roleAr} &middot; {sp.orgAr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
