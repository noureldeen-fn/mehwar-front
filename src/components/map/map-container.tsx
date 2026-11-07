'use client';

import * as React from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useTranslations } from 'next-intl';
import {
  UNIVERSITIES,
  MAP_PLACEMENTS,
  BuildingPlacement,
  UniversityItem,
} from '@/lib/data';
import { MapDetailsCard } from './map-details-card';
import { MapListView } from './map-list-view';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Compass,
  Search,
  List,
  Map as MapIcon,
  Plus,
  Minus,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Calendar,
  AlertCircle,
  HelpCircle,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Egypt Center Coordinates (Cairo)
const DEFAULT_CENTER: [number, number] = [31.2357, 30.0444];
const DEFAULT_ZOOM = 11;

/**
 * Mehwar Custom Map Style Specification
 * Strict Palette:
 * - Land: Ivory (#F6F2EA)
 * - Water: Nile-teal (#0F6E66)
 * - Line roads: Soft line (#E3DDD1)
 * - Zero third-party clutter
 */
const MEHWAR_MAP_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: 'Mehwar Palette',
  sources: {
    // Nile River & Coastal GeoJSON
    nileWater: {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: [
          // Simplified Nile River & Delta path
          {
            type: 'Feature',
            properties: { name: 'Nile River' },
            geometry: {
              type: 'LineString',
              coordinates: [
                [32.8998, 24.0889], // Aswan
                [32.6396, 25.6872], // Luxor
                [32.7181, 26.1551], // Qena
                [31.1856, 27.1783], // Assiut
                [30.7503, 28.1099], // Minya
                [31.0988, 29.0744], // Beni Suef
                [31.2357, 30.0444], // Cairo
                [31.1833, 30.1833], // Delta split
              ],
            },
          },
          // Damietta Branch
          {
            type: 'Feature',
            properties: { name: 'Damietta Branch' },
            geometry: {
              type: 'LineString',
              coordinates: [
                [31.1833, 30.1833],
                [31.3785, 30.5658],
                [31.8144, 31.4175],
              ],
            },
          },
          // Rosetta Branch
          {
            type: 'Feature',
            properties: { name: 'Rosetta Branch' },
            geometry: {
              type: 'LineString',
              coordinates: [
                [31.1833, 30.1833],
                [30.8267, 30.7612],
                [30.4167, 31.4000],
              ],
            },
          },
          // Mediterranean Sea Coast
          {
            type: 'Feature',
            properties: { name: 'Mediterranean Sea' },
            geometry: {
              type: 'LineString',
              coordinates: [
                [25.0, 31.5],
                [29.9194, 31.2078], // Alexandria
                [30.4167, 31.4000], // Rosetta
                [31.8144, 31.4175], // Damietta
                [32.3019, 31.2653], // Port Said
                [34.0, 31.3],
              ],
            },
          },
        ],
      },
    },
  },
  layers: [
    {
      id: 'background',
      type: 'background',
      paint: {
        'background-color': '#F6F2EA', // Ivory land
      },
    },
    {
      id: 'water-nile-casing',
      type: 'line',
      source: 'nileWater',
      layout: {
        'line-cap': 'round',
        'line-join': 'round',
      },
      paint: {
        'line-color': '#E3DDD1',
        'line-width': 12,
      },
    },
    {
      id: 'water-nile-core',
      type: 'line',
      source: 'nileWater',
      layout: {
        'line-cap': 'round',
        'line-join': 'round',
      },
      paint: {
        'line-color': '#0F6E66', // Nile-teal water
        'line-width': 8,
      },
    },
  ],
};

export function MapContainer() {
  const t = useTranslations('map');

  const mapNodeRef = React.useRef<HTMLDivElement>(null);
  const mapInstanceRef = React.useRef<maplibregl.Map | null>(null);
  const markersRef = React.useRef<maplibregl.Marker[]>([]);

  // View state: 'map' or accessible 'list'
  const [viewMode, setViewMode] = React.useState<'map' | 'list'>('map');

  // Search & Filters state
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filterType, setFilterType] = React.useState<
    'all' | 'verified' | 'events14d' | 'recruitment'
  >('all');

  // Selected item state
  const [selectedBuilding, setSelectedBuilding] = React.useState<BuildingPlacement | null>(null);
  const [selectedUniversity, setSelectedUniversity] = React.useState<UniversityItem | null>(null);

  // Geolocation state
  const [isLocating, setIsLocating] = React.useState(false);
  const [geoError, setGeoError] = React.useState<string | null>(null);

  // Legend visibility toggle
  const [showLegend, setShowLegend] = React.useState(false);

  // Filtered dataset
  const filteredBuildings = React.useMemo(() => {
    return MAP_PLACEMENTS.filter((b) => {
      // Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = b.activityName.toLowerCase().includes(q) || b.activityNameAr.includes(q);
        const matchesUni = b.universityName.toLowerCase().includes(q) || b.universityNameAr.includes(q);
        const matchesCat = b.category.toLowerCase().includes(q) || b.categoryAr.includes(q);
        if (!matchesName && !matchesUni && !matchesCat) return false;
      }

      // Filter chips
      if (filterType === 'verified' && !b.hasBrassPlaque) return false;
      if (filterType === 'events14d' && !b.hasLitWindows) return false;
      if (filterType === 'recruitment' && !b.hasRoofFlag) return false;

      return true;
    });
  }, [searchQuery, filterType]);

  // Initialize MapLibre
  React.useEffect(() => {
    if (!mapNodeRef.current || mapInstanceRef.current) return;

    const map = new maplibregl.Map({
      container: mapNodeRef.current,
      style: MEHWAR_MAP_STYLE,
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 6,
      maxZoom: 18,
      attributionControl: false,
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers on Map when filters or selection change
  React.useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    // 1. Add Campus Markers with soft vermilion heat glow
    UNIVERSITIES.forEach((uni) => {
      const el = document.createElement('div');
      el.className = 'campus-marker-wrapper';

      const glowSize = Math.max(54, Math.min(92, uni.weeklyActivityVolume));
      el.innerHTML = `
        <div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer; user-select:none;">
          <!-- Heat Glow -->
          <div style="
            position:absolute;
            width:${glowSize}px;
            height:${glowSize}px;
            top:-${glowSize / 2 - 16}px;
            border-radius:9999px;
            background:rgba(228,87,46,0.16);
            border:1px solid rgba(228,87,46,0.35);
            pointer-events:none;
          "></div>
          <!-- Campus Badge -->
          <div style="
            position:relative;
            z-index:10;
            display:flex;
            align-items:center;
            gap:6px;
            padding:5px 10px;
            border-radius:9999px;
            background:#FFFDF9;
            border:1px solid #E3DDD1;
            box-shadow:0 1px 2px rgba(18,24,38,0.06);
            font-size:11px;
            font-weight:600;
            color:#121826;
          ">
            <span style="width:8px; height:8px; border-radius:9999px; background:#C23B22;"></span>
            <span>${uni.nameAr}</span>
            <span style="font-size:9px; padding:1px 5px; border-radius:9999px; background:#F6F2EA; border:1px solid #E3DDD1; color:#4A5263;">${uni.activeClubs}</span>
          </div>
          <!-- Point Tail -->
          <div style="
            width:8px;
            height:8px;
            background:#FFFDF9;
            border-right:1px solid #E3DDD1;
            border-bottom:1px solid #E3DDD1;
            transform:rotate(45deg);
            margin-top:-4px;
            z-index:10;
          "></div>
        </div>
      `;

      el.addEventListener('click', () => {
        setSelectedUniversity(uni);
        setSelectedBuilding(null);
        map.flyTo({ center: uni.coordinates, zoom: 15, duration: 1200 });
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(uni.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });

    // 2. Add Isometric Building Markers
    filteredBuildings.forEach((b) => {
      const el = document.createElement('div');
      el.className = 'building-marker-wrapper';

      const isLit = b.hasLitWindows;
      const hasFlag = b.hasRoofFlag;
      const hasPlaque = b.hasBrassPlaque;
      const isFaded = b.isFaded;

      const height = b.heightTier === 'tall' ? 76 : b.heightTier === 'medium' ? 56 : 42;
      const width = 52;

      el.innerHTML = `
        <div style="
          position:relative;
          display:flex;
          flex-direction:column;
          align-items:center;
          cursor:pointer;
          user-select:none;
          ${isFaded ? 'opacity:0.4; filter:grayscale(1);' : ''}
        ">
          <!-- Building SVG -->
          <svg width="${width}" height="${height + 16}" viewBox="0 0 ${width} ${height + 16}" fill="none" style="overflow:visible;">
            ${
              hasFlag
                ? `
              <!-- Roof Flag -->
              <line x1="${width / 2}" y1="12" x2="${width / 2}" y2="3" stroke="#121826" stroke-width="1.5" />
              <polygon points="${width / 2},3 ${width / 2 + 8},6 ${width / 2},9" fill="#C23B22" stroke="#C23B22" stroke-width="1" />
            `
                : ''
            }
            <!-- Isometric Roof -->
            <polygon points="${width / 2},12 ${width - 4},22 ${width / 2},32 4,22" fill="#FFFDF9" stroke="#E3DDD1" stroke-width="1.5" />
            <!-- Left Wall -->
            <polygon points="4,22 ${width / 2},32 ${width / 2},${height + 6} 4,${height - 4}" fill="#F6F2EA" stroke="#E3DDD1" stroke-width="1.5" />
            <!-- Right Wall -->
            <polygon points="${width / 2},32 ${width - 4},22 ${width - 4},${height - 4} ${width / 2},${height + 6}" fill="#FFFDF9" stroke="#E3DDD1" stroke-width="1.5" />
            <!-- Windows -->
            <polygon points="12,36 19,40 19,45 12,41" fill="${isLit ? '#E4572E' : '#E3DDD1'}" stroke="#E3DDD1" stroke-width="1" />
            <polygon points="32,40 40,36 40,41 32,45" fill="${isLit ? '#E4572E' : '#E3DDD1'}" stroke="#E3DDD1" stroke-width="1" />
            ${
              hasPlaque
                ? `
              <!-- Brass Plaque -->
              <rect x="${width / 2 - 3}" y="${height - 2}" width="6" height="5" rx="1" fill="#B8893A" stroke="#121826" stroke-width="0.75" />
            `
                : ''
            }
          </svg>
          <div style="
            margin-top:2px;
            padding:1px 6px;
            border-radius:4px;
            background:#FFFDF9;
            border:1px solid #E3DDD1;
            font-size:9px;
            font-weight:600;
            color:#121826;
            max-width:75px;
            overflow:hidden;
            text-overflow:ellipsis;
            white-space:nowrap;
            box-shadow:0 1px 2px rgba(18,24,38,0.06);
          ">
            ${b.activityNameAr}
          </div>
        </div>
      `;

      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setSelectedBuilding(b);
        setSelectedUniversity(null);
        map.flyTo({ center: b.coordinates, zoom: 16, duration: 800 });
      });

      const marker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
        .setLngLat(b.coordinates)
        .addTo(map);

      markersRef.current.push(marker);
    });
  }, [filteredBuildings]);

  // "Near me" Handler with Explicit Browser Geolocation Permission
  const handleNearMe = () => {
    setGeoError(null);

    if (!navigator.geolocation) {
      setGeoError(t('geoError'));
      return;
    }

    setIsLocating(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsLocating(false);
        const { longitude, latitude } = pos.coords;

        if (mapInstanceRef.current) {
          mapInstanceRef.current.flyTo({
            center: [longitude, latitude],
            zoom: 14,
            duration: 1500,
          });

          // Temporary user position pin
          const el = document.createElement('div');
          el.innerHTML = `
            <div style="
              width:16px;
              height:16px;
              border-radius:9999px;
              background:#C23B22;
              border:2px solid #FFFDF9;
              box-shadow:0 0 0 6px rgba(194,59,34,0.25);
            "></div>
          `;
          new maplibregl.Marker({ element: el })
            .setLngLat([longitude, latitude])
            .addTo(mapInstanceRef.current);
        }
      },
      (err) => {
        setIsLocating(false);
        if (err.code === 1) {
          setGeoError(t('geoDenied'));
        } else {
          setGeoError(t('geoError'));
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleReset = () => {
    setSelectedBuilding(null);
    setSelectedUniversity(null);
    setSearchQuery('');
    setFilterType('all');
    mapInstanceRef.current?.flyTo({
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      duration: 1000,
    });
  };

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] flex flex-col bg-ivory overflow-hidden select-none">
      {/* Top Floating Control Bar */}
      <div className="absolute top-4 inset-x-4 z-30 max-w-4xl mx-auto flex flex-col gap-2 pointer-events-none">
        <div className="flex flex-wrap items-center justify-between gap-2 p-2 rounded-[12px] border border-line bg-surface/95 shadow-token pointer-events-auto">
          {/* Search Box */}
          <div className="relative flex-1 min-w-[200px]">
            <Search
              className="absolute start-3 top-1/2 -translate-y-1/2 size-4 text-ink-soft opacity-60"
              strokeWidth={1.5}
            />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="h-10 min-h-0 ps-9 text-xs"
            />
          </div>

          {/* Action Buttons: Near Me & List/Map Toggle */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isLocating}
              onClick={handleNearMe}
              className="gap-1.5 min-h-[38px] text-xs"
            >
              <Compass
                className={cn('size-4 text-primary', isLocating && 'animate-spin')}
                strokeWidth={1.5}
              />
              <span className="hidden sm:inline">
                {isLocating ? t('locating') : t('nearMe')}
              </span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setViewMode((prev) => (prev === 'map' ? 'list' : 'map'))}
              className="gap-1.5 min-h-[38px] text-xs"
              aria-label={viewMode === 'map' ? t('viewList') : t('viewMap')}
            >
              {viewMode === 'map' ? (
                <>
                  <List className="size-4" strokeWidth={1.5} />
                  <span>{t('viewList')}</span>
                </>
              ) : (
                <>
                  <MapIcon className="size-4" strokeWidth={1.5} />
                  <span>{t('viewMap')}</span>
                </>
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="iconSm"
              onClick={() => setShowLegend((prev) => !prev)}
              aria-label={t('legendTitle')}
              title={t('legendTitle')}
              className="size-9"
            >
              <HelpCircle className="size-4" strokeWidth={1.5} />
            </Button>
          </div>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pointer-events-auto">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={cn(
              'px-3 py-1 rounded-full text-xs font-medium border shadow-token transition-colors whitespace-nowrap cursor-pointer',
              filterType === 'all'
                ? 'bg-primary text-primary-fg border-primary font-semibold'
                : 'bg-surface text-ink border-line hover:bg-ivory'
            )}
          >
            {t('filterAll')}
          </button>

          <button
            type="button"
            onClick={() => setFilterType('verified')}
            className={cn(
              'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border shadow-token transition-colors whitespace-nowrap cursor-pointer',
              filterType === 'verified'
                ? 'bg-[var(--brass)] text-primary-fg border-[var(--brass)] font-semibold'
                : 'bg-surface text-ink border-line hover:bg-ivory'
            )}
          >
            <ShieldCheck className="size-3" strokeWidth={1.5} />
            <span>{t('filterVerified')}</span>
          </button>

          <button
            type="button"
            onClick={() => setFilterType('events14d')}
            className={cn(
              'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border shadow-token transition-colors whitespace-nowrap cursor-pointer',
              filterType === 'events14d'
                ? 'bg-[var(--accent-bright)] text-primary-fg border-[var(--accent-bright)] font-semibold'
                : 'bg-surface text-ink border-line hover:bg-ivory'
            )}
          >
            <Calendar className="size-3" strokeWidth={1.5} />
            <span>{t('filterEvents14d')}</span>
          </button>

          <button
            type="button"
            onClick={() => setFilterType('recruitment')}
            className={cn(
              'flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border shadow-token transition-colors whitespace-nowrap cursor-pointer',
              filterType === 'recruitment'
                ? 'bg-primary text-primary-fg border-primary font-semibold'
                : 'bg-surface text-ink border-line hover:bg-ivory'
            )}
          >
            <Sparkles className="size-3" strokeWidth={1.5} />
            <span>{t('filterRecruitmentOpen')}</span>
          </button>
        </div>

        {/* Geolocation Warning if denied */}
        {geoError && (
          <div className="flex items-center gap-2 p-2.5 rounded-[8px] bg-[var(--danger)]/10 text-[var(--danger)] border border-[var(--danger)]/30 text-xs shadow-token pointer-events-auto">
            <AlertCircle className="size-4 shrink-0" strokeWidth={1.5} />
            <span>{geoError}</span>
          </div>
        )}
      </div>

      {/* View Mode 1: Interactive Canvas Map */}
      <div
        className={cn('relative w-full h-full', viewMode === 'list' && 'hidden')}
      >
        <div ref={mapNodeRef} className="size-full" />

        {/* Zoom & Reset Floating Controls (Bottom End) */}
        <div className="absolute bottom-6 end-6 z-20 flex flex-col gap-1.5 p-1 rounded-[10px] border border-line bg-surface/95 shadow-token">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            className="size-8 rounded-[6px] flex items-center justify-center text-ink hover:bg-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <Plus className="size-4" strokeWidth={1.5} />
          </button>
          <div className="h-px bg-line" />
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            className="size-8 rounded-[6px] flex items-center justify-center text-ink hover:bg-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <Minus className="size-4" strokeWidth={1.5} />
          </button>
          <div className="h-px bg-line" />
          <button
            type="button"
            onClick={handleReset}
            aria-label={t('resetView')}
            title={t('resetView')}
            className="size-8 rounded-[6px] flex items-center justify-center text-ink hover:bg-ivory cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Architectural Legend Drawer (Collapsible) */}
        {showLegend && (
          <div className="absolute bottom-6 start-6 z-20 w-80 rounded-[12px] border border-line bg-surface/95 p-4 shadow-token text-xs space-y-2.5 animate-in fade-in-80">
            <div className="flex items-center justify-between pb-2 border-b border-line font-semibold text-ink">
              <span>{t('legendTitle')}</span>
              <button
                type="button"
                onClick={() => setShowLegend(false)}
                className="size-5 rounded text-ink-soft hover:bg-ivory flex items-center justify-center"
                aria-label="Close"
              >
                <X className="size-3.5" />
              </button>
            </div>
            <div className="space-y-1.5 text-ink-soft text-[11px] leading-relaxed">
              <div>&bull; {t('legendHeight')}</div>
              <div>&bull; {t('legendLit')}</div>
              <div>&bull; {t('legendFlag')}</div>
              <div>&bull; {t('legendBrass')}</div>
              <div>&bull; {t('legendFaded')}</div>
              <div>&bull; {t('campusGlow')}</div>
            </div>
          </div>
        )}
      </div>

      {/* View Mode 2: Accessible List View for Screen Readers & Keyboard */}
      {viewMode === 'list' && (
        <div className="size-full overflow-y-auto pt-28 pb-12 bg-ivory">
          <div className="max-w-5xl mx-auto">
            <MapListView
              buildings={filteredBuildings}
              onSelectBuilding={(b) => {
                setSelectedBuilding(b);
                setViewMode('map');
                mapInstanceRef.current?.flyTo({ center: b.coordinates, zoom: 16 });
              }}
              onClearFilters={handleReset}
            />
          </div>
        </div>
      )}

      {/* Interactive Details Card (Bottom Sheet on mobile, Side Panel on desktop) */}
      <MapDetailsCard
        building={selectedBuilding}
        university={selectedUniversity}
        onClose={() => {
          setSelectedBuilding(null);
          setSelectedUniversity(null);
        }}
      />
    </div>
  );
}
