import * as React from 'react';
import { cn } from '@/lib/utils';

export type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('animate-pulse rounded-[8px] bg-line/60', className)}
      {...props}
    />
  );
}

/**
 * Stat Tile Skeleton Loader
 */
export function StatTileSkeleton() {
  return (
    <div className="rounded-[12px] border border-line bg-surface p-5 shadow-token space-y-4">
      <div className="flex items-center justify-between">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="size-5 rounded-full" />
      </div>
      <Skeleton className="h-8 w-32" />
      <div className="flex items-center justify-between pt-2 border-t border-line/60">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-6 w-20" />
      </div>
    </div>
  );
}

/**
 * Table Skeleton Loader
 */
export function TableSkeleton({ rows = 5, cols = 4 }: { rows?: number; cols?: number }) {
  return (
    <div className="rounded-[12px] border border-line bg-surface overflow-hidden shadow-token">
      <div className="p-4 border-b border-line flex justify-between gap-4">
        <Skeleton className="h-10 w-64" />
        <div className="flex gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
      </div>
      <div className="p-4 space-y-3">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex gap-4 py-2 border-b border-line/40 last:border-b-0">
            {Array.from({ length: cols }).map((_, c) => (
              <Skeleton key={c} className="h-5 flex-1" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Card Skeleton Loader
 */
export function CardSkeleton() {
  return (
    <div className="rounded-[14px] border border-line bg-surface p-6 shadow-token space-y-4">
      <div className="flex justify-between items-center">
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-4 w-16" />
      </div>
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="pt-4 border-t border-line flex justify-between items-center">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-28 rounded-[8px]" />
      </div>
    </div>
  );
}
