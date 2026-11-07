import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function EventLoading() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-6 animate-pulse">
      <Skeleton className="h-8 w-32" />
      <div className="p-10 rounded-[16px] border border-line bg-surface space-y-6">
        <div className="flex justify-between">
          <Skeleton className="h-6 w-32 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
        </div>
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-4 w-48" />
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-line">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
      <div className="p-8 rounded-[16px] border border-line bg-surface space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    </div>
  );
}
