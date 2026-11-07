'use client';

import * as React from 'react';
import { UniversityItem } from '@/lib/data';
import { GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CampusHeatMarkerProps {
  university: UniversityItem;
  isSelected?: boolean;
  onClick?: () => void;
}

/**
 * Campus Heat Marker (Zoomed Out Level)
 * 
 * Strict enterprise rules:
 * 1. Soft vermilion (#E4572E) heat glow indicating weekly activity volume.
 * 2. Real Egyptian coordinates.
 * 3. 1px solid border with clean typography.
 */
export function CampusHeatMarker({
  university,
  isSelected = false,
  onClick,
}: CampusHeatMarkerProps) {
  // Calculate relative glow size based on weeklyActivityVolume (50 - 100)
  const glowSize = Math.max(48, Math.min(84, university.weeklyActivityVolume));

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex flex-col items-center cursor-pointer select-none focus-visible:outline-none"
      aria-label={`${university.nameAr} - ${university.weeklyActivityVolume}% نشاط`}
    >
      {/* Soft Vermilion (#E4572E) Activity Heat Glow */}
      <div
        className="absolute rounded-full pointer-events-none transition-all duration-300 group-hover:scale-125"
        style={{
          width: `${glowSize}px`,
          height: `${glowSize}px`,
          top: `-${glowSize / 2 - 18}px`,
          backgroundColor: 'rgba(228, 87, 46, 0.16)',
          border: '1px solid rgba(228, 87, 46, 0.35)',
        }}
      />

      {/* Main Campus Pin Badge */}
      <div
        className={cn(
          'relative z-10 flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-line bg-surface shadow-token text-ink transition-transform group-hover:scale-105',
          isSelected && 'border-primary ring-2 ring-primary text-primary'
        )}
      >
        <div className="size-5 rounded-full bg-ivory flex items-center justify-center text-primary border border-line shrink-0">
          <GraduationCap className="size-3" strokeWidth={1.5} />
        </div>
        <span className="font-semibold text-xs whitespace-nowrap">
          {university.nameAr}
        </span>
        <span className="font-mono text-[10px] px-1.5 py-0.2 rounded-full bg-ivory text-ink-soft border border-line tabular-nums">
          {university.activeClubs}
        </span>
      </div>

      {/* Pin Tail Point */}
      <div className="size-2 bg-surface border-b border-e border-line rotate-45 -mt-1 z-10" />
    </button>
  );
}
