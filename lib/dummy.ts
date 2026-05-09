import { InfraSyncReport } from "../app/types";

export const dummyReports: InfraSyncReport[] = [
  {
      id: 1,
      title: "Lampu Lalu Lintas Mati",
      category: "Fasilitas Publik",
      description: "Lampu merah di persimpangan Tugu Muda mati total, arus lalu lintas sangat kacau.",
      location: {
        lat: -6.983944,
        lng: 110.409389,
        address_estimate: "Kawasan Tugu Muda, Semarang"
      },
      status: "Diproses",
      photo_url: "https://images.unsplash.com/photo-1515022352822-4217316719dc?q=80&w=600",
      created_at: "2026-05-07T08:15:00Z"
    },
    {
      id: 2,
      title: "Jalan Amblas",
      category: "Infrastruktur",
      description: "Aspal amblas sekitar kedalaman 15cm, sangat berbahaya bagi pengendara roda dua.",
      location: {
        lat: -6.975412,
        lng: 110.415281,
        address_estimate: "Jl. Pemuda, Semarang Tengah"
      },
      status: "Menunggu",
      photo_url: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?q=80&w=600",
      created_at: "2026-05-07T09:30:00Z"
    }
  ];