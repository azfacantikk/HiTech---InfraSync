This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


infrasync-app/
├── app/                      # Direktori utama untuk routing (Next.js App Router)
│   ├── page.tsx              # Halaman Utama (Landing page + Peta Interaktif)
│   ├── layout.tsx            # Wrapper layout global (Navbar, Footer)
│   ├── globals.css           # File CSS utama (Konfigurasi dasar Tailwind ada di sini)
│   ├── lapor/                # Route: /lapor
│   │   └── page.tsx          # Halaman formulir laporan untuk warga
│   └── dashboard/            # Route: /dashboard
│       └── page.tsx          # Halaman admin (tabel status laporan)
│
├── components/               # Potongan UI/UX yang bisa digunakan berulang kali
│   ├── MapView.tsx           # Komponen peta (misal menggunakan react-leaflet)
│   ├── ReportCard.tsx        # Komponen kartu untuk menampilkan ringkasan laporan
│   ├── ReportForm.tsx        # Komponen formulir input untuk warga
│   └── ui/                   # Komponen elemen kecil (Button, Input, Badge, Modal)
│
├── lib/                      # Fungsi utilitas dan logic pemanggilan API
│   ├── api.ts                # Fungsi fetcher (getReports, submitReport)
│   └── utils.ts              # Fungsi pembantu (misal: format tanggal, format mata uang)
│
├── types/                    # Definisi tipe data TypeScript
│   └── report.ts             # Interface InfraSyncReport, Location, dll
│
├── public/                   # Folder untuk aset statis (bisa diakses langsung dari URL)
│   ├── images/               # Logo aplikasi, aset ilustrasi
│   └── markers/              # Ikon pin kustom untuk peta (merah, kuning, hijau)
│
├── tailwind.config.ts        # Konfigurasi tema Tailwind (warna utama, font, dll)
├── tsconfig.json             # Konfigurasi aturan TypeScript
└── package.json              # Daftar dependensi library (Next, React, Leaflet, dll)