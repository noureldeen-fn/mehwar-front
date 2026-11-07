import * as React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function MapLoading() {
  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-ivory flex flex-col p-4 animate-pulse">
      <div className="max-w-4xl mx-auto w-full space-y-2 mb-4">
        <Skeleton className="h-12 w-full rounded-[12px]" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24 rounded-full" />
          <Skeleton className="h-8 w-28 rounded-full" />
          <Skeleton className="h-8 w-32 rounded-full" />
        </div>
      </div>
      <div className="flex-1 rounded-[16px] border border-line bg-surface/50" />
    </div>
  );
}
