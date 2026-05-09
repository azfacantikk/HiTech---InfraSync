'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { InfraSyncReport, ReportStatus } from '../types';
import L from 'leaflet';

// Fungsi untuk membuat ikon pin peta cerdas (Smart Marker)
const createCustomIcon = (status: ReportStatus) => {
  // Tentukan warna dasar berdasarkan status
  let bgColor = 'bg-red-500';
  let shadowColor = 'shadow-red-500/50';
  let pingEffect = '<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>';

  if (status === 'Diproses') {
    bgColor = 'bg-yellow-500';
    shadowColor = 'shadow-yellow-500/50';
    pingEffect = ''; // Matikan efek denyut jika sudah diproses
  } else if (status === 'Selesai') {
    bgColor = 'bg-green-500';
    shadowColor = 'shadow-green-500/50';
    pingEffect = ''; // Matikan efek denyut jika sudah selesai
  }

  // Menggunakan HTML kustom untuk pin Leaflet, sehingga bisa dipakaikan class Tailwind!
  const htmlString = `
    <div class="relative flex justify-center items-center w-6 h-6">
      ${pingEffect}
      <div class="relative w-4 h-4 rounded-full border-2 border-white ${bgColor} shadow-lg ${shadowColor} z-10"></div>
    </div>
  `;

  return L.divIcon({
    className: 'bg-transparent border-none', // Hilangkan style bawaan Leaflet
    html: htmlString,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

interface MapViewProps {
  reports: InfraSyncReport[];
}

export default function MapView({ reports }: MapViewProps) {
  const centerPosition: [number, number] = [-6.9839, 110.4093];

  return (
    <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-md border border-slate-200 z-0 relative">
      <MapContainer 
        center={centerPosition} 
        zoom={14} 
        scrollWheelZoom={true} 
        className="w-full h-full"
      >
        {/* Menggunakan Map Style yang lebih modern dan bersih dari CartoDB (Gratis) */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CartoDB</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {reports.map((report) => (
          <Marker 
            key={report.id} 
            position={[report.location.lat, report.location.lng]} 
            icon={createCustomIcon(report.status)}
          >
            <Popup className="custom-popup">
              <div className="min-w-[220px] -m-1"> {/* Margin negatif untuk merapatkan gambar ke tepi popup */}
                
                {/* INI KODE GAMBAR */}
                <div className="h-28 w-full mb-3 overflow-hidden rounded-t-md bg-slate-100">
                  <img 
                    src={report.photo_url} 
                    alt={report.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Konten Teks di Bawah Gambar */}
                <div className="px-2 pb-2">
                  <span className={`inline-block mb-2 px-2 py-0.5 rounded text-[10px] font-bold text-white ${
                    report.status === 'Menunggu' ? 'bg-red-500 shadow-sm' :
                    report.status === 'Diproses' ? 'bg-yellow-500 shadow-sm' :
                    'bg-green-500 shadow-sm'
                  }`}>
                    {report.status.toUpperCase()}
                  </span>
                  
                  <h3 className="font-bold text-sm text-slate-800 leading-tight mb-1">{report.title}</h3>
                  <p className="text-[11px] text-slate-500 flex items-start mt-1 leading-snug">
                    <span className="mr-1">📍</span> 
                    {report.location.address_estimate}
                  </p>
                </div>
                
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}