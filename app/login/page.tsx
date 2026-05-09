'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { loginUser } from '../../lib/api';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Fitur Next.js untuk berpindah halaman
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');
    
    try {
      const response = await loginUser(username, password);
      if (response.success) {
        // SIMPAN TIKET LOGIN DI BROWSER
        localStorage.setItem('isAdminLoggedIn', 'true');
        
        // PINDAHKAN KE HALAMAN DASHBOARD
        router.push('/dashboard');
      } else {
        setLoginError(response.error || 'Akses ditolak.');
      }
    } catch (error) {
      setLoginError('Koneksi ke server gagal. Pastikan database menyala.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f9fb] flex justify-center items-center p-6 font-sans">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.1)] max-w-md w-full border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
        <div className="mb-8 text-center">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          </div>
          <h1 className="text-2xl font-extrabold text-[#0f172a] mb-2">Login Pemerintahan</h1>
          <p className="text-slate-500 text-sm">Masuk untuk mengelola laporan warga.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-5">
          {loginError && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm border border-red-100 text-center font-bold">{loginError}</div>}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Nama Pengguna</label>
            <input required type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Masukkan username" className="w-full border-2 border-slate-200 rounded-xl p-3.5 text-sm focus:ring-0 focus:border-blue-600 outline-none bg-[#f8f9fb] focus:bg-white transition-all" />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Kata Sandi</label>
            <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full border-2 border-slate-200 rounded-xl p-3.5 text-sm focus:ring-0 focus:border-blue-600 outline-none bg-[#f8f9fb] focus:bg-white transition-all" />
          </div>
          <button type="submit" disabled={isLoggingIn} className={`w-full py-4 rounded-xl font-bold text-white shadow-md transition-all mt-4 flex justify-center items-center ${isLoggingIn ? 'bg-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5'}`}>
            {isLoggingIn ? 'Memeriksa Akun...' : 'Masuk ke Sistem'}
          </button>
        </form>
        <div className="mt-6 text-center">
          <Link href="/" className="text-sm font-bold text-slate-400 hover:text-slate-800 transition">← Kembali ke Halaman Warga</Link>
        </div>
      </div>
    </main>
  );
}
