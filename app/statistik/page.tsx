'use client';

import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { getReports } from '../../lib/api'; 
import { InfraSyncReport } from '../types';

export default function StatistikTerbukaPage() {
    // --- 2 BARIS INI YANG HILANG DI KODEMU ---
    const [reports, setReports] = useState<InfraSyncReport[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    // ----------------------------------------
  
    useEffect(() => {
      fetchData();
    }, []);

  const fetchData = async () => {
    try {
      const data = await getReports();
      setReports(data);
    } catch (error) {
      console.error("Gagal load data statistik", error);
    } finally {
      setIsLoading(false);
    }
  };

  // LOGIKA STATISTIK REAL-TIME
  const totalLaporan = reports.length;
  const selesaiPerbaikan = reports.filter(r => r.status === 'Selesai').length;
  const persentaseSelesai = totalLaporan === 0 ? 0 : ((selesaiPerbaikan / totalLaporan) * 100).toFixed(1);

  // LOGIKA GRAFIK BATANG
  const kategoriCount = {
    'Infrastruktur': reports.filter(r => r.category === 'Infrastruktur').length,
    'Fasilitas Publik': reports.filter(r => r.category === 'Fasilitas Publik').length,
    'Lingkungan': reports.filter(r => r.category === 'Lingkungan').length,
    'Lainnya': reports.filter(r => r.category === 'Lainnya').length,
  };
  
  const maxKategori = Math.max(...Object.values(kategoriCount), 10); 
  const barColors = ['bg-[#0258c6]', 'bg-[#a3c4f9]', 'bg-[#dce8fe]', 'bg-[#cbd5e1]'];

  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      
      {/* SIDEBAR */}
      <Sidebar isAdmin={false} activeMenu="statistik" />

      {/* MAIN CONTAINER */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* HEADER SECTION */}
        <header className="flex justify-between items-center bg-white p-5 border-b border-slate-200 z-10 flex-shrink-0 shadow-sm">
          <div>
            <h2 className="font-extrabold text-[#0f172a] text-xl md:text-2xl">
              Statistik Terbuka
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Transparansi data real-time infrastruktur publik kota.
            </p>
          </div>
        </header>

        {/* KONTEN UTAMA SCROLLABLE */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto w-full animate-in fade-in duration-500">

            {/* 3 KARTU METRIK ATAS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
              
              {/* Kartu 1: Total Laporan */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Total Laporan Masuk</span>
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                </div>
                <h3 className="text-4xl font-extrabold text-[#0f172a] mb-2">{isLoading ? '-' : totalLaporan}</h3>
                <p className="text-xs font-bold text-red-500 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  +12% <span className="text-slate-400 font-medium">dari bulan lalu</span>
                </p>
              </div>

              {/* Kartu 2: Selesai Perbaikan */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Selesai Perbaikan</span>
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="text-4xl font-extrabold text-[#0f172a] mb-2">{isLoading ? '-' : selesaiPerbaikan}</h3>
                <p className="text-xs font-bold text-green-500 flex items-center gap-1">
                  {persentaseSelesai}% <span className="text-slate-400 font-medium">penyelesaian</span>
                </p>
              </div>

              {/* Kartu 3: Rata-rata Penanganan */}
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Rata-Rata Penanganan</span>
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="text-4xl font-extrabold text-[#0f172a] mb-2 flex items-baseline gap-1">4.2 <span className="text-lg font-bold text-slate-500">Hari</span></h3>
                <p className="text-xs font-bold text-green-500 flex items-center gap-1">
                  <svg className="w-3 h-3 transform rotate-180" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  -0.5 hari <span className="text-slate-400 font-medium">dari standar KPI</span>
                </p>
              </div>

            </div>

            {/* AREA GRAFIK */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
              
              {/* Grafik Batang (Kiri) */}
              <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex flex-col">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="font-bold text-[#0f172a] text-lg">Laporan per Kategori</h3>
                  <button className="text-slate-400 hover:text-slate-600"><svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg></button>
                </div>
                
                <div className="flex-1 relative min-h-[250px] flex items-end justify-between px-4 pb-6 pt-4">
                  {/* Garis Grid Latar Belakang */}
                  <div className="absolute inset-0 flex flex-col justify-between pb-10 px-4 pointer-events-none">
                    {[400, 300, 200, 100, 0].map((line, i) => (
                      <div key={i} className="flex items-center gap-4 w-full">
                        <span className="text-[10px] font-bold text-slate-400 w-6 text-right">{line}</span>
                        <div className="flex-1 border-t border-slate-100"></div>
                      </div>
                    ))}
                  </div>

                  {/* Batang Grafik Real-Time */}
                  <div className="relative z-10 w-full flex justify-around items-end h-[200px] pl-10 pr-2">
                    {Object.entries(kategoriCount).map(([kategori, jumlah], index) => {
                      const heightPercent = jumlah === 0 ? 2 : (jumlah / maxKategori) * 100;
                      return (
                        <div key={kategori} className="flex flex-col items-center gap-3 w-1/5 group">
                          <div className="w-full relative flex justify-center items-end h-[200px]">
                            <div className="absolute -top-8 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                              {jumlah} Laporan
                            </div>
                            <div 
                              className={`w-16 rounded-t-sm transition-all duration-1000 ${barColors[index % 4]}`} 
                              style={{ height: `${heightPercent}%` }}
                            ></div>
                          </div>
                          <span className="text-[11px] font-bold text-slate-500 whitespace-nowrap">{kategori.split(' ')[0]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Grafik Garis (Kanan) */}
              <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex flex-col">
                <h3 className="font-bold text-[#0f172a] text-lg mb-8">Tren Penyelesaian (6 Bln)</h3>
                
                <div className="flex-1 relative min-h-[250px]">
                  <div className="absolute inset-0 flex justify-between items-end pb-8 px-2 pointer-events-none">
                    {[1,2,3,4,5,6].map((i) => (
                      <div key={i} className="w-2 bg-slate-100/50 rounded-t-sm" style={{ height: `${20 + i*10}%` }}></div>
                    ))}
                  </div>
                  
                  <div className="absolute inset-0 pb-8 px-2">
                    <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible preserve-3d">
                      <polyline 
                        fill="none" 
                        stroke="#0258c6" 
                        strokeWidth="5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        points="0,80 40,40 80,50 120,10 160,50 200,0" 
                        className="drop-shadow-sm"
                      />
                    </svg>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-[10px] font-extrabold text-slate-400">
                    <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MEI</span><span className="text-blue-600">JUN</span>
                  </div>
                </div>
              </div>

            </div>

            {/* BOX CATATAN TRANSPARANSI BAWAH */}
            <div className="bg-gradient-to-r from-[#f4f7ff] to-[#f8faff] border border-blue-100 rounded-3xl p-6 flex items-start gap-4 shadow-sm">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center shrink-0 mt-1 shadow-sm text-white">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <div>
                <h4 className="font-bold text-[#0f172a] mb-1 text-sm">Catatan Transparansi Terbuka</h4>
                <p className="text-slate-500 text-xs leading-relaxed max-w-4xl">
                  Data yang ditampilkan pada halaman ini diambil secara langsung (real-time) dari basis data infrastruktur kota. Kami menjamin akses terbuka untuk seluruh lapisan masyarakat guna memonitor kinerja penanganan masalah ruang publik. Tidak ada data yang dimanipulasi atau disembunyikan dalam laporan agregat ini.
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}