'use client'; // Ini memberitahu Next.js bahwa komponen ini berjalan di browser klien

import dynamic from 'next/dynamic';
import { InfraSyncReport } from '../types';

// Kita pindahkan pemanggilan peta dinamisnya ke sini
const MapView = dynamic(() => import('./MapView'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] bg-slate-200 animate-pulse rounded-xl flex items-center justify-center text-slate-500 font-medium border">
      Memuat Peta Semarang...
    </div>
  )
});

interface MapWrapperProps {
  reports: InfraSyncReport[];
}

export default function MapWrapper({ reports }: MapWrapperProps) {
  return <MapView reports={reports} />;
}