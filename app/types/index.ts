export type ReportStatus = 'Menunggu' | 'Diproses' | 'Selesai';
export type ReportCategory = 'Infrastruktur' | 'Fasilitas Publik' | 'Lingkungan' | 'Lainnya';

export interface Location {
  lat: number;
  lng: number;
  address_estimate: string;
}

export interface InfraSyncReport {
  id: number;
  title: string;
  category: ReportCategory;
  description: string;
  location: Location;
  status: ReportStatus;
  photo_url: string;
  created_at: string;
}