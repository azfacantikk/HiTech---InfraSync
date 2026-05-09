'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';

export default function LaporPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Infrastruktur');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Terdeteksi otomatis (GPS)');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  
  // STATE UNTUK MULTIPLE FOTO
  const [images, setImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // FUNGSI MENAMBAH FOTO (BISA LEBIH DARI SATU)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      
      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      
      setImages(prev => [...prev, ...newFiles]);
      setPreviewUrls(prev => [...prev, ...newPreviews]);
    }
  };

  // FUNGSI MENGHAPUS FOTO TERTENTU
  const removeImage = (indexToRemove: number) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
    setPreviewUrls(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  // FUNGSI MENCARI LOKASI GPS ASLI (REAL-TIME) & NAMA JALAN
  const getGPSLocation = () => {
    if (!navigator.geolocation) {
      setLocation('Browser Anda tidak mendukung fitur GPS');
      return;
    }

    setLocation('Mencari satelit GPS... (Pastikan klik "Izinkan/Allow")');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const currentLat = position.coords.latitude.toFixed(6);
        const currentLng = position.coords.longitude.toFixed(6);
        
        setLat(currentLat);
        setLng(currentLng);
        setLocation(`${currentLat}, ${currentLng} (Menerjemahkan alamat...)`);
        
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${currentLat}&lon=${currentLng}`);
          const data = await response.json();
          
          if (data && data.display_name) {
            const shortAddress = data.display_name.split(',').slice(0, 3).join(',');
            setLocation(shortAddress.trim());
          } else {
            setLocation(`Lokasi Akurat: ${currentLat}, ${currentLng}`);
          }
        } catch (error) {
          setLocation(`Lokasi Akurat: ${currentLat}, ${currentLng}`);
        }
      },
      (error) => {
        console.error("Error GPS:", error);
        setLocation('Akses lokasi ditolak atau gagal. Mohon izinkan GPS di browser.');
      },
      { 
        enableHighAccuracy: true, 
        timeout: 10000, 
        maximumAge: 0 
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('category', category);
      formData.append('description', description);
      formData.append('location', location); 
      
      // Kirim koordinat asli dari GPS
      formData.append('latitude', lat); 
      formData.append('longitude', lng);

      images.forEach((file) => {
        formData.append('images', file);
      });

      const response = await fetch('/api/reports', {
        method: 'POST',
        body: formData, 
      });

      if (response.ok) {
        setIsSubmitting(false);
        setIsSuccess(true);
        
        setTimeout(() => {
          router.push('/');
        }, 2000);
      } else {
        console.error("Gagal menyimpan ke database, cek console API");
        setIsSubmitting(false);
      }
      
    } catch (error) {
      console.error("Error jaringan saat mengirim laporan:", error);
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="flex h-screen bg-[#f8f9fb] overflow-hidden font-sans">
      
      <Sidebar isAdmin={false} />

      <main className="flex-1 flex flex-col overflow-y-auto relative">
        
        <header className="flex justify-between items-center bg-white p-5 border-b border-slate-200 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <Link href="/" className="w-10 h-10 bg-slate-50 text-slate-500 rounded-full flex items-center justify-center hover:bg-slate-100 hover:text-[#0f172a] transition-colors border border-slate-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            </Link>
            <div>
              <h2 className="font-bold text-[#0f172a] text-lg leading-tight">Buat Laporan Baru</h2>
              <p className="text-xs text-slate-500 font-medium">Data dan foto yang Anda masukkan akan langsung terverifikasi oleh sistem.</p>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-10">
          <div className="max-w-3xl mx-auto">
            
            {isSuccess ? (
              <div className="bg-white p-10 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 text-center animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h2 className="text-2xl font-extrabold text-[#0f172a] mb-2">Laporan Berhasil Terkirim!</h2>
                <p className="text-slate-500 mb-8">Terima kasih atas partisipasi Anda. RT/Pemerintah setempat akan segera menindaklanjuti laporan ini.</p>
                <div className="w-8 h-8 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
                <p className="text-xs text-slate-400 mt-4 font-bold uppercase tracking-wider">Mengalihkan ke Dashboard...</p>
              </div>
            ) : (

              /* 🚀 PELINDUNG DITAMBAHKAN DI FORM DAN INPUT BAWAH SINI */
              <form suppressHydrationWarning onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 space-y-6">
                
                {/* 1. Judul */}
                <div>
                  <label className="block text-sm font-bold text-[#0f172a] mb-2">Judul Masalah</label>
                  <input suppressHydrationWarning required type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Contoh: Jalan Berlubang Parah di Jl. Pemuda" className="w-full border-2 border-slate-200 rounded-xl p-3.5 text-sm focus:ring-0 focus:border-blue-600 outline-none bg-[#f8f9fb] focus:bg-white transition-all font-medium" />
                </div>

                {/* 2. Kategori */}
                <div>
                  <label className="block text-sm font-bold text-[#0f172a] mb-2">Kategori Laporan</label>
                  <select suppressHydrationWarning value={category} onChange={(e) => setCategory(e.target.value)} className="w-full border-2 border-slate-200 rounded-xl p-3.5 text-sm focus:ring-0 focus:border-blue-600 outline-none bg-[#f8f9fb] focus:bg-white transition-all font-medium appearance-none">
                    <option value="Infrastruktur">Infrastruktur (Jalan, Jembatan)</option>
                    <option value="Fasilitas Publik">Fasilitas Publik (Penerangan, Taman)</option>
                    <option value="Lingkungan">Lingkungan (Sampah, Selokan)</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                {/* 3. Deskripsi */}
                <div>
                  <label className="block text-sm font-bold text-[#0f172a] mb-2">Deskripsi Detail</label>
                  <textarea suppressHydrationWarning required value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Jelaskan detail kondisinya, seberapa parah, dan sejak kapan..." className="w-full border-2 border-slate-200 rounded-xl p-3.5 text-sm focus:ring-0 focus:border-blue-600 outline-none bg-[#f8f9fb] focus:bg-white transition-all font-medium resize-none"></textarea>
                </div>

                {/* 4. GPS Koordinat */}
                <div>
                  <label className="block text-sm font-bold text-[#0f172a] mb-2">Titik Koordinat (GPS)</label>
                  <div className="flex gap-3">
                    <div className="flex-1 border-2 border-slate-200 rounded-xl p-3.5 text-sm bg-[#f8f9fb] flex items-center gap-3">
                      <span className="text-blue-500"><svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg></span>
                      <span suppressHydrationWarning className="font-bold text-slate-600">{location}</span>
                    </div>
                    <button type="button" onClick={getGPSLocation} className="px-5 bg-white border-2 border-slate-200 text-[#0f172a] font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-sm text-sm whitespace-nowrap">
                      Perbarui Titik
                    </button>
                  </div>
                </div>

                {/* 5. MULTIPLE UPLOAD FOTO */}
                <div>
                  <label className="block text-sm font-bold text-[#0f172a] mb-2">Unggah Bukti Foto (Bisa Lebih dari 1)</label>
                  
                  <div 
                    onClick={() => fileInputRef.current?.click()} 
                    className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all group"
                  >
                    <div className="w-14 h-14 bg-slate-100 text-slate-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                    </div>
                    <p className="font-bold text-[#0f172a] text-sm">Klik untuk memilih foto kerusakan</p>
                    <p className="text-xs text-slate-500 mt-1 font-medium">Mendukung orientasi Landscape & Portrait (Otomatis menyesuaikan)</p>
                  </div>
                  
                  <input suppressHydrationWarning type="file" multiple accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />

                  {/* GALERI PREVIEW FOTO */}
                  {previewUrls.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 animate-in fade-in duration-300">
                      {previewUrls.map((url, index) => (
                        <div key={index} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 shadow-sm group bg-slate-100">
                          <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                          <button 
                            type="button" 
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 w-7 h-7 bg-white/90 backdrop-blur text-red-600 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-50"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-100 flex gap-4">
                  <Link href="/" className="flex-1 py-4 text-center rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                    Batal
                  </Link>
                  <button 
                    type="submit" 
                    disabled={isSubmitting || previewUrls.length === 0 || !lat || !lng} 
                    className={`flex-[2] py-4 rounded-xl font-bold text-white shadow-md transition-all ${isSubmitting || previewUrls.length === 0 || !lat || !lng ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5'}`}>
                    {isSubmitting ? 'Mengirim Laporan...' : 'Kirim Laporan Resmi'}
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}