import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ActivityLoading() {
  return (
    <div className="py-6 space-y-8 animate-pulse">
      <Skeleton className="h-56 w-full rounded-[16px]" />
      <div className="-mt-16 mx-6 p-8 rounded-[16px] border border-line bg-surface space-y-6">
        <div className="flex gap-4 items-center">
          <Skeleton className="size-20 rounded-[12px]" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-32 rounded-full" />
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
        <div className="flex gap-4 border-b border-line pb-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
      <div className="p-8 rounded-[16px] border border-line bg-surface space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}
