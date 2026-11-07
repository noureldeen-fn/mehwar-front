'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { UNIVERSITIES } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DatePicker } from '@/components/ui/date-picker';
import {
  ShieldAlert,
  CheckCircle2,
  Lock,
  Compass,
  Calendar,
  Sparkles,
} from 'lucide-react';

export function OnboardingFlow() {
  const t = useTranslations('onboarding');
  const router = useRouter();

  // Basic Profile Fields
  const [fullName, setFullName] = React.useState('');
  const [university, setUniversity] = React.useState('cairo-university');
  const [faculty, setFaculty] = React.useState('');
  const [dob, setDob] = React.useState<Date | null>(new Date('2005-09-15')); // Default 21 years old
  const [consentTerms, setConsentTerms] = React.useState(false);

  // Under-18 Guardian Fields
  const [guardianName, setGuardianName] = React.useState('');
  const [guardianEmail, setGuardianEmail] = React.useState('');

  // AI Matching Toggle (Only enabled if >= 18)
  const [aiMatchingEnabled, setAiMatchingEnabled] = React.useState(true);

  // State & Confirmation
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isCompleted, setIsCompleted] = React.useState(false);

  // Age calculation helper
  const calculatedAge = React.useMemo(() => {
    if (!dob) return 20;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
      age -= 1;
    }
    return age;
  }, [dob]);

  const isUnder18 = calculatedAge < 18;
  const effectiveAiMatching = isUnder18 ? false : aiMatchingEnabled;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !consentTerms) return;
    if (isUnder18 && (!guardianName || !guardianEmail)) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCompleted(true);
    }, 700);
  };

  return (
    <div className="w-full max-w-xl mx-auto p-6 sm:p-8 rounded-[16px] border border-line bg-surface shadow-token text-start space-y-6">
      <div className="space-y-1.5 pb-2 border-b border-line">
        <h1 className="font-display text-2xl font-semibold text-ink">
          {t('title')}
        </h1>
        <p className="text-xs text-ink-soft leading-relaxed">
          {t('subtitle')}
        </p>
      </div>

      {isCompleted ? (
        <div className="py-8 text-center space-y-4">
          <div className="size-14 rounded-full bg-[var(--success)]/10 text-[var(--success)] flex items-center justify-center mx-auto">
            <CheckCircle2 className="size-7" strokeWidth={1.5} />
          </div>

          <h3 className="font-display text-xl font-semibold text-ink">
            {t('onboardingCompleteTitle')}
          </h3>

          {isUnder18 && (
            <div className="p-3.5 rounded-[10px] bg-ivory border border-line text-xs text-ink-soft max-w-md mx-auto leading-relaxed">
              <span className="font-semibold text-ink block mb-0.5">
                {t('under18WarningTitle')}
              </span>
              <span>{t('guardianNotice')}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <Button
              variant="default"
              size="lg"
              onClick={() => router.push('/map')}
              className="gap-2"
            >
              <Compass className="size-4" strokeWidth={1.5} />
              <span>{t('goToMap')}</span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push('/explore')}
              className="gap-2"
            >
              <Calendar className="size-4" strokeWidth={1.5} />
              <span>{t('goToExplore')}</span>
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Full Legal Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink-soft block">
              {t('fullNameLabel')}
            </label>
            <Input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={t('fullNamePlaceholder')}
            />
          </div>

          {/* Enrolled University */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink-soft block">
              {t('universityLabel')}
            </label>
            <select
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
              className="h-11 min-h-[44px] w-full rounded-[10px] border border-line bg-surface ps-3.5 pe-8 py-2 text-xs font-medium text-ink shadow-token focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer text-start"
            >
              {UNIVERSITIES.map((u) => (
                <option key={u.slug} value={u.slug}>
                  {u.nameAr}
                </option>
              ))}
            </select>
          </div>

          {/* Faculty or Department */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-ink-soft block">
              {t('facultyLabel')}
            </label>
            <Input
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
              placeholder={t('facultyPlaceholder')}
            />
          </div>

          {/* Date of Birth Picker */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-ink-soft block">
                {t('dobLabel')}
              </label>
              <span className="text-[11px] font-semibold text-ink tabular-nums">
                العمر المحسوب: {calculatedAge} عامًا
              </span>
            </div>
            <DatePicker value={dob} onChange={setDob} />
            <div className="flex gap-2 pt-1 text-[11px]">
              <button
                type="button"
                onClick={() => setDob(new Date('2009-03-12'))}
                className="text-primary hover:underline"
              >
                (تجربة: تحديد سن 17 عامًا لفحص موافقة الولي)
              </button>
              <span>&middot;</span>
              <button
                type="button"
                onClick={() => setDob(new Date('2004-05-20'))}
                className="text-ink-soft hover:underline"
              >
                (إعادة تعيين إلى 22 عامًا)
              </button>
            </div>
          </div>

          {/* UNDER-18 GUARDIAN CONSENT SECTION */}
          {isUnder18 && (
            <div className="p-4 sm:p-5 rounded-[12px] bg-[var(--danger)]/5 border border-[var(--danger)]/30 space-y-4 animate-in fade-in-80">
              <div className="flex items-start gap-3 text-[var(--danger)]">
                <ShieldAlert className="size-5 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <h4 className="font-semibold text-xs sm:text-sm">
                    {t('under18WarningTitle')}
                  </h4>
                  <p className="text-xs leading-relaxed text-ink-soft">
                    {t('under18WarningDesc')}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[var(--danger)]/20">
                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-ink-soft block">
                    {t('guardianNameLabel')}
                  </label>
                  <Input
                    required={isUnder18}
                    value={guardianName}
                    onChange={(e) => setGuardianName(e.target.value)}
                    placeholder={t('guardianNamePlaceholder')}
                    className="h-10 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-medium text-ink-soft block">
                    {t('guardianEmailLabel')}
                  </label>
                  <Input
                    type="email"
                    required={isUnder18}
                    value={guardianEmail}
                    onChange={(e) => setGuardianEmail(e.target.value)}
                    placeholder={t('guardianEmailPlaceholder')}
                    className="h-10 text-xs"
                  />
                </div>
              </div>

              <p className="text-[11px] text-ink-soft">
                {t('guardianNotice')}
              </p>
            </div>
          )}

          {/* AI Matching Feature Setting */}
          <div className="p-3.5 rounded-[10px] bg-ivory border border-line space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {isUnder18 ? (
                  <Lock className="size-4 text-[var(--danger)]" strokeWidth={1.5} />
                ) : (
                  <Sparkles className="size-4 text-primary" strokeWidth={1.5} />
                )}
                <span className="text-xs font-semibold text-ink">
                  الترشيح الذكي للأنشطة والمسابقات
                </span>
              </div>

              <input
                type="checkbox"
                disabled={isUnder18}
                checked={effectiveAiMatching}
                onChange={(e) => setAiMatchingEnabled(e.target.checked)}
                className="rounded border-line text-primary focus:ring-primary disabled:opacity-50 cursor-pointer"
              />
            </div>

            {isUnder18 ? (
              <p className="text-[11px] text-[var(--danger)] font-medium">
                {t('aiMatchingDisabledNotice')}
              </p>
            ) : (
              <p className="text-[11px] text-ink-soft">
                تخصيص الفعاليات والفرص المقترحة استنادا إلى تخصصك الأكاديمي
              </p>
            )}
          </div>

          {/* Terms & Data Consent */}
          <div className="pt-2">
            <label className="flex items-start gap-2.5 text-xs text-ink cursor-pointer select-none">
              <input
                type="checkbox"
                required
                checked={consentTerms}
                onChange={(e) => setConsentTerms(e.target.checked)}
                className="mt-0.5 rounded border-line text-primary focus:ring-primary"
              />
              <span className="leading-relaxed font-medium">
                {t('consentTerms')}
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button
              type="submit"
              variant="default"
              size="lg"
              disabled={isSubmitting || !consentTerms}
              className="w-full h-11"
            >
              <span>{isSubmitting ? t('submitting') : t('submitProfile')}</span>
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
