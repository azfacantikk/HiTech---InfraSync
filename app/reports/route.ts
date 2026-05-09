import { NextResponse } from 'next/server';
import { db } from '../../lib/db';

export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM reports ORDER BY created_at DESC');
    return NextResponse.json(rows);
  } catch (error: any) {
    console.error("💥 ERROR GET DATA:", error.message);
    return NextResponse.json({ error: 'Gagal mengambil data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, category, description, latitude, longitude, photo_url } = body;

    console.log("Menerima Laporan Baru:", title); // Indikator di terminal

    const [result] = await db.query(
      'INSERT INTO reports (title, category, description, latitude, longitude, photo_url) VALUES (?, ?, ?, ?, ?, ?)',
      [title, category, description, latitude, longitude, photo_url]
    );

    return NextResponse.json({ message: 'Laporan tersimpan', id: (result as any).insertId });
  } catch (error: any) {
    // INI AKAN MEMUNCULKAN PESAN ERROR ASLI DI TERMINAL VS CODE!
    console.error("💥 ERROR DATABASE MYSQL:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    await db.query(
      'UPDATE reports SET status = ? WHERE id = ?',
      [status, id]
    );

    return NextResponse.json({ message: 'Status berhasil diperbarui' });
  } catch (error: any) {
    return NextResponse.json({ error: 'Gagal memperbarui status' }, { status: 500 });
  }
}

// Tambahkan ini di baris paling bawah app/api/reports/route.ts

export async function DELETE(request: Request) {
    try {
      const body = await request.json();
      const { id } = body;
  
      await db.query('DELETE FROM reports WHERE id = ?', [id]);
  
      return NextResponse.json({ message: 'Laporan berhasil dihapus' });
    } catch (error: any) {
      console.error("💥 ERROR DELETE:", error.message);
      return NextResponse.json({ error: 'Gagal menghapus laporan' }, { status: 500 });
    }
  }