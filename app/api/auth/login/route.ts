import { NextResponse } from 'next/server';
import { db } from '../../../../lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // Mencari akun di database MySQL
    const [rows]: any = await db.query(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );

    // Jika akun ditemukan (jumlah baris lebih dari 0)
    if (rows.length > 0) {
      return NextResponse.json({ success: true, message: 'Login berhasil' });
    } else {
      // Jika tidak ditemukan
      return NextResponse.json({ success: false, error: 'Username atau password salah!' }, { status: 401 });
    }
  } catch (error: any) {
    console.error("💥 ERROR LOGIN:", error.message);
    return NextResponse.json({ success: false, error: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}