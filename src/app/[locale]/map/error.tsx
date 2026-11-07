'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';

export default function MapError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('error');

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 bg-ivory">
      <div className="size-12 rounded-full bg-[var(--danger)]/10 text-[var(--danger)] flex items-center justify-center mb-4">
        <AlertCircle className="size-6" strokeWidth={1.5} />
      </div>

      <h2 className="font-display text-xl font-semibold text-ink mb-2">
        {t('title')}
      </h2>

      <p className="text-sm text-ink-soft max-w-md mb-6 leading-relaxed">
        {t('description')}
      </p>

      <Button variant="default" size="default" onClick={reset}>
        {t('retryButton')}
      </Button>
    </div>
  );
}
