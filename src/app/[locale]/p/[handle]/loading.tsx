import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfileLoading() {
  return (
    <div className="min-h-screen bg-ivory pb-20">
      <div className="border-b border-line bg-surface py-10 ps-4 pe-4 md:ps-8 md:pe-8">
        <div className="max-w-[900px] mx-auto space-y-6">
          <div className="flex items-start gap-5">
            <Skeleton className="size-24 rounded-full shrink-0" />
            <div className="space-y-2 flex-1">
              <Skeleton className="h-8 w-60 rounded-[8px]" />
              <Skeleton className="h-4 w-96 rounded-[6px]" />
              <Skeleton className="h-3 w-48 rounded-[6px]" />
            </div>
          </div>
          <Skeleton className="h-16 w-full rounded-[8px]" />
          <div className="flex gap-4 pt-4 border-b border-line">
            <Skeleton className="h-8 w-28 rounded-[6px]" />
            <Skeleton className="h-8 w-28 rounded-[6px]" />
            <Skeleton className="h-8 w-28 rounded-[6px]" />
          </div>
        </div>
      </div>

      <div className="max-w-[900px] mx-auto ps-4 pe-4 md:ps-8 md:pe-8 pt-8 space-y-6">
        <Skeleton className="h-32 rounded-[12px]" />
        <Skeleton className="h-32 rounded-[12px]" />
        <Skeleton className="h-32 rounded-[12px]" />
      </div>
    </div>
  );
}
