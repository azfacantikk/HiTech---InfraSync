import { NextResponse } from 'next/server';
import { db } from '../../../lib/db';
import { writeFile, mkdir } from 'fs/promises';
import  path  from 'path';

// FUNGSI GET: Mengambil data untuk Dashboard
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM reports ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    console.error("ERROR GET REPORTS:", error.message);
    return NextResponse.json({ error: 'Terjadi kesalahan server' }, { status: 500 });
  }
}

// FUNGSI POST: Menerima laporan baru
export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Ambil data teks
    const title = formData.get('title') as string;
    const category = formData.get('category') as string;
    const description = formData.get('description') as string;
    
    // PENTING: Bungkus kembali lokasi ke format JSON agar Peta bisa membacanya!
    const rawLocation = formData.get('location') as string;
    const locationString = JSON.stringify({ address_estimate: rawLocation });

    const latitude = formData.get('latitude') as string;
    const longitude = formData.get('longitude') as string;
    const status = 'Menunggu';

    // Ambil file foto
    const images = formData.getAll('images') as File[];
    const file = images[0]; 

    // 1. SIMPAN FOTO KE SERVER
    let photoUrl = ''; 
    
    if (file && file.size > 0) {
      const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
      const filename = `${uniqueSuffix}-${file.name.replace(/\s+/g, '_')}`;
      const relativePath = `/uploads/${filename}`; 
      
      const uploadDir = path.join(process.cwd(), 'public/uploads');
      const filePath = path.join(uploadDir, filename);

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      await mkdir(uploadDir, { recursive: true }); 
      await writeFile(filePath, buffer);
      
      photoUrl = relativePath;
    }

    // 2. SIMPAN KE MYSQL
    const [result]: any = await db.query(
      'INSERT INTO reports (title, category, description, status, location, latitude, longitude, photo_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, category, description, status, locationString, latitude, longitude, photoUrl]
    );

    return NextResponse.json({ success: true, id: result.insertId });
    
  } catch (error: any) {
    console.error("ERROR DATABASE INSERT:", error.message);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'ID dan status diperlukan' }, { status: 400 });
    }

    // Perintah SQL untuk memperbarui kolom status berdasarkan ID
    await db.query(
      'UPDATE reports SET status = ? WHERE id = ?',
      [status, id]
    );

    return NextResponse.json({ success: true, message: 'Status berhasil diperbarui' });
  } catch (error: any) {
    console.error("ERROR UPDATE STATUS:", error.message);
    return NextResponse.json({ success: false, error: 'Gagal memperbarui status' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: 'ID diperlukan' }, { status: 400 });
    }

    await db.query(
      'DELETE FROM reports WHERE id = ?',
      [id]
    );

    return NextResponse.json({ success: true, message: 'Laporan berhasil dihapus' });
  } catch (error: any) {
    console.error("ERROR DELETE REPORT:", error.message);
    return NextResponse.json({ success: false, error: 'Gagal menghapus laporan' }, { status: 500 });
  }
}