import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ExploreLoading() {
  return (
    <div className="py-6 space-y-8 animate-pulse">
      <div className="space-y-2">
        <Skeleton className="h-9 w-64" />
        <Skeleton className="h-4 w-96" />
      </div>

      <div className="p-5 rounded-[16px] border border-line bg-surface space-y-4">
        <div className="flex gap-3">
          <Skeleton className="h-11 flex-1 rounded-[10px]" />
          <Skeleton className="h-11 w-56 rounded-[10px]" />
          <Skeleton className="h-11 w-48 rounded-[10px]" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="p-6 rounded-[16px] border border-line bg-surface space-y-4">
            <div className="flex justify-between">
              <Skeleton className="h-5 w-20 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-4 w-2/3" />
            <div className="pt-4 border-t border-line flex justify-between">
              <Skeleton className="h-7 w-20 rounded" />
              <Skeleton className="h-8 w-24 rounded-[8px]" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
