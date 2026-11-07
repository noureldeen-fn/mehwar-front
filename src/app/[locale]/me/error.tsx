'use client';

import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function WorkspaceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations('error');

  React.useEffect(() => {
    // Log the error for internal diagnostics
    console.error('Workspace error boundary:', error);
  }, [error]);

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[16px] border border-line bg-surface p-6 md:p-8 text-center space-y-4 shadow-token">
        <div className="size-12 rounded-full border border-danger/20 bg-danger/10 text-danger flex items-center justify-center mx-auto">
          <AlertCircle className="size-6 stroke-[1.5]" />
        </div>
        <div className="space-y-1">
          <h2 className="font-display font-semibold text-ink text-xl">
            {t('title')}
          </h2>
          <p className="text-sm text-ink-soft">
            {t('description')}
          </p>
        </div>
        <div className="pt-2">
          <Button onClick={reset} variant="default" className="min-h-[44px]">
            <RefreshCw className="size-4 stroke-[1.5] me-2" />
            {t('retry')}
          </Button>
        </div>
      </div>
    </div>
  );
}
