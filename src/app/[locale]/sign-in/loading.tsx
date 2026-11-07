import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SignInLoading() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-10 px-4 animate-pulse">
      <div className="w-full max-w-md p-8 rounded-[16px] border border-line bg-surface space-y-6">
        <Skeleton className="h-8 w-32 mx-auto" />
        <Skeleton className="h-6 w-48 mx-auto" />
        <Skeleton className="h-11 w-full rounded-[10px]" />
        <Skeleton className="h-11 w-full rounded-[10px]" />
      </div>
    </div>
  );
}
