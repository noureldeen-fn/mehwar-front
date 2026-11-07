'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization, EventItem } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  QrCode,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  X,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Registrant {
  id: string;
  name: string;
  university: string;
  ticketId: string;
  seat: string;
  status: 'confirmed' | 'attended';
  checkInTime?: string;
}

interface StudioEventsClientProps {
  activity: Organization;
  events: EventItem[];
}

export function StudioEventsClient({
  activity,
  events,
}: StudioEventsClientProps) {
  const t = useTranslations('studioEventsManagement');
  const locale = useLocale();

  const [activeEvent] = React.useState<EventItem>(events[0]);
  const [scannerOpen, setScannerOpen] = React.useState(false);
  const [scannedTicketId, setScannedTicketId] = React.useState('');
  const [scanResult, setScanResult] = React.useState<{
    status: 'success' | 'already' | 'invalid';
    attendee?: Registrant;
  } | null>(null);

  // Registrants roster state for the active event
  const [registrants, setRegistrants] = React.useState<Registrant[]>([
    {
      id: 'reg-1',
      name: 'Nour El-Din Mahmoud',
      university: 'Cairo University',
      ticketId: 'MHW-TKT-0941',
      seat: 'Zone A - Seat 12',
      status: 'confirmed',
    },
    {
      id: 'reg-2',
      name: 'Seif El-Din Osman',
      university: 'Ain Shams University',
      ticketId: 'MHW-TKT-1182',
      seat: 'Zone B - Seat 04',
      status: 'confirmed',
    },
    {
      id: 'reg-3',
      name: 'Laila Mostafa Radwan',
      university: 'AUC',
      ticketId: 'MHW-TKT-0419',
      seat: 'Zone A - Seat 22',
      status: 'attended',
      checkInTime: '10:14 AM',
    },
    {
      id: 'reg-4',
      name: 'Ahmed Hesham Galal',
      university: 'Cairo University',
      ticketId: 'MHW-TKT-2004',
      seat: 'Zone C - Seat 08',
      status: 'confirmed',
    },
  ]);

  const handleManualCheckIn = (ticketId: string) => {
    const found = registrants.find((r) => r.ticketId === ticketId);
    if (!found) {
      setScanResult({ status: 'invalid' });
      return;
    }

    if (found.status === 'attended') {
      setScanResult({ status: 'already', attendee: found });
      return;
    }

    // Success check-in
    const nowTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setRegistrants((prev) =>
      prev.map((r) =>
        r.ticketId === ticketId
          ? { ...r, status: 'attended', checkInTime: nowTime }
          : r
      )
    );

    setScanResult({
      status: 'success',
      attendee: { ...found, status: 'attended', checkInTime: nowTime },
    });
  };

  const handleScanFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scannedTicketId.trim()) return;
    handleManualCheckIn(scannedTicketId.trim().toUpperCase());
  };

  const checkedInCount = registrants.filter((r) => r.status === 'attended').length;

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('title')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => {
              setScanResult(null);
              setScannedTicketId('');
              setScannerOpen(true);
            }}
            className="h-9 min-h-[36px]"
          >
            <QrCode className="size-3.5 stroke-[1.5] me-1.5" />
            {t('launchScanner')}
          </Button>
        </div>
      </div>

      {/* Active Events Overview Card */}
      <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Active Operational Event
            </span>
            <h2 className="font-semibold text-ink text-lg">
              {locale === 'ar' ? activeEvent.nameAr : activeEvent.name}
            </h2>
            <div className="text-xs text-ink-soft flex items-center gap-2 font-mono tabular-nums">
              <span>{activeEvent.date}</span>
              <span>&bull;</span>
              <span>{activeEvent.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
            <div className="p-3 rounded-[8px] border border-line bg-ivory/50">
              <div className="text-ink-soft text-[11px]">Total Capacity</div>
              <div className="font-bold text-ink text-base">{activeEvent.capacity}</div>
            </div>
            <div className="p-3 rounded-[8px] border border-line bg-ivory/50">
              <div className="text-ink-soft text-[11px]">Checked In</div>
              <div className="font-bold text-[var(--success)] text-base">
                {checkedInCount} / {registrants.length}
              </div>
            </div>
          </div>
        </div>

        {/* Registrations Roster Table */}
        <div className="pt-2">
          <div className="border border-line rounded-[8px] overflow-hidden">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-line bg-ivory/50 text-ink-soft font-medium">
                  <th className="py-2.5 px-4 text-start">{t('attendeeName')}</th>
                  <th className="py-2.5 px-4 text-start">University</th>
                  <th className="py-2.5 px-4 text-start">{t('ticketCode')}</th>
                  <th className="py-2.5 px-4 text-start">{t('seat')}</th>
                  <th className="py-2.5 px-4 text-start">{t('checkInStatus')}</th>
                  <th className="py-2.5 px-4 text-end">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {registrants.map((reg) => (
                  <tr key={reg.id} className="hover:bg-ivory/30 transition-colors">
                    <td className="py-3 px-4 font-semibold text-ink">
                      {reg.name}
                    </td>
                    <td className="py-3 px-4 text-ink-soft">
                      {reg.university}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-brass font-medium">
                      {reg.ticketId}
                    </td>
                    <td className="py-3 px-4 text-ink-soft font-mono">
                      {reg.seat}
                    </td>
                    <td className="py-3 px-4">
                      {reg.status === 'attended' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[var(--success)]/10 text-[var(--success)] border border-[var(--success)]/20">
                          <Check className="size-3 stroke-[1.5]" />
                          {t('statusAttended')} ({reg.checkInTime})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-ivory text-ink-soft border border-line">
                          {t('statusConfirmed')}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-end">
                      {reg.status === 'confirmed' && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleManualCheckIn(reg.ticketId)}
                          className="h-7 text-xs min-h-[32px]"
                        >
                          {t('checkInAction')}
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* QR TICKET SCANNER / CHECK-IN INTERFACE MODAL */}
      {scannerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-5 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <div className="flex items-center gap-2">
                <QrCode className="size-4 text-primary stroke-[1.5]" />
                <h3 className="font-display font-semibold text-ink text-base">
                  {t('scannerTitle')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setScannerOpen(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <p className="text-xs text-ink-soft">
              {t('scannerDesc')}
            </p>

            {/* Simulated Live Scan Camera Frame */}
            <div className="rounded-[12px] border-2 border-dashed border-primary/40 bg-ivory/60 p-6 flex flex-col items-center justify-center text-center space-y-2">
              <QrCode className="size-16 text-primary stroke-[1.2] animate-pulse" />
              <div className="text-xs font-mono text-ink-soft">
                Camera Scanner Active
              </div>
            </div>

            {/* Manual Ticket Input */}
            <form onSubmit={handleScanFormSubmit} className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">
                  Enter / Scan Ticket ID
                </label>
                <div className="flex gap-2">
                  <Input
                    value={scannedTicketId}
                    onChange={(e) => setScannedTicketId(e.target.value)}
                    placeholder={t('ticketIdPlaceholder')}
                    className="h-10 text-xs bg-surface border-line font-mono"
                    autoFocus
                  />
                  <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                    {t('verifyTicket')}
                  </Button>
                </div>
              </div>
            </form>

            {/* Validation Outcome Banner */}
            {scanResult && (
              <div
                className={cn(
                  'p-4 rounded-[10px] border text-xs space-y-1',
                  scanResult.status === 'success'
                    ? 'border-[var(--success)]/40 bg-[var(--success)]/10 text-[var(--success)]'
                    : scanResult.status === 'already'
                    ? 'border-brass/40 bg-brass/10 text-brass'
                    : 'border-danger/40 bg-danger/10 text-danger'
                )}
              >
                <div className="font-semibold text-sm flex items-center gap-1.5">
                  {scanResult.status === 'success' ? (
                    <>
                      <CheckCircle2 className="size-4 stroke-[1.5]" />
                      <span>{t('validTicket')}</span>
                    </>
                  ) : scanResult.status === 'already' ? (
                    <>
                      <AlertTriangle className="size-4 stroke-[1.5]" />
                      <span>{t('alreadyCheckedIn')}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="size-4 stroke-[1.5]" />
                      <span>{t('invalidTicket')}</span>
                    </>
                  )}
                </div>

                {scanResult.attendee && (
                  <div className="text-ink text-[11px] pt-1">
                    Attendee: <strong>{scanResult.attendee.name}</strong> &bull; {scanResult.attendee.seat}
                  </div>
                )}
              </div>
            )}

            <div className="pt-2 border-t border-line">
              <Button
                type="button"
                variant="outline"
                onClick={() => setScannerOpen(false)}
                className="w-full min-h-[40px] text-xs"
              >
                {t('closeScanner')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
