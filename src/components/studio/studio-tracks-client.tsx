'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Organization, ActivityTrack } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Layers, Plus, Users, Clock, X, Check } from 'lucide-react';

interface StudioTracksClientProps {
  activity: Organization;
  initialTracks: ActivityTrack[];
}

export function StudioTracksClient({
  activity,
  initialTracks,
}: StudioTracksClientProps) {
  const t = useTranslations('studioNav');
  const locale = useLocale();

  const [tracksList, setTracksList] = React.useState<ActivityTrack[]>(initialTracks);
  const [showAddModal, setShowAddModal] = React.useState(false);
  const [newTrackName, setNewTrackName] = React.useState('');
  const [newTrackLead, setNewTrackLead] = React.useState('');
  const [newTrackDesc, setNewTrackDesc] = React.useState('');

  const handleAddTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTrackName || !newTrackLead) return;

    const newTrack: ActivityTrack = {
      id: `track-${tracksList.length + 1}`,
      name: newTrackName,
      nameAr: newTrackName,
      description: newTrackDesc,
      descriptionAr: newTrackDesc,
      lead: newTrackLead,
      leadAr: newTrackLead,
    };

    setTracksList((prev) => [newTrack, ...prev]);
    setShowAddModal(false);
    setNewTrackName('');
    setNewTrackLead('');
    setNewTrackDesc('');
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
            {t('tracks')}
          </h1>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {locale === 'ar' ? activity.nameAr : activity.name} &bull; Operational committees and specialized cohorts
          </p>
        </div>

        <Button
          type="button"
          variant="default"
          size="sm"
          onClick={() => setShowAddModal(true)}
          className="h-9 min-h-[36px]"
        >
          <Plus className="size-3.5 stroke-[1.5] me-1.5" />
          Add Track
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tracksList.map((track) => (
          <div
            key={track.id}
            className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-ivory text-ink border border-line flex items-center gap-1">
                  <Layers className="size-3 stroke-[1.5] text-primary" />
                  Active Track
                </span>
                <span className="text-xs font-mono text-ink-soft tabular-nums">
                  24 members
                </span>
              </div>

              <h2 className="font-semibold text-ink text-base">
                {locale === 'ar' ? track.nameAr : track.name}
              </h2>

              <p className="text-xs text-ink-soft leading-relaxed line-clamp-2">
                {locale === 'ar' ? track.descriptionAr : track.description}
              </p>

              <div className="pt-2 text-xs text-ink-soft space-y-1">
                <div>
                  Lead: <strong className="text-ink font-medium">{locale === 'ar' ? track.leadAr : track.lead}</strong>
                </div>
                <div className="flex items-center gap-1.5 font-mono tabular-nums">
                  <Clock className="size-3 stroke-[1.5]" />
                  <span>Weekly: Mondays 16:00</span>
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-line flex items-center justify-between">
              <Button asChild variant="outline" size="sm" className="w-full h-8 text-xs min-h-[36px]">
                <Link href={`/studio/${activity.slug}/members`}>
                  <Users className="size-3.5 stroke-[1.5] me-1.5" />
                  View Roster
                </Link>
              </Button>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 className="font-display font-semibold text-ink text-base">
                Create New Track
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <form onSubmit={handleAddTrack} className="space-y-4 pt-1">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Track Name</label>
                <Input
                  value={newTrackName}
                  onChange={(e) => setNewTrackName(e.target.value)}
                  placeholder="e.g. Mobile Engineering Track"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Track Lead</label>
                <Input
                  value={newTrackLead}
                  onChange={(e) => setNewTrackLead(e.target.value)}
                  placeholder="e.g. Nour El-Din Mahmoud"
                  className="h-10 text-xs bg-surface border-line"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">Description</label>
                <Input
                  value={newTrackDesc}
                  onChange={(e) => setNewTrackDesc(e.target.value)}
                  placeholder="Focus areas and learning syllabus..."
                  className="h-10 text-xs bg-surface border-line"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-line">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                  className="min-h-[40px] text-xs"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                  <Check className="size-3.5 stroke-[1.5] me-1.5" />
                  Save Track
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
