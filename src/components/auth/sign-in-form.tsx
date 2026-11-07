'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@/i18n/routing';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { BrandWordmark } from '@/components/layout/brand-wordmark';

export function SignInForm() {
  const t = useTranslations('auth');
  const router = useRouter();

  const [email, setEmail] = React.useState('');
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [magicLinkSent, setMagicLinkSent] = React.useState(false);

  const handleMagicLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setMagicLinkSent(true);
    }, 600);
  };

  const handleGoogleSignIn = () => {
    // Navigate to onboarding flow
    router.push('/onboarding');
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 sm:p-8 rounded-[16px] border border-line bg-surface shadow-token text-start space-y-6">
      <div className="text-center space-y-2">
        <div className="flex justify-center pb-2">
          <BrandWordmark />
        </div>
        <h1 className="font-display text-2xl font-semibold text-ink">
          {t('signInTitle')}
        </h1>
        <p className="text-xs text-ink-soft max-w-xs mx-auto leading-relaxed">
          {t('signInSubtitle')}
        </p>
      </div>

      {magicLinkSent ? (
        <div className="py-6 text-center space-y-4">
          <div className="size-12 rounded-full bg-[var(--success)]/10 text-[var(--success)] flex items-center justify-center mx-auto">
            <CheckCircle2 className="size-6" strokeWidth={1.5} />
          </div>
          <h3 className="font-semibold text-base text-ink">
            {t('magicLinkSentTitle')}
          </h3>
          <p className="text-xs text-ink-soft max-w-xs mx-auto leading-relaxed">
            {t('magicLinkSentDesc')}
          </p>
          <div className="pt-2">
            <Button
              variant="outline"
              size="default"
              onClick={() => router.push('/onboarding')}
              className="gap-2"
            >
              <span>المتابعة إلى إعداد الملف</span>
              <ArrowRight className="size-4 rtl:rotate-180" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Google OAuth Button */}
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleGoogleSignIn}
            className="w-full h-11 gap-3 font-medium bg-ivory/50 hover:bg-ivory"
          >
            {/* Google Vector Icon */}
            <svg className="size-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>{t('googleButton')}</span>
          </Button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-line" />
            <span className="absolute bg-surface px-3 text-[11px] text-ink-soft select-none">
              {t('orDivider')}
            </span>
          </div>

          {/* Email Magic Link Form */}
          <form onSubmit={handleMagicLinkSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-ink-soft block">
                {t('emailLabel')}
              </label>
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('emailPlaceholder')}
              />
            </div>

            <Button
              type="submit"
              variant="default"
              size="lg"
              disabled={isSubmitting}
              className="w-full h-11 gap-2"
            >
              <Mail className="size-4" strokeWidth={1.5} />
              <span>{isSubmitting ? t('sendingLink') : t('sendMagicLink')}</span>
            </Button>
          </form>

          <p className="text-[11px] text-ink-soft text-center leading-relaxed pt-2">
            {t('termsNotice')}
          </p>
        </div>
      )}
    </div>
  );
}
