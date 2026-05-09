import { InfraSyncReport } from "../app/types";

export async function getReports(): Promise<InfraSyncReport[]> {
  const res = await fetch('/api/reports', {
    cache: 'no-store',
    headers: {
      'ngrok-skip-browser-warning': 'true'
    }
  });

  if (!res.ok) throw new Error('Gagal mengambil data');
  
  const data = await res.json();
  
  return data.map((item: any) => {
    let realAddress = "Lokasi terdeteksi";
    try {
      const parsedLocation = typeof item.location === 'string' ? JSON.parse(item.location) : item.location;
      if (parsedLocation && parsedLocation.address_estimate) {
        realAddress = parsedLocation.address_estimate;
      } else if (typeof item.location === 'string') {
        realAddress = item.location; 
      }
    } catch (e) {
      console.error("Gagal membaca alamat", e);
    }

    return {
      ...item,
      location: {
        lat: parseFloat(item.latitude),
        lng: parseFloat(item.longitude),
        address_estimate: realAddress 
      }
    };
  });
}

export async function submitReport(data: any) {
    const res = await fetch('/api/reports', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  
    const text = await res.text();
    
    try {
      return JSON.parse(text);
    } catch (error) {
      console.error("Jawaban aneh dari server:", text);
      throw new Error("Server menolak data (Mungkin ukuran foto masih terlalu besar).");
    }
}

export async function updateReportStatus(id: number, status: string) {
    const res = await fetch('/api/reports', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    return res.json();
}

export async function deleteReport(id: number) {
    const res = await fetch('/api/reports', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return res.json();
}

export async function loginUser(username: string, password: string) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}