import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function StudioLoading() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto">
      <div className="flex items-center justify-between pb-4 border-b border-line">
        <div className="space-y-2">
          <Skeleton className="h-7 w-64 rounded-[8px]" />
          <Skeleton className="h-4 w-96 rounded-[6px]" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-9 w-28 rounded-[8px]" />
          <Skeleton className="h-9 w-28 rounded-[8px]" />
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <Skeleton className="h-24 rounded-[10px]" />
        <Skeleton className="h-24 rounded-[10px]" />
        <Skeleton className="h-24 rounded-[10px]" />
        <Skeleton className="h-24 rounded-[10px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Skeleton className="h-64 rounded-[12px]" />
        <Skeleton className="h-64 rounded-[12px]" />
      </div>
    </div>
  );
}
