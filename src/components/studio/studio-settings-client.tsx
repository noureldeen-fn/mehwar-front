'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Organization } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { Check } from 'lucide-react';

interface StudioSettingsClientProps {
  activity: Organization;
}

export function StudioSettingsClient({ activity }: StudioSettingsClientProps) {
  const t = useTranslations('studioNav');
  const locale = useLocale();

  const [saved, setSaved] = React.useState(false);
  const [name, setName] = React.useState(activity.name);
  const [description, setDescription] = React.useState(activity.description);
  const [membersLimit, setMembersLimit] = React.useState(activity.members);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[900px] mx-auto">
      <div className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('settings')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; Official profile & administrative settings
          </p>
        </div>

        <VerifiedBadge size="sm" />
      </div>

      <form onSubmit={handleSubmit} className="rounded-[12px] border border-line bg-surface p-6 shadow-token space-y-5">
        <div className="space-y-1">
          <label className="text-xs font-semibold text-ink">Official Accreditation Reference</label>
          <Input
            value={activity.accreditationId}
            disabled
            className="h-10 text-xs bg-ivory font-mono text-ink-soft"
          />
          <div className="text-[11px] text-ink-soft">
            Issued by University Youth Care administration. Non-editable.
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-ink">Student Activity Name</label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-10 text-xs bg-surface border-line"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-ink">Official Description & Mission</label>
          <textarea
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-[8px] border border-line bg-surface text-xs text-ink leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-semibold text-ink">Authorized Active Member Capacity</label>
          <Input
            type="number"
            value={membersLimit}
            onChange={(e) => setMembersLimit(Number(e.target.value))}
            className="h-10 text-xs bg-surface border-line font-mono tabular-nums"
            required
          />
        </div>

        <div className="pt-3 border-t border-line flex items-center justify-between">
          {saved ? (
            <span className="text-xs text-[var(--success)] font-semibold flex items-center gap-1">
              <Check className="size-4 stroke-[1.5]" />
              Settings updated successfully
            </span>
          ) : (
            <div />
          )}

          <Button type="submit" variant="default" className="min-h-[44px]">
            Save Settings
          </Button>
        </div>
      </form>
    </div>
  );
}
