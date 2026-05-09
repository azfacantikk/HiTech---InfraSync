'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar'; // Sesuaikan path jika perlu

export default function PanduanMelaporPage() {
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);

  // Cek apakah Admin sedang login
  useEffect(() => {
    const loggedIn = localStorage.getItem('isAdminLoggedIn');
    if (loggedIn === 'true') {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, []);

  // Fungsi untuk Logout
  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    setIsAdmin(false);
    router.refresh();
  };

  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      
      {/* SIDEBAR SEKARANG MENGIKUTI STATUS LOGIN */}
      <Sidebar isAdmin={isAdmin} activeMenu="panduan" />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        
        {/* HEADER SECTION */}
        <header className="flex justify-between items-center bg-white p-5 border-b border-slate-200 z-10 flex-shrink-0 shadow-sm">
          <div>
            <h2 className="font-extrabold text-[#0f172a] text-xl md:text-2xl">
              Panduan Melapor
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Ikuti 4 langkah mudah di bawah ini untuk memastikan laporan infrastruktur Anda diproses dengan cepat.
            </p>
          </div>
          
          {/* TOMBOL LOGOUT HANYA MUNCUL JIKA ADMIN */}
          {isAdmin && (
            <button onClick={handleLogout} className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2.5 rounded-xl font-bold transition-all text-sm border border-red-100">
              Keluar Sesi
            </button>
          )}
        </header>

        {/* KONTEN UTAMA SCROLLABLE */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-6xl mx-auto w-full animate-in fade-in duration-500">

            {/* SECTION TITLE */}
            <div className="flex items-center gap-3 mb-6">
              <div className="text-blue-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h7" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 15l2 2 4-4" />
                </svg>
              </div>
              <h2 className="text-lg font-bold text-[#0f172a]">Langkah-langkah Melapor</h2>
            </div>

            {/* 4 CARDS GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              
              {/* KARTU 1: Ambil Foto */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-colors h-full flex flex-col">
                <svg className="absolute -right-4 -bottom-2 w-32 h-32 text-slate-50 transform -rotate-12 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 mb-5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">1. Ambil Foto</h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed">Foto dengan jelas area atau fasilitas infrastruktur yang mengalami kerusakan.</p>
                </div>
              </div>

              {/* KARTU 2: Tentukan Lokasi */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-colors h-full flex flex-col">
                <svg className="absolute -right-4 -bottom-4 w-32 h-32 text-slate-50 transform group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 mb-5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">2. Tentukan Lokasi</h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed">Tandai titik koordinat yang akurat di peta digital yang tersedia.</p>
                </div>
              </div>

              {/* KARTU 3: Isi Deskripsi */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-colors h-full flex flex-col">
                <svg className="absolute -right-4 -bottom-4 w-32 h-32 text-slate-50 transform rotate-12 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 mb-5">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">3. Isi Deskripsi</h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed">Berikan deskripsi detail mengenai jenis dan tingkat keparahan kerusakan.</p>
                </div>
              </div>

              {/* KARTU 4: Kirim Laporan */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-colors h-full flex flex-col">
                <svg className="absolute -right-2 -bottom-2 w-32 h-32 text-slate-50 transform -rotate-12 group-hover:scale-110 transition-transform duration-500" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                <div className="relative z-10">
                  <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600 mb-5">
                    <svg className="w-5 h-5 transform rotate-45 -mt-1 -ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  </div>
                  <h3 className="font-bold text-[#0f172a] mb-2 text-[15px]">4. Kirim Laporan</h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed">Kirim laporan Anda dan pantau terus status perbaikannya melalui dashboard.</p>
                </div>
              </div>

            </div>

            {/* BOX TIPS BAWAH */}
            <div className="bg-gradient-to-r from-[#eff6ff] to-[#f0fdf4] border border-[#dbeafe] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row gap-8 items-center md:items-start shadow-sm">
              <div className="flex items-center gap-5 md:min-w-[280px]">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-500 shrink-0">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#0f172a] font-bold text-lg">Tips Laporan Efektif</h3>
                  <p className="text-slate-500 text-[13px] mt-1">Agar laporan cepat diproses</p>
                </div>
              </div>

              <div className="flex-1">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-[#334155] text-sm font-medium">
                    <div className="mt-0.5 shrink-0 text-blue-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    Pastikan foto terang dan jelas, sebaiknya diambil pada siang hari.
                  </li>
                  <li className="flex items-start gap-3 text-[#334155] text-sm font-medium">
                    <div className="mt-0.5 shrink-0 text-blue-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    Sertakan patokan lokasi yang mudah dikenali jika titik GPS kurang akurat.
                  </li>
                  <li className="flex items-start gap-3 text-[#334155] text-sm font-medium">
                    <div className="mt-0.5 shrink-0 text-blue-600">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    Cek status secara berkala di dashboard untuk mengetahui update penanganan.
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}