import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminLoading() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-[1400px] mx-auto min-h-screen">
      <div className="flex items-center justify-between pb-4 border-b border-line">
        <div className="space-y-2">
          <Skeleton className="h-8 w-60 rounded-[8px]" />
          <Skeleton className="h-4 w-96 rounded-[6px]" />
        </div>
      </div>

      <div className="space-y-3">
        <Skeleton className="h-28 w-full rounded-[12px]" />
        <Skeleton className="h-28 w-full rounded-[12px]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Skeleton className="h-56 rounded-[12px]" />
        <Skeleton className="h-56 rounded-[12px]" />
      </div>
    </div>
  );
}
