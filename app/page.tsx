'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InfraSyncReport } from './types'; // Sesuaikan path jika berbeda
import { getReports } from '../lib/api';   // Sesuaikan path jika berbeda
import Sidebar from './components/Sidebar'; // Sesuaikan path jika berbeda
import MapWrapper from './components/MapWrapper'; // Sesuaikan path jika berbeda

export default function DashboardWargaPage() {
  const router = useRouter();
  const [reports, setReports] = useState<InfraSyncReport[]>([]);

  // Karena ini halaman publik, kita TIDAK PERLU mengecek auth/login admin di sini
  useEffect(() => {
    fetchDatabase();
  }, []);

  const fetchDatabase = async () => {
    try {
      const data = await getReports();
      setReports(data);
    } catch (error) {
      console.error("Gagal load data", error);
    }
  };

  const totalReports = reports.length;
  const processingReports = reports.filter(report => report.status === 'Diproses' || report.status === 'Menunggu').length;
  const resolvedReports = reports.filter(report => report.status === 'Selesai').length;

  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      {/* Sidebar untuk Warga (isAdmin = false) */}
      <Sidebar isAdmin={false} activeMenu="dashboard" />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* HEADER WARGA (Sesuai Gambar 1) */}
        <header className="flex justify-between items-center bg-white p-6 border-b border-slate-200 z-10 flex-shrink-0 shadow-sm">
          <div>
            <h2 className="font-extrabold text-[#0f172a] text-xl">Overview Infrastruktur Warga</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Status real-time pemetaan aset dan laporan kerusakan lokal.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Tombol Search */}
            <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </button>
            
            {/* Tombol Notifikasi */}
            <button className="relative w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            
            {/* Tombol Login */}
            <button onClick={() => router.push('/login')} className="flex items-center gap-2 bg-white border border-slate-200 text-[#0f172a] px-4 py-2.5 rounded-xl font-bold transition-all text-sm hover:bg-slate-50 shadow-sm ml-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
              Login RT / Pemerintah
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-300">
            
            {/* 3 KARTU STATISTIK (Desain Warga) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Total Laporan</span>
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-[#0f172a] leading-none mb-2">{totalReports}</h3>
                  <p className="text-[11px] font-bold text-green-600 flex items-center gap-1"><svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10"></path></svg> Real-time database</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Sedang Diproses</span>
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-[#0f172a] leading-none mb-2">{processingReports}</h3>
                  <p className="text-[11px] font-medium text-slate-500">Menunggu tindak lanjut</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase">Selesai Diperbaiki</span>
                  <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <div>
                  <h3 className="text-4xl font-extrabold text-[#0f172a] leading-none mb-2">{resolvedReports}</h3>
                  <p className="text-[11px] font-medium text-slate-500">Infrastruktur pulih</p>
                </div>
              </div>
            </div>

            {/* AREA PETA DAN AKTIVITAS TERKINI */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              <div className="lg:col-span-2 bg-white rounded-3xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col overflow-hidden">
                <div className="px-6 py-5 flex justify-between items-center border-b border-slate-50">
                  <h2 className="text-base font-bold text-[#0f172a]">Topologi Area Publik</h2>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-500">Lokasi:</span>
                    <span className="bg-[#f1f5f9] text-[#334155] text-[11px] font-bold px-2.5 py-1.5 rounded-md">Region Semarang</span>
                  </div>
                </div>
                <div className="flex-1 min-h-[450px] relative bg-slate-100">
                   <MapWrapper reports={reports} />
                </div>
              </div>

              <div className="lg:col-span-1 bg-white rounded-3xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-100 flex flex-col">
                <div className="px-6 py-5 flex justify-between items-center border-b border-slate-50">
                  <h2 className="text-base font-bold text-[#0f172a]">Aktivitas Terkini</h2>
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                </div>
                <div className="flex-1 overflow-y-auto p-2">
                  {reports.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-sm">Belum ada aktivitas.</div>
                  ) : (
                    <div className="space-y-1">
                      {reports.slice(0, 8).map((report) => (
                        <div key={report.id} className="flex gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors cursor-default">
                          <div className="flex-shrink-0 mt-0.5">
                            {report.status === 'Menunggu' ? (
                              <div className="w-8 h-8 rounded-full bg-red-50 text-red-500 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                              </div>
                            ) : report.status === 'Diproses' ? (
                              <div className="w-8 h-8 rounded-full bg-amber-50 text-amber-500 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                              </div>
                            ) : (
                              <div className="w-8 h-8 rounded-full bg-green-50 text-green-500 flex items-center justify-center">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
                              </div>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[13px] font-bold text-slate-800 truncate">{report.title}</h4>
                            <p className="text-[12px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{report.category} - {report.location?.address_estimate || 'GPS Lokasi'}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-[10px] font-semibold text-slate-400">{new Date(report.created_at).toLocaleDateString('id-ID')}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                              <span className={`text-[10px] font-bold ${report.status === 'Menunggu' ? 'text-red-500' : report.status === 'Diproses' ? 'text-amber-600' : 'text-green-500'}`}>{report.status}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-4 border-t border-slate-100">
                  <button className="w-full py-2.5 rounded-lg border border-slate-200 text-[#0f172a] text-[13px] font-bold hover:bg-slate-50 transition-colors">Lihat Semua Aktivitas</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}