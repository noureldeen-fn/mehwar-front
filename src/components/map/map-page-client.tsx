'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import MapLoading from '@/app/[locale]/map/loading';

const DynamicMapContainer = dynamic(
  () => import('@/components/map/map-container').then((mod) => mod.MapContainer),
  {
    ssr: false,
    loading: () => <MapLoading />,
  }
);

export function MapPageClient() {
  return <DynamicMapContainer />;
}
