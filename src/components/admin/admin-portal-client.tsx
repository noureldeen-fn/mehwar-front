'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import {
  AdminVerificationItem,
  BuildingPlacement,
  MAP_PLACEMENTS,
} from '@/lib/data';
import {
  useAdminPortalQuery,
  useAdminVerificationMutation,
  useAdminFlagsMutation,
  useAdminPlacementMutation,
} from '@/lib/hooks/use-studio-queries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import {
  ShieldCheck,
  Sliders,
  CheckCircle2,
  XCircle,
  Cpu,
  MapPin,
  Check,
  X,
} from 'lucide-react';

interface AdminPortalClientProps {
  initialVerificationQueue: AdminVerificationItem[];
}

export function AdminPortalClient({
  initialVerificationQueue,
}: AdminPortalClientProps) {
  const t = useTranslations('adminPortal');
  const locale = useLocale();

  const { data: adminData } = useAdminPortalQuery();
  const verificationMutation = useAdminVerificationMutation();
  const flagsMutation = useAdminFlagsMutation();
  const placementMutation = useAdminPlacementMutation();

  const queue = adminData?.queue ?? initialVerificationQueue;
  const placements = adminData?.placements ?? MAP_PLACEMENTS;
  const flags = adminData?.flags ?? {
    liveScanner: true,
    aiMatching: true,
    directTransfers: false,
  };

  const [selectedPlacement, setSelectedPlacement] = React.useState<BuildingPlacement>(
    MAP_PLACEMENTS[0]
  );
  const [placementSaved, setPlacementSaved] = React.useState(false);

  const setFlags = (
    updater:
      | typeof flags
      | ((prev: typeof flags) => typeof flags)
  ) => {
    const next = typeof updater === 'function' ? updater(flags) : updater;
    flagsMutation.mutate(next);
  };

  const handleApproveVerification = (id: string) => {
    verificationMutation.mutate({ id, status: 'approved' });
  };

  const handleRejectVerification = (id: string) => {
    verificationMutation.mutate({ id, status: 'rejected' });
  };

  const handleSavePlacement = (e: React.FormEvent) => {
    e.preventDefault();
    placementMutation.mutate(selectedPlacement, {
      onSuccess: () => {
        setPlacementSaved(true);
        setTimeout(() => setPlacementSaved(false), 2000);
      },
    });
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-8 max-w-[1400px] mx-auto min-h-screen pb-20">
      {/* Platform Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line pb-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-xl md:text-2xl font-bold text-ink">
              {t('title')}
            </h1>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20">
              Root Authority
            </span>
          </div>
          <p className="text-xs md:text-sm text-ink-soft mt-0.5">
            {t('subtitle')}
          </p>
        </div>
      </div>

      {/* SECTION 1: VERIFICATION & ACCREDITATION QUEUE */}
      <section aria-labelledby="verification-heading" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-brass stroke-[1.5]" />
            <h2 id="verification-heading" className="font-display font-semibold text-ink text-base md:text-lg">
              {t('verificationQueue')}
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-ink-soft">
            {queue.filter((q) => q.status === 'pending').length} pending review
          </span>
        </div>

        <div className="space-y-3">
          {queue.map((item) => (
            <div
              key={item.id}
              className="rounded-[12px] border border-line bg-surface p-5 shadow-token flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-ink text-base">
                    {locale === 'ar' ? item.activityNameAr : item.activityName}
                  </h3>
                  {item.status === 'approved' && <VerifiedBadge size="sm" />}
                </div>

                <div className="text-xs text-ink-soft flex flex-wrap gap-x-3 gap-y-1 font-mono">
                  <span>{item.universityName}</span>
                  <span>&bull;</span>
                  <span>Ref: {item.accreditationRef}</span>
                  <span>&bull;</span>
                  <span>President: {item.applicantPresident}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.status === 'pending' ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => handleRejectVerification(item.id)}
                      className="text-xs text-danger min-h-[36px]"
                    >
                      <X className="size-3.5 stroke-[1.5] me-1" />
                      {t('rejectBtn')}
                    </Button>
                    <Button
                      type="button"
                      variant="default"
                      size="sm"
                      onClick={() => handleApproveVerification(item.id)}
                      className="text-xs min-h-[36px]"
                    >
                      <Check className="size-3.5 stroke-[1.5] me-1" />
                      {t('approveBtn')}
                    </Button>
                  </>
                ) : item.status === 'approved' ? (
                  <span className="text-xs font-semibold text-[var(--success)] flex items-center gap-1">
                    <CheckCircle2 className="size-4 stroke-[1.5]" />
                    Accredited & Plaque Granted
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-danger flex items-center gap-1">
                    <XCircle className="size-4 stroke-[1.5]" />
                    Declined
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: CAMPUS ISOMETRIC MAP PLACEMENT EDITOR */}
      <section aria-labelledby="map-editor-heading" className="space-y-4">
        <div className="flex items-center gap-2">
          <MapPin className="size-4 text-primary stroke-[1.5]" />
          <h2 id="map-editor-heading" className="font-display font-semibold text-ink text-base md:text-lg">
            {t('mapEditor')}
          </h2>
        </div>

        <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-ink">
              Select Activity Placement
            </label>
            <select
              value={selectedPlacement.id}
              onChange={(e) => {
                const found = placements.find((p) => p.id === e.target.value);
                if (found) setSelectedPlacement(found);
              }}
              className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
            >
              {placements.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.activityName} ({p.universityName})
                </option>
              ))}
            </select>

            <div className="p-3 rounded-[8px] bg-ivory/60 border border-line text-xs space-y-1">
              <div>Campus: <strong>{selectedPlacement.universityName}</strong></div>
              <div className="font-mono text-[11px] text-ink-soft">
                Coord: [{selectedPlacement.coordinates[0]}, {selectedPlacement.coordinates[1]}]
              </div>
            </div>
          </div>

          <form onSubmit={handleSavePlacement} className="md:col-span-2 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">
                  {t('buildingHeight')}
                </label>
                <select
                  value={selectedPlacement.heightTier}
                  onChange={(e) =>
                    setSelectedPlacement((prev) => ({
                      ...prev,
                      heightTier: e.target.value as 'small' | 'medium' | 'tall',
                    }))
                  }
                  className="w-full h-10 px-3 rounded-[8px] border border-line bg-surface text-xs text-ink"
                >
                  <option value="small">{t('smallTier')}</option>
                  <option value="medium">{t('mediumTier')}</option>
                  <option value="tall">{t('tallTier')}</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-ink">
                  Accreditation Plaque ID
                </label>
                <Input
                  value={selectedPlacement.accreditationId}
                  onChange={(e) =>
                    setSelectedPlacement((prev) => ({
                      ...prev,
                      accreditationId: e.target.value,
                    }))
                  }
                  className="h-10 text-xs bg-surface border-line font-mono"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {placementSaved ? (
                <span className="text-xs text-[var(--success)] font-semibold flex items-center gap-1">
                  <Check className="size-4 stroke-[1.5]" />
                  Coordinates & height tier updated
                </span>
              ) : (
                <div />
              )}
              <Button type="submit" variant="default" className="min-h-[40px] text-xs">
                {t('savePlacement')}
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* SECTION 3: SYSTEM CONTROLS, RECONCILIATION & AI SPEND CAP */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Feature Flags */}
        <section
          aria-labelledby="flags-heading"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-line">
            <Sliders className="size-4 text-primary stroke-[1.5]" />
            <h2 id="flags-heading" className="font-display font-semibold text-ink text-base">
              {t('featureFlags')}
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-[8px] border border-line bg-ivory/40">
              <div>
                <div className="font-semibold text-ink">{t('flagScanner')}</div>
                <div className="text-ink-soft text-[11px]">Enables live check-in engine across all university events</div>
              </div>
              <input
                type="checkbox"
                checked={flags.liveScanner}
                onChange={(e) => setFlags((prev) => ({ ...prev, liveScanner: e.target.checked }))}
                className="size-4 accent-primary cursor-pointer shrink-0"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-[8px] border border-line bg-ivory/40">
              <div>
                <div className="font-semibold text-ink">{t('flagAiMatching')}</div>
                <div className="text-ink-soft text-[11px]">Enables auto-suggested skills and candidate ranking (Adults only)</div>
              </div>
              <input
                type="checkbox"
                checked={flags.aiMatching}
                onChange={(e) => setFlags((prev) => ({ ...prev, aiMatching: e.target.checked }))}
                className="size-4 accent-primary cursor-pointer shrink-0"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-[8px] border border-line bg-ivory/40">
              <div>
                <div className="font-semibold text-ink">{t('flagDirectTransfers')}</div>
                <div className="text-ink-soft text-[11px]">Direct automated bank payouts (Restricted)</div>
              </div>
              <input
                type="checkbox"
                checked={flags.directTransfers}
                onChange={(e) => setFlags((prev) => ({ ...prev, directTransfers: e.target.checked }))}
                className="size-4 accent-primary cursor-pointer shrink-0"
              />
            </div>
          </div>
        </section>

        {/* Financial Reconciliation & AI Spend Cap Monitor */}
        <section
          aria-labelledby="audit-heading"
          className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-line">
            <Cpu className="size-4 text-primary stroke-[1.5]" />
            <h2 id="audit-heading" className="font-display font-semibold text-ink text-base">
              System Audit & Telemetry
            </h2>
          </div>

          <div className="space-y-4 text-xs">
            {/* Reconciliation Notice */}
            <div className="p-3.5 rounded-[8px] border border-[var(--success)]/30 bg-[var(--success)]/5 space-y-1">
              <div className="font-semibold text-[var(--success)] flex items-center gap-1.5">
                <CheckCircle2 className="size-4 stroke-[1.5]" />
                <span>{t('reconciliationAlerts')}</span>
              </div>
              <p className="text-[11px] text-ink-soft leading-relaxed">
                {t('alertsNone')}
              </p>
            </div>

            {/* AI Spend Cap Monitor */}
            <div className="p-3.5 rounded-[8px] border border-line bg-ivory/50 space-y-2">
              <div className="flex items-center justify-between font-semibold text-ink">
                <span>{t('aiSpendCap')}</span>
                <span className="font-mono text-primary tabular-nums">$142 / $500</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 rounded-full bg-surface border border-line overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '28.4%' }} />
              </div>

              <div className="text-[11px] text-ink-soft">
                {t('aiBudgetSpent', { spent: '$142', cap: '$500' })}. Platform rate-limits automatically if 95% threshold is reached.
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
