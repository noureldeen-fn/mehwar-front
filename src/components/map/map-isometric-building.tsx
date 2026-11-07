'use client';

import * as React from 'react';
import { BuildingPlacement } from '@/lib/data';
import { cn } from '@/lib/utils';

export interface MapIsometricBuildingProps {
  placement: BuildingPlacement;
  isSelected?: boolean;
  onClick?: () => void;
}

/**
 * Isometric Flat-Color Building (1px outlines max)
 * 
 * Strict enterprise rules:
 * 1. Height based on member count (small / medium / tall).
 * 2. Lit windows if events in next 14 days (warm amber/accent-bright #E4572E).
 * 3. Roof flag if open recruitment (vermilion #C23B22).
 * 4. Brass plaque if verified (#B8893A).
 * 5. Faded building if inactive for 90+ days.
 * 6. Zero gradients, zero neon glows, 1px solid borders.
 */
export function MapIsometricBuilding({
  placement,
  isSelected = false,
  onClick,
}: MapIsometricBuildingProps) {
  const { heightTier, hasLitWindows, hasRoofFlag, hasBrassPlaque, isFaded } = placement;

  const heightConfig = {
    small: { height: 48, windowRows: 1, baseOffset: 12 },
    medium: { height: 68, windowRows: 2, baseOffset: 18 },
    tall: { height: 92, windowRows: 3, baseOffset: 24 },
  }[heightTier];

  const width = 64;
  const height = heightConfig.height;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group relative flex flex-col items-center cursor-pointer select-none transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-[6px]',
        isFaded && 'opacity-40 grayscale',
        isSelected && 'scale-110 z-30'
      )}
      style={{ width: `${width}px`, height: `${height + 20}px` }}
      aria-label={`${placement.activityNameAr} - ${placement.universityNameAr}`}
    >
      <svg
        width={width}
        height={height + 20}
        viewBox={`0 0 ${width} ${height + 20}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {/* Roof Flag (Vermilion #C23B22) for Open Recruitment */}
        {hasRoofFlag && (
          <g className="animate-bounce" style={{ animationDuration: '3s' }}>
            <line
              x1={width / 2}
              y1={14}
              x2={width / 2}
              y2={4}
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <polygon
              points={`${width / 2},4 ${width / 2 + 10},7 ${width / 2},10`}
              fill="var(--primary)"
              stroke="var(--primary)"
              strokeWidth="1"
            />
          </g>
        )}

        {/* Isometric Roof (Top Face) */}
        <polygon
          points={`${width / 2},14 ${width - 6},26 ${width / 2},38 6,26`}
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />

        {/* Isometric Left Wall */}
        <polygon
          points={`6,26 ${width / 2},38 ${width / 2},${height + 8} 6,${height - 4}`}
          fill="var(--ivory)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />

        {/* Isometric Right Wall */}
        <polygon
          points={`${width / 2},38 ${width - 6},26 ${width - 6},${height - 4} ${width / 2},${height + 8}`}
          fill="var(--surface)"
          stroke="var(--line)"
          strokeWidth="1.5"
        />

        {/* Windows on Left Wall */}
        {Array.from({ length: heightConfig.windowRows }).map((_, rIdx) => {
          const yOffset = 42 + rIdx * 16;
          const isLit = hasLitWindows;
          return (
            <g key={`win-left-${rIdx}`}>
              <polygon
                points={`14,${yOffset - 2} 24,${yOffset + 3} 24,${yOffset + 9} 14,${yOffset + 4}`}
                fill={isLit ? 'var(--accent-bright)' : 'var(--line)'}
                stroke="var(--line)"
                strokeWidth="1"
                opacity={isLit ? 0.9 : 0.6}
              />
            </g>
          );
        })}

        {/* Windows on Right Wall */}
        {Array.from({ length: heightConfig.windowRows }).map((_, rIdx) => {
          const yOffset = 42 + rIdx * 16;
          const isLit = hasLitWindows;
          return (
            <g key={`win-right-${rIdx}`}>
              <polygon
                points={`38,${yOffset + 3} 48,${yOffset - 2} 48,${yOffset + 4} 38,${yOffset + 9}`}
                fill={isLit ? 'var(--accent-bright)' : 'var(--line)'}
                stroke="var(--line)"
                strokeWidth="1"
                opacity={isLit ? 0.9 : 0.6}
              />
            </g>
          );
        })}

        {/* Brass Plaque on Front Entrance Facade (#B8893A) */}
        {hasBrassPlaque && (
          <g>
            <rect
              x={width / 2 - 4}
              y={height - 2}
              width="8"
              height="6"
              rx="1"
              fill="var(--brass)"
              stroke="var(--ink)"
              strokeWidth="0.75"
            />
          </g>
        )}

        {/* Selection Ring */}
        {isSelected && (
          <ellipse
            cx={width / 2}
            cy={height + 12}
            rx={width / 2 - 2}
            ry="8"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
        )}
      </svg>

      {/* Building Title Chip */}
      <div
        className={cn(
          'mt-1 px-1.5 py-0.5 rounded-[4px] border border-line bg-surface text-ink text-[10px] font-semibold max-w-[80px] truncate shadow-token transition-colors',
          isSelected && 'border-primary text-primary font-bold'
        )}
      >
        {placement.activityNameAr}
      </div>
    </button>
  );
}
