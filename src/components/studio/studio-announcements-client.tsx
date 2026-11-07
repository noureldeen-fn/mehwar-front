'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Megaphone, ExternalLink, ShieldCheck } from 'lucide-react';

interface BroadcastRecord {
  id: string;
  body: string;
  target: string;
  sentAt: string;
  sender: string;
}

interface StudioAnnouncementsClientProps {
  activity: Organization;
}

export function StudioAnnouncementsClient({ activity }: StudioAnnouncementsClientProps) {
  const t = useTranslations('studioAnnouncements');
  const locale = useLocale();

  const [message, setMessage] = React.useState('');
  const [targetAudience, setTargetAudience] = React.useState('All Members');
  const [broadcasts, setBroadcasts] = React.useState<BroadcastRecord[]>([
    {
      id: 'b-1',
      body: 'Reminder: Tomorrow is the distributed systems technical session in Hall 3101 at 14:00 sharp. Attendance is verified via Mehwar QR.',
      target: 'All Activity Members',
      sentAt: '2026-11-06 18:30',
      sender: 'Karim Khaled (President)',
    },
    {
      id: 'b-2',
      body: 'Executive Board urgent sync: Reviewing corporate sponsorship contracts this Thursday at 19:00.',
      target: 'Executive Board Only',
      sentAt: '2026-11-04 12:15',
      sender: 'Salma Tarek (Treasurer)',
    },
  ]);

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const encodedText = encodeURIComponent(
      `[${activity.name}]\n\n${message}\n\n— Verified via Mehwar Platform`
    );
    const whatsappUrl = `https://wa.me/?text=${encodedText}`;

    // Add to local audit log
    const nowTime = new Date().toISOString().replace('T', ' ').slice(0, 16);
    setBroadcasts((prev) => [
      {
        id: `b-${Date.now()}`,
        body: message,
        target: targetAudience,
        sentAt: nowTime,
        sender: 'Karim Khaled (President)',
      },
      ...prev,
    ]);

    // Open WhatsApp in new window
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMessage('');
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="border-b border-line pb-4">
        <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
          {t('title')}
        </h1>
        <p className="text-xs md:text-sm text-ink-soft mt-0.5">
          {locale === 'ar' ? activity.nameAr : activity.name} &bull; {t('subtitle')}
        </p>
      </div>

      {/* WhatsApp Compliance Notice */}
      <div className="p-4 rounded-[10px] border border-primary/20 bg-primary/5 text-xs text-ink-soft space-y-1">
        <div className="font-semibold text-primary flex items-center gap-1.5">
          <ShieldCheck className="size-4 stroke-[1.5]" />
          <span>Platform Privacy Notice</span>
        </div>
        <p className="leading-relaxed">
          {t('whatsappNotice')}
        </p>
      </div>

      {/* Compose Form */}
      <div className="rounded-[12px] border border-line bg-surface p-6 shadow-token space-y-4">
        <div className="flex items-center gap-2 pb-2 border-b border-line">
          <Megaphone className="size-4 text-primary stroke-[1.5]" />
          <h2 className="font-semibold text-ink text-sm md:text-base">
            {t('composeTitle')}
          </h2>
        </div>

        <form onSubmit={handleSendBroadcast} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-ink">
              {t('selectRecipients')}
            </label>
            <select
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="All Activity Members">{t('allMembers')}</option>
              <option value="Executive Board Only">{t('boardOnly')}</option>
              <option value="Technical Track">{t('techTrack')}</option>
              <option value="Logistics Track">{t('logisticsTrack')}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-ink">
              {t('messageBody')}
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t('messagePlaceholder')}
              className="w-full p-3 rounded-[8px] border border-line bg-surface text-xs text-ink leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              required
            />
          </div>

          <div className="flex items-center justify-end">
            <Button type="submit" variant="default" className="min-h-[44px]">
              <ExternalLink className="size-4 stroke-[1.5] me-1.5" />
              {t('openWhatsApp')}
            </Button>
          </div>
        </form>
      </div>

      {/* Past Broadcasts Log */}
      <div className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
          {t('pastBroadcasts')}
        </div>

        <div className="space-y-3">
          {broadcasts.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-[10px] border border-line bg-surface shadow-sm space-y-2 text-xs"
            >
              <div className="flex items-center justify-between text-[11px] text-ink-soft pb-1 border-b border-line/60">
                <span className="font-semibold text-ink">{b.target}</span>
                <span className="font-mono tabular-nums">{b.sentAt}</span>
              </div>
              <p className="text-ink leading-relaxed">{b.body}</p>
              <div className="text-[11px] text-ink-soft">
                Dispatched by: <strong className="text-ink">{b.sender}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
