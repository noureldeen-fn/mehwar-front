'use client';

import * as React from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import QRCode from 'qrcode';
import {
  StudentProfile,
  VerifiedTimelineItem,
  SkillWithEvidence,
  VerifiedCertificate,
} from '@/lib/data';
import { VerifiedBrassBadge } from '@/components/ui/verified-badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import {
  Share2,
  FileDown,
  GraduationCap,
  Building2,
  Sparkles,
  Award,
  X,
  Copy,
  Check,
  CheckCheck,
  Printer,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface VerifiedProfileClientProps {
  profile: StudentProfile;
  timeline: VerifiedTimelineItem[];
  skills: SkillWithEvidence[];
  certificates: VerifiedCertificate[];
}

export function VerifiedProfileClient({
  profile,
  timeline,
  skills: initialSkills,
  certificates,
}: VerifiedProfileClientProps) {
  const t = useTranslations('verifiedProfile');
  const tCommon = useTranslations('common');
  const locale = useLocale();

  // Active Tab: 'timeline' | 'skills' | 'certificates'
  const [activeTab, setActiveTab] = React.useState<'timeline' | 'skills' | 'certificates'>('timeline');

  // Interactive Skills State (Accept / Reject Suggested Skills)
  const [skillsList, setSkillsList] = React.useState<SkillWithEvidence[]>(initialSkills);
  const [selectedSkillEvidence, setSelectedSkillEvidence] = React.useState<SkillWithEvidence | null>(null);

  // Modals state
  const [showShareModal, setShowShareModal] = React.useState(false);
  const [showCvModal, setShowCvModal] = React.useState(false);
  const [cvLocale, setCvLocale] = React.useState<'ar' | 'en'>(locale === 'ar' ? 'ar' : 'en');
  const [selectedCertModal, setSelectedCertModal] = React.useState<VerifiedCertificate | null>(null);

  // Privacy toggles
  const [isPublic, setIsPublic] = React.useState(true);
  const [showCredentials, setShowCredentials] = React.useState(true);
  const [copiedLink, setCopiedLink] = React.useState(false);

  // QR Code URL Data
  const [profileQrUri, setProfileQrUri] = React.useState<string>('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/${locale}/p/${profile.handle}`;
      QRCode.toDataURL(url, {
        margin: 1,
        width: 180,
        color: {
          dark: '#121826',
          light: '#FFFDF9',
        },
      })
        .then((dataUri) => setProfileQrUri(dataUri))
        .catch((err) => console.error('Failed to generate profile QR:', err));
    }
  }, [profile.handle, locale]);

  // Skill acceptance / rejection handlers
  const handleAcceptSkill = (skillId: string) => {
    setSkillsList((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, status: 'accepted' } : s))
    );
  };

  const handleRejectSkill = (skillId: string) => {
    setSkillsList((prev) =>
      prev.map((s) => (s.id === skillId ? { ...s, status: 'rejected' } : s))
    );
  };

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/${locale}/p/${profile.handle}`;
      navigator.clipboard.writeText(url).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      });
    }
  };

  const acceptedSkills = skillsList.filter((s) => s.status === 'accepted');
  const suggestedSkills = skillsList.filter((s) => s.status === 'pending_suggestion');

  return (
    <div className="min-h-screen bg-ivory pb-24 md:pb-20">
      {/* Editorial Profile Header (Read.cv / LinkedIn High-Trust Style) */}
      <header className="border-b border-line bg-surface pt-10 pb-8 ps-4 pe-4 md:ps-8 md:pe-8">
        <div className="max-w-[900px] mx-auto space-y-6">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="size-20 md:size-24 rounded-full border border-line bg-ivory flex items-center justify-center font-display text-3xl font-semibold text-primary shrink-0 select-none shadow-token">
                {profile.name.charAt(0)}
              </div>
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-display text-2xl md:text-3xl font-semibold text-ink" dir="auto">
                    {profile.name}
                  </h1>
                  <VerifiedBrassBadge />
                </div>
                <p className="text-sm md:text-base text-ink-soft max-w-xl">
                  {profile.headline}
                </p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft pt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="size-3.5 stroke-[1.5]" />
                    {profile.faculty}, {profile.university}
                  </span>
                  <span>&bull;</span>
                  <span className="tabular-nums font-mono">
                    Class of {profile.graduationYear}
                  </span>
                  {showCredentials && (
                    <>
                      <span>&bull;</span>
                      <span className="font-mono tabular-nums text-brass">
                        {profile.verificationId}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Profile Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowShareModal(true)}
                className="h-10 min-h-[44px]"
              >
                <Share2 className="size-4 stroke-[1.5] me-1.5" />
                {t('share')}
              </Button>
              <Button
                type="button"
                variant="default"
                size="sm"
                onClick={() => setShowCvModal(true)}
                className="h-10 min-h-[44px]"
              >
                <FileDown className="size-4 stroke-[1.5] me-1.5" />
                {t('exportCv')}
              </Button>
            </div>
          </div>

          {/* Bio / Professional Summary */}
          <div className="pt-2 text-sm text-ink-soft leading-relaxed border-t border-line/60">
            <p dir="auto">{profile.bio}</p>
          </div>

          {/* Navigation Tabs (Timeline, Skills, Certificates) */}
          <div className="flex items-center border-b border-line pt-4 gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab('timeline')}
              className={cn(
                'pb-3 border-b-2 transition-colors duration-150 cursor-pointer min-h-[44px] flex items-center',
                activeTab === 'timeline'
                  ? 'border-primary text-ink font-semibold'
                  : 'border-transparent text-ink-soft hover:text-ink'
              )}
            >
              {t('tabs.timeline')}
              <span className="ms-1.5 px-2 py-0.5 rounded-full text-xs bg-ivory text-ink font-mono tabular-nums border border-line">
                {timeline.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('skills')}
              className={cn(
                'pb-3 border-b-2 transition-colors duration-150 cursor-pointer min-h-[44px] flex items-center',
                activeTab === 'skills'
                  ? 'border-primary text-ink font-semibold'
                  : 'border-transparent text-ink-soft hover:text-ink'
              )}
            >
              {t('tabs.skills')}
              <span className="ms-1.5 px-2 py-0.5 rounded-full text-xs bg-ivory text-ink font-mono tabular-nums border border-line">
                {acceptedSkills.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('certificates')}
              className={cn(
                'pb-3 border-b-2 transition-colors duration-150 cursor-pointer min-h-[44px] flex items-center',
                activeTab === 'certificates'
                  ? 'border-primary text-ink font-semibold'
                  : 'border-transparent text-ink-soft hover:text-ink'
              )}
            >
              {t('tabs.certificates')}
              <span className="ms-1.5 px-2 py-0.5 rounded-full text-xs bg-ivory text-ink font-mono tabular-nums border border-line">
                {certificates.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Tab Panels */}
      <main className="max-w-[900px] mx-auto ps-4 pe-4 md:ps-8 md:pe-8 pt-8">
        {/* TAB 1: VERIFIED TIMELINE */}
        {activeTab === 'timeline' && (
          <section aria-labelledby="timeline-heading" className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2">
              <div>
                <h2 id="timeline-heading" className="font-display text-xl font-semibold text-ink">
                  {t('timeline.title')}
                </h2>
                <p className="text-xs text-ink-soft">
                  {t('timeline.subtitle')}
                </p>
              </div>
            </div>

            {timeline.length === 0 ? (
              <EmptyState
                title={t('timeline.emptyTitle')}
                description={t('timeline.emptyDesc')}
              />
            ) : (
              <div className="relative border-s-2 border-line ms-3 md:ms-4 ps-6 md:ps-8 space-y-8">
                {timeline.map((item) => (
                  <article
                    key={item.id}
                    className="relative group rounded-[12px] border border-line bg-surface p-5 md:p-6 shadow-token transition-colors duration-150 hover:border-ink-soft/40"
                  >
                    {/* Timeline Node Icon Pin */}
                    <div className="absolute -start-[35px] md:-start-[43px] top-5 size-5 rounded-full border-2 border-surface bg-primary ring-4 ring-ivory shrink-0" />

                    <div className="space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-ink text-base md:text-lg">
                            {item.title}
                          </h3>
                          <VerifiedBrassBadge />
                        </div>
                        <span className="text-xs font-mono tabular-nums text-ink-soft shrink-0">
                          {item.date}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                        <Link
                          href={`/a/${item.activitySlug}`}
                          className="hover:text-primary transition-colors inline-flex items-center gap-1 font-medium text-ink"
                        >
                          <Building2 className="size-3.5 stroke-[1.5]" />
                          {item.activityName}
                        </Link>
                        {showCredentials && (
                          <>
                            <span>&bull;</span>
                            <span className="font-mono tabular-nums text-brass">
                              {item.verificationId}
                            </span>
                          </>
                        )}
                      </div>

                      <p className="text-xs md:text-sm text-ink-soft leading-relaxed" dir="auto">
                        {item.description}
                      </p>

                      {/* Associated Skills Badges */}
                      <div className="pt-2 flex flex-wrap items-center gap-1.5">
                        {item.associatedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded-[6px] text-[11px] bg-ivory text-ink font-medium border border-line"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Verification Authority Footer */}
                      <div className="pt-2 border-t border-line/60 text-[11px] text-ink-soft flex items-center justify-between">
                        <span>
                          {t('timeline.verifiedBy')}: <strong className="text-ink font-medium">{item.verifiedBy}</strong>
                        </span>
                        <Link
                          href={`/a/${item.activitySlug}`}
                          className="hover:text-primary transition-colors inline-flex items-center gap-1"
                        >
                          {t('timeline.viewActivity')}
                          <ChevronRight className="size-3 stroke-[1.5] rtl:rotate-180" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* TAB 2: SKILLS WITH EVIDENCE */}
        {activeTab === 'skills' && (
          <section aria-labelledby="skills-heading" className="space-y-8">
            {/* Accepted Verified Skills */}
            <div className="space-y-4">
              <div>
                <h2 id="skills-heading" className="font-display text-xl font-semibold text-ink">
                  {t('skills.title')}
                </h2>
                <p className="text-xs text-ink-soft">
                  {t('skills.subtitle')}
                </p>
              </div>

              {acceptedSkills.length === 0 ? (
                <EmptyState
                  title={t('skills.noSkillsTitle')}
                  description={t('skills.noSkillsDesc')}
                />
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {acceptedSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="rounded-[10px] border border-line bg-surface p-4 shadow-token flex flex-col justify-between gap-3 hover:border-ink-soft/40 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-semibold text-ink text-sm md:text-base">
                            {skill.name}
                          </div>
                          <div className="text-xs text-ink-soft font-mono tabular-nums mt-0.5">
                            {t('skills.verifiedEvidence', { count: skill.evidenceCount })}
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20 shrink-0">
                          <Check className="size-3 stroke-[1.5]" />
                          {t('skills.acceptedBadge')}
                        </span>
                      </div>

                      <div className="pt-2 border-t border-line flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => setSelectedSkillEvidence(skill)}
                          className="text-xs text-primary hover:underline inline-flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <Eye className="size-3.5 stroke-[1.5]" />
                          {t('skills.viewEvidence')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Suggested Skills from Recent Activity (Owner Review Interface) */}
            {suggestedSkills.length > 0 && (
              <div className="rounded-[12px] border border-line bg-ivory/50 p-5 md:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="size-5 text-primary stroke-[1.5] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-semibold text-ink text-base">
                      {t('skills.suggestedSectionTitle')}
                    </h3>
                    <p className="text-xs text-ink-soft mt-0.5 leading-relaxed">
                      {t('skills.suggestedSectionDesc')}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  {suggestedSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="rounded-[10px] border border-line bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div>
                        <div className="font-medium text-ink text-sm">
                          {skill.name}
                        </div>
                        <div className="text-xs text-ink-soft mt-0.5">
                          {t('skills.verifiedEvidence', { count: skill.evidenceCount })}: {skill.evidenceList[0]?.title}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRejectSkill(skill.id)}
                          className="text-xs text-ink-soft min-h-[44px]"
                        >
                          {t('skills.reject')}
                        </Button>
                        <Button
                          type="button"
                          variant="default"
                          size="sm"
                          onClick={() => handleAcceptSkill(skill.id)}
                          className="text-xs min-h-[44px]"
                        >
                          <Check className="size-3.5 stroke-[1.5] me-1" />
                          {t('skills.accept')}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* TAB 3: CERTIFICATES & ACHIEVEMENTS */}
        {activeTab === 'certificates' && (
          <section aria-labelledby="certs-heading" className="space-y-6">
            <div>
              <h2 id="certs-heading" className="font-display text-xl font-semibold text-ink">
                {t('certificates.title')}
              </h2>
              <p className="text-xs text-ink-soft">
                {t('certificates.subtitle')}
              </p>
            </div>

            {certificates.length === 0 ? (
              <EmptyState
                title={t('certificates.noCertificatesTitle')}
                description={t('certificates.noCertificatesDesc')}
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-[12px] border border-line bg-surface p-5 shadow-token flex flex-col justify-between space-y-4 hover:border-ink-soft/40 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2 py-0.5 rounded-full bg-ivory text-brass border border-line">
                          <Award className="size-3 stroke-[1.5]" />
                          {cert.credentialId}
                        </span>
                        <VerifiedBrassBadge />
                      </div>

                      <h3 className="font-semibold text-ink text-base">
                        {cert.title}
                      </h3>

                      <p className="text-xs text-ink-soft">
                        {t('certificates.issuedBy')}: <strong className="text-ink font-medium">{cert.issuer}</strong>
                      </p>

                      <div className="space-y-1 text-xs text-ink-soft pt-1 font-mono tabular-nums">
                        <div>{t('certificates.issueDate')}: {cert.issueDate}</div>
                        {cert.gradeOrRole && (
                          <div className="text-primary font-medium">{cert.gradeOrRole}</div>
                        )}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-line flex items-center justify-between gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedCertModal(cert)}
                        className="w-full min-h-[44px]"
                      >
                        <Printer className="size-4 stroke-[1.5] me-1.5" />
                        {t('certificates.download')}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      {/* MODAL 1: SHARE & PRIVACY CONTROLS */}
      {showShareModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-5 relative">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 id="share-modal-title" className="font-display font-semibold text-ink text-lg">
                {t('privacyModal.title')}
              </h3>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <p className="text-xs text-ink-soft">
              {t('privacyModal.description')}
            </p>

            {/* Privacy Toggles */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between p-3 rounded-[10px] border border-line bg-ivory/50">
                <div>
                  <div className="text-sm font-medium text-ink">
                    {t('privacyModal.publicVisibility')}
                  </div>
                  <div className="text-xs text-ink-soft mt-0.5">
                    {t('privacyModal.publicVisibilityDesc')}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="size-4 accent-primary cursor-pointer shrink-0"
                />
              </div>

              <div className="flex items-center justify-between p-3 rounded-[10px] border border-line bg-ivory/50">
                <div>
                  <div className="text-sm font-medium text-ink">
                    {t('privacyModal.showCredentials')}
                  </div>
                  <div className="text-xs text-ink-soft mt-0.5">
                    {t('privacyModal.showCredentialsDesc')}
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={showCredentials}
                  onChange={(e) => setShowCredentials(e.target.checked)}
                  className="size-4 accent-primary cursor-pointer shrink-0"
                />
              </div>
            </div>

            {/* Scannable Profile QR */}
            {profileQrUri && (
              <div className="p-4 rounded-[10px] border border-line bg-ivory/30 flex flex-col items-center text-center space-y-2">
                <div className="text-xs font-semibold text-ink">{t('privacyModal.qrTitle')}</div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profileQrUri}
                  alt="Profile QR"
                  className="size-36 rounded-[8px] border border-line bg-surface p-1"
                />
                <div className="text-[11px] text-ink-soft">
                  {t('privacyModal.qrDesc')}
                </div>
              </div>
            )}

            {/* Copy Link Button */}
            <div className="pt-2">
              <Button
                type="button"
                variant="default"
                onClick={handleCopyLink}
                className="w-full min-h-[44px]"
              >
                {copiedLink ? (
                  <>
                    <CheckCheck className="size-4 stroke-[1.5] me-1.5" />
                    {t('privacyModal.linkCopied')}
                  </>
                ) : (
                  <>
                    <Copy className="size-4 stroke-[1.5] me-1.5" />
                    {t('privacyModal.copyLink')}
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: BILINGUAL ATS-FRIENDLY CV EXPORT */}
      {showCvModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 overflow-y-auto"
        >
          <div className="w-full max-w-3xl my-8 rounded-[16px] border border-line bg-surface p-6 md:p-8 shadow-token space-y-6 relative max-h-[90vh] overflow-y-auto">
            {/* Modal Controls Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
              <div>
                <h3 id="cv-modal-title" className="font-display font-semibold text-ink text-lg md:text-xl">
                  {t('cvModal.title')}
                </h3>
                <p className="text-xs text-ink-soft mt-0.5">
                  {t('cvModal.description')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Locale Toggle for CV */}
                <div className="inline-flex rounded-[8px] border border-line bg-ivory p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setCvLocale('ar')}
                    className={cn(
                      'px-2.5 py-1 rounded-[6px] transition-colors',
                      cvLocale === 'ar' ? 'bg-surface font-semibold text-ink shadow-sm' : 'text-ink-soft'
                    )}
                  >
                    العربية
                  </button>
                  <button
                    type="button"
                    onClick={() => setCvLocale('en')}
                    className={cn(
                      'px-2.5 py-1 rounded-[6px] transition-colors',
                      cvLocale === 'en' ? 'bg-surface font-semibold text-ink shadow-sm' : 'text-ink-soft'
                    )}
                  >
                    English
                  </button>
                </div>

                <Button
                  type="button"
                  variant="default"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-9 min-h-[44px]"
                >
                  <Printer className="size-4 stroke-[1.5] me-1.5" />
                  {t('cvModal.printAction')}
                </Button>

                <button
                  type="button"
                  onClick={() => setShowCvModal(false)}
                  className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center"
                  aria-label="Close"
                >
                  <X className="size-4 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* ATS CV DOCUMENT PREVIEW (PRINTABLE CONTAINER) */}
            <div
              id="mehwar-ats-cv"
              dir={cvLocale === 'ar' ? 'rtl' : 'ltr'}
              className="rounded-[10px] border border-line bg-surface p-8 space-y-6 text-ink font-sans leading-normal print:border-0 print:p-0"
            >
              {/* Official Verified Watermark Banner */}
              <div className="pb-3 border-b-2 border-primary text-xs font-mono text-primary flex items-center justify-between">
                <span>{t('cvModal.verifiedWatermark')}</span>
                <span className="tabular-nums font-mono">{profile.verificationId}</span>
              </div>

              {/* CV Header */}
              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-ink">
                  {cvLocale === 'ar' ? profile.nameAr : profile.name}
                </h1>
                <div className="text-sm font-medium text-ink-soft">
                  {cvLocale === 'ar' ? profile.headlineAr : profile.headline}
                </div>
                <div className="text-xs text-ink-soft flex flex-wrap gap-x-4 gap-y-1 font-mono pt-1">
                  <span>{profile.email}</span>
                  <span>&bull;</span>
                  <span>{cvLocale === 'ar' ? profile.locationAr : profile.location}</span>
                  <span>&bull;</span>
                  <span>{profile.github}</span>
                </div>
              </div>

              {/* Summary */}
              <div className="space-y-1.5 pt-2 border-t border-line">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t('cvModal.summary')}
                </h2>
                <p className="text-xs text-ink-soft leading-relaxed">
                  {cvLocale === 'ar' ? profile.bioAr : profile.bio}
                </p>
              </div>

              {/* Education */}
              <div className="space-y-1.5 pt-2 border-t border-line">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t('cvModal.education')}
                </h2>
                <div className="flex items-baseline justify-between text-xs">
                  <div>
                    <strong className="text-ink">
                      {cvLocale === 'ar' ? profile.facultyAr : profile.faculty}
                    </strong>
                    <div className="text-ink-soft">
                      {cvLocale === 'ar' ? profile.universityAr : profile.university}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums text-ink-soft">
                    {t('graduation')} {profile.graduationYear}
                  </span>
                </div>
              </div>

              {/* Verified Experience */}
              <div className="space-y-3 pt-2 border-t border-line">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t('cvModal.verifiedExperience')}
                </h2>
                {timeline.map((item) => (
                  <div key={item.id} className="text-xs space-y-1">
                    <div className="flex items-baseline justify-between">
                      <strong className="text-ink">
                        {cvLocale === 'ar' ? item.titleAr : item.title}
                      </strong>
                      <span className="font-mono tabular-nums text-ink-soft">
                        {item.date}
                      </span>
                    </div>
                    <div className="text-ink-soft font-medium">
                      {cvLocale === 'ar' ? item.activityNameAr : item.activityName} &bull; {t('cvModal.credentialRef')}: {item.verificationId}
                    </div>
                    <p className="text-ink-soft leading-relaxed">
                      {cvLocale === 'ar' ? item.descriptionAr : item.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Validated Skills */}
              <div className="space-y-1.5 pt-2 border-t border-line">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t('cvModal.technicalSkills')}
                </h2>
                <div className="text-xs text-ink-soft leading-relaxed">
                  {acceptedSkills.map((s) => s.name).join(' &bull; ')}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-2 pt-2 border-t border-line">
                <h2 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {t('cvModal.certifications')}
                </h2>
                {certificates.map((cert) => (
                  <div key={cert.id} className="text-xs flex items-baseline justify-between">
                    <div>
                      <strong className="text-ink">
                        {cvLocale === 'ar' ? cert.titleAr : cert.title}
                      </strong>
                      <div className="text-ink-soft">
                        {cvLocale === 'ar' ? cert.issuerAr : cert.issuer} &bull; ID: {cert.credentialId}
                      </div>
                    </div>
                    <span className="font-mono tabular-nums text-ink-soft">
                      {cert.issueDate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: CERTIFICATE DIGITAL VIEWER */}
      {selectedCertModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-xl rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-6 relative">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 id="cert-viewer-title" className="font-display font-semibold text-ink text-lg">
                {t('certificates.download')}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedCertModal(null)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            {/* Formal Certificate Layout */}
            <div className="rounded-[12px] border-2 border-brass/50 bg-ivory/50 p-6 md:p-8 space-y-6 text-center shadow-token">
              <div className="flex items-center justify-center">
                <div className="size-12 rounded-full border border-brass bg-brass/10 text-brass flex items-center justify-center">
                  <Award className="size-6 stroke-[1.5]" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs uppercase font-mono tracking-widest text-brass">
                  Official Verification Certificate
                </div>
                <h4 className="font-display text-xl font-bold text-ink">
                  {selectedCertModal.title}
                </h4>
                <p className="text-xs text-ink-soft pt-1">
                  Presented to <strong className="text-ink">{profile.name}</strong>
                </p>
              </div>

              <div className="border-t border-b border-line py-3 text-xs space-y-1 text-ink-soft font-mono tabular-nums">
                <div>{t('certificates.issuedBy')}: {selectedCertModal.issuer}</div>
                <div>{t('certificates.credentialId')}: {selectedCertModal.credentialId}</div>
                <div>{t('certificates.issueDate')}: {selectedCertModal.issueDate}</div>
              </div>

              <div className="text-xs text-ink-soft italic">
                {selectedCertModal.signatureAuthority}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSelectedCertModal(null)}
                className="min-h-[44px]"
              >
                {tCommon('cancel')}
              </Button>
              <Button
                type="button"
                variant="default"
                onClick={() => window.print()}
                className="min-h-[44px]"
              >
                <Printer className="size-4 stroke-[1.5] me-1.5" />
                {t('certificates.download')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 4: SKILL EVIDENCE DETAILS */}
      {selectedSkillEvidence && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="skill-evidence-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40"
        >
          <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 shadow-token space-y-4 relative">
            <div className="flex items-center justify-between pb-2 border-b border-line">
              <h3 id="skill-evidence-title" className="font-display font-semibold text-ink text-lg">
                {t('skills.evidenceFor')}: {selectedSkillEvidence.name}
              </h3>
              <button
                type="button"
                onClick={() => setSelectedSkillEvidence(null)}
                className="size-8 rounded-[8px] text-ink-soft hover:text-ink hover:bg-ivory flex items-center justify-center"
                aria-label="Close"
              >
                <X className="size-4 stroke-[1.5]" />
              </button>
            </div>

            <div className="space-y-3 pt-2">
              {selectedSkillEvidence.evidenceList.map((ev, idx) => (
                <div
                  key={idx}
                  className="rounded-[8px] border border-line bg-ivory/50 p-3 text-xs space-y-1"
                >
                  <div className="font-semibold text-ink">{ev.title}</div>
                  <div className="text-ink-soft flex items-center justify-between">
                    <span>{ev.activityName}</span>
                    <span className="font-mono tabular-nums">{ev.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
