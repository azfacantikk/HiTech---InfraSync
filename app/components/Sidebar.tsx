'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  isAdmin?: boolean;
  activeMenu?: string;
  onMenuClick?: (menu: string) => void;
}

export default function Sidebar({ isAdmin = false, activeMenu = 'dashboard', onMenuClick }: SidebarProps) {
  const pathname = usePathname();
  
  // Fungsi penahan klik khusus untuk navigasi dalam Dashboard Admin
  const handleMenuClick = (menu: string, e: React.MouseEvent) => {
    if (onMenuClick) {
      e.preventDefault();
      onMenuClick(menu);
    }
  };

  // Logika Deteksi Halaman Aktif (Otomatis dari URL)
  const isDashboardActive = pathname === '/' || (pathname.includes('/dashboard') && !onMenuClick) || activeMenu === 'dashboard';
  const isPanduanActive = pathname === '/panduan';
  const isStatistikActive = pathname === '/statistik';
  const isKontakActive = pathname === '/kontak';

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between flex-shrink-0 hidden md:flex z-10">
      <div className="p-6 overflow-y-auto custom-scrollbar">
        
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-[#0f172a] text-white rounded-lg flex items-center justify-center shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 12h4l3-8 4 16 3-8h4" /></svg>
          </div>
          <div>
            <h2 className="font-extrabold text-[#0f172a] text-lg leading-tight tracking-tight">InfraSync</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Public Monitor</p>
          </div>
        </div>

        <nav className="space-y-1">
          {/* MENU WARGA */}
          <div className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase mb-2 mt-4 px-2">Menu Warga</div>
          
          <Link href="/dashboard" onClick={(e) => onMenuClick ? handleMenuClick('dashboard', e) : null} 
  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm ${isDashboardActive ? 'font-bold bg-[#f1f5f9] text-[#0f172a]' : 'font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
  <svg className={`w-5 h-5 ${isDashboardActive ? 'opacity-80' : 'opacity-70'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></svg>
  Dashboard Utama
</Link>
          
          <Link href="/panduan" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm ${isPanduanActive ? 'font-bold bg-[#f1f5f9] text-[#0f172a]' : 'font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <svg className={`w-5 h-5 ${isPanduanActive ? 'opacity-80' : 'opacity-70'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            Panduan Melapor
          </Link>
          
          <Link href="/statistik" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm ${isStatistikActive ? 'font-bold bg-[#f1f5f9] text-[#0f172a]' : 'font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <svg className={`w-5 h-5 ${isStatistikActive ? 'opacity-80' : 'opacity-70'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            Statistik Terbuka
          </Link>

          <Link href="/kontak" 
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-sm ${isKontakActive ? 'font-bold bg-[#f1f5f9] text-[#0f172a]' : 'font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
            <svg className={`w-5 h-5 ${isKontakActive ? 'opacity-80' : 'opacity-70'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            Kontak Darurat
          </Link>

          {/* MENU ADMIN */}
          {isAdmin && (
            <div className="pt-4 mt-2 border-t border-slate-100">
              <div className="text-[10px] font-extrabold text-slate-400 tracking-wider uppercase mb-2 px-2">Manajemen Admin</div>
              
              <Link href="/tabel" className={`flex items-center justify-between px-3 py-2.5 font-semibold rounded-xl transition-colors text-sm ${pathname === '/tabel' ? 'bg-[#f1f5f9] text-[#0f172a]' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>
  <div className="flex items-center gap-3">
    <svg className={`w-5 h-5 ${pathname === '/tabel' ? 'opacity-80' : 'opacity-70'}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
    Tabel Laporan
  </div>
  {pathname === '/tabel' && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
</Link>
              
              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors text-sm">
                <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                Akses Pengguna
              </a>

              <a href="#" className="flex items-center gap-3 px-3 py-2.5 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 hover:text-slate-900 transition-colors text-sm">
                <svg className="w-5 h-5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Pengaturan Sistem
              </a>
            </div>
          )}
        </nav>
      </div>

      <div className="p-6 border-t border-slate-100 bg-slate-50/50">
        <Link href="/lapor" className="w-full flex items-center justify-center gap-2 py-3 bg-[#0f172a] rounded-xl font-bold text-white hover:bg-slate-800 shadow-md transition-all hover:-translate-y-0.5">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" /></svg>
          Buat Laporan
        </Link>
      </div>
    </aside>
  );
}