import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center bg-white p-5 border-b border-slate-200 z-10 flex-shrink-0">
      
      {/* KIRI: Judul dan Subjudul */}
      <div>
        <h1 className="font-extrabold text-[#0f172a] text-xl md:text-2xl">Overview Infrastruktur Warga</h1>
        <p className="text-sm text-slate-500 font-medium mt-1">Status real-time pemetaan aset dan laporan kerusakan lokal.</p>
      </div>

      {/* KANAN: Ikon & Tombol Login */}
      <div className="flex items-center gap-3 md:gap-4">
        
        {/* Ikon Pencarian & Notifikasi */}
        <div className="flex gap-2 hidden md:flex">
          <button className="w-10 h-10 rounded-full border border-slate-200 bg-[#f8f9fb] flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
          </button>
          <button className="w-10 h-10 rounded-full border border-slate-200 bg-[#f8f9fb] flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors relative">
            <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
          </button>
        </div>

        {/* Garis Pemisah (Divider) */}
        <div className="h-6 border-l border-slate-200 hidden md:block mx-1"></div>

        {/* Tombol Login */}
        <Link href="/login" className="flex items-center gap-2 bg-white hover:bg-slate-50 text-[#0f172a] px-4 py-2.5 rounded-xl font-bold transition-all text-sm border border-slate-200 shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
          </svg>
          <span className="hidden sm:inline">Login RT / Pemerintah</span>
        </Link>
        
      </div>
    </header>
  );
}