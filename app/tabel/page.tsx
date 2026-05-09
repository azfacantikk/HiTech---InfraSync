'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InfraSyncReport, ReportStatus } from '../types';
import { getReports, updateReportStatus, deleteReport } from '../../lib/api';
import Sidebar from '../components/Sidebar';

export default function TabelLaporanPage() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [reports, setReports] = useState<InfraSyncReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('Semua');
  
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reportToDelete, setReportToDelete] = useState<number | null>(null);

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem('isAdminLoggedIn');
      if (!loggedIn) {
        router.push('/login');
      } else {
        setIsAuthorized(true);
        fetchDatabase();
      }
    };
    checkAuth();
  }, [router]);

  const fetchDatabase = async () => {
    try {
      const data = await getReports();
      setReports(data);
    } catch (error) {
      console.error("Gagal load data", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdminLoggedIn');
    router.push('/');
  };

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const updateStatus = async (id: number, newStatus: ReportStatus) => {
    setReports(reports.map(report => report.id === id ? { ...report, status: newStatus } : report));
    try {
      await updateReportStatus(id, newStatus);
      showToast(`Status diperbarui menjadi ${newStatus}`, 'success');
    } catch (error) {
      showToast('Gagal mengubah status.', 'error');
    }
  };

  const confirmDeleteClick = (id: number) => {
    setReportToDelete(id);
    setDeleteModalOpen(true);
  };

  const executeDelete = async () => {
    if (reportToDelete === null) return;
    const id = reportToDelete;
    setDeleteModalOpen(false);
    setReportToDelete(null);
    setReports(reports.filter(report => report.id !== id));
    try {
      await deleteReport(id);
      showToast('Laporan dihapus permanen', 'success');
    } catch (error) {
      showToast('Gagal menghapus laporan', 'error');
    }
  };

  const filteredReports = reports.filter(report => {
    const searchLower = searchTerm.toLowerCase();
    const matchSearch = report.title.toLowerCase().includes(searchLower) || 
                        (report.location?.address_estimate || '').toLowerCase().includes(searchLower);
    const matchCategory = filterCategory === 'Semua' || report.category === filterCategory;
    return matchSearch && matchCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const optionsDate: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
    const optionsTime: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit' };
    return `${date.toLocaleDateString('id-ID', optionsDate)}, ${date.toLocaleTimeString('id-ID', optionsTime).replace('.', ':')}`;
  };

  if (!isAuthorized) return null;

  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      <Sidebar isAdmin={true} activeMenu="table" />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="flex justify-between items-center bg-white p-5 border-b border-slate-200 z-10 flex-shrink-0">
          <div>
            <h2 className="font-bold text-[#0f172a] text-lg">Sistem Manajemen Laporan</h2>
            <p className="text-xs text-slate-500 font-medium">Kelola antrean dan ubah status perbaikan warga.</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2.5 rounded-xl font-bold transition-all text-sm border border-red-100">
            Keluar Sesi
          </button>
        </header>

        {/* MODAL HAPUS */}
        {deleteModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white p-6 rounded-3xl shadow-xl max-w-sm w-full mx-4">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">Hapus Laporan?</h3>
              <p className="text-sm text-slate-500 mb-6">Tindakan ini tidak dapat dibatalkan. Laporan warga ini akan dihapus permanen.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteModalOpen(false)} className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200">Batal</button>
                <button onClick={executeDelete} className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 shadow-md">Ya, Hapus</button>
              </div>
            </div>
          </div>
        )}

        {/* TOAST NOTIFIKASI */}
        {toast && (
          <div className="fixed bottom-8 right-8 z-40 animate-in slide-in-from-right-10 fade-in duration-300">
            <div className="flex items-center gap-4 bg-white px-5 py-4 rounded-2xl shadow-2xl border border-slate-100 min-w-[300px]">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${toast.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {toast.type === 'success' ? <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> : <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>}
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-800">{toast.type === 'success' ? 'Berhasil' : 'Kesalahan'}</h4>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{toast.message}</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-300 space-y-6">
            
            {/* FILTER & SEARCH */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96 border border-slate-200 rounded-lg overflow-hidden bg-white">
                <span className="absolute left-3 top-2.5 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </span>
                <input 
                  type="text" 
                  placeholder="Cari ID atau lokasi..." 
                  className="w-full pl-10 pr-4 py-2.5 text-sm outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto text-sm text-slate-500 font-medium">
                <span>KATEGORI</span>
                <select 
                  className="border border-slate-200 p-2 rounded-lg text-sm text-slate-700 outline-none bg-white cursor-pointer"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  <option value="Semua">Semua Kategori</option>
                  <option value="Infrastruktur">Infrastruktur</option>
                  <option value="Fasilitas Umum">Fasilitas Umum</option>
                  <option value="Kebersihan">Kebersihan</option>
                </select>
              </div>
            </div>

            {/* TABEL DATA */}
            <div className="bg-white rounded-xl shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-slate-200 overflow-hidden">
              <div className="p-6 flex justify-between items-center border-b border-slate-100">
                <h2 className="text-xl font-bold text-[#0f172a]">Daftar Laporan</h2>
              </div>
              <div className="overflow-x-auto">
                {isLoading ? (
                  <div className="p-10 text-center text-slate-500 font-medium animate-pulse">Memuat data tabel...</div>
                ) : filteredReports.length === 0 ? (
                  <div className="p-10 text-center text-slate-400 font-medium text-sm">Tidak ada laporan yang sesuai pencarian.</div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#f8fafc] text-slate-500 text-[11px] font-bold uppercase tracking-wider border-b border-slate-200">
                        <th className="px-6 py-4">ID Laporan</th>
                        <th className="px-6 py-4">Tanggal</th>
                        <th className="px-6 py-4">Lokasi</th>
                        <th className="px-6 py-4">Kategori</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredReports.map((report) => (
                        <tr key={report.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 text-sm text-slate-600 font-medium">#RPT-{report.id}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{formatDate(report.created_at)}</td>
                          <td className="px-6 py-4 text-sm text-slate-600 max-w-[200px] truncate">{report.location?.address_estimate || "Lokasi GPS"}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{report.category}</td>
                          <td className="px-6 py-4">
                            <span className={`text-[9px] px-2.5 py-1 rounded-md font-bold border whitespace-nowrap uppercase tracking-wide
                              ${report.status === 'Menunggu' ? 'bg-red-50 text-red-600 border-red-100' : 
                                report.status === 'Diproses' ? 'bg-amber-50 text-amber-600 border-amber-200' : 
                                'bg-green-50 text-green-600 border-green-100'}`}>
                              {report.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateStatus(report.id, 'Diproses')} disabled={report.status === 'Diproses' || report.status === 'Selesai'} className="text-xs font-bold text-slate-400 hover:text-amber-600 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors">Proses</button>
                              <button onClick={() => updateStatus(report.id, 'Selesai')} disabled={report.status === 'Selesai'} className="text-xs font-bold text-slate-400 hover:text-green-600 disabled:opacity-30 disabled:hover:text-slate-400 transition-colors">Selesai</button>
                              <button onClick={() => confirmDeleteClick(report.id)} className="text-xs font-bold text-slate-400 hover:text-red-600 transition-colors ml-2">Hapus</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}