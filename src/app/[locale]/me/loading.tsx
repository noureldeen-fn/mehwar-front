import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function WorkspaceLoading() {
  return (
    <div className="min-h-screen bg-ivory pb-20">
      <div className="border-b border-line bg-surface py-8 ps-4 pe-4 md:ps-8 md:pe-8">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="size-20 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-7 w-48 rounded-[8px]" />
              <Skeleton className="h-4 w-72 rounded-[6px]" />
              <Skeleton className="h-3 w-40 rounded-[6px]" />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4">
            <Skeleton className="h-20 rounded-[10px]" />
            <Skeleton className="h-20 rounded-[10px]" />
            <Skeleton className="h-20 rounded-[10px]" />
            <Skeleton className="h-20 rounded-[10px]" />
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto ps-4 pe-4 md:ps-8 md:pe-8 pt-8 space-y-8">
        <Skeleton className="h-44 w-full rounded-[12px]" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-56 rounded-[12px]" />
          <Skeleton className="h-56 rounded-[12px]" />
          <Skeleton className="h-56 rounded-[12px]" />
        </div>
      </div>
    </div>
  );
}
