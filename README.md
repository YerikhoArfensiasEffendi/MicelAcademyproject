# Micell Academy — Digital Learning & Career Masterclass Platform

Platform web interaktif dan portal edukasi modern untuk program pembelajaran praktikal **Micell Academy: Blueprint Keluar Dari Gaji UMR 3.0**. Dirancang dengan estetika *Obsidian Charcoal & Neon Green*, performa tinggi, animasi halus (*smooth scrolling*), serta navigasi modular tanpa popup berlebih.

---

## 🌟 Fitur Utama

### 1. Landing Page Interaktif & Berkonversi Tinggi
* **Hero Section Sinematik:** Wallpaper latar foto bergradasi halus menyatu dengan grid signature, judul berorientasi dampak, dan *Founder Audio Player* dengan visualisasi waveform.
* **Auto-Hide Header Navigasi:** Navbar pintar yang otomatis tersembunyi saat scroll ke bawah dan muncul seketika saat scroll ke atas.
* **Income Simulator Calculator:** Kalkulator interaktif untuk menghitung potensi percepatan finansial dan nilai jam kerja riil.
* **Before vs After Transformation:** Komponen visual interaktif membandingkan kondisi kerja konvensional vs pekerja mandiri berdaya ungkit (*leverage*).
* **Live Community Activity Ticker:** Ticker notifikasi aktivitas bergabung komunitas secara real-time di pojok kiri bawah.
* **2-Tier Pricing Comparison:** Kartu perbandingan paket *Inner Circle Community* vs *Full Digital Workshop + VIP Community*.
* **Lead Capture & Database Modal:** Formulir pendaftaran komunitas terintegrasi langsung ke sistem penyimpanan backend.

### 2. Classroom & Video Player Mandiri (`/materi` & `/materi/:id`)
* **Katalog Modul Lengkap:** 8 Modul Inti + Bonus Master Spreadsheet Toolkit dengan filter kategori cepat.
* **Dedicated Standalone Pages:** Setiap modul memiliki halaman penuh tersendiri (bukan popup) dengan URL unik.
* **Cinema Video Player Full HD:** Player video interaktif dengan kontrol kecepatan (*1x, 1.25x, 1.5x*), timeline scrubber, tombol ulang, dan tombol *Tandai Selesai*.
* **Video Chapter Timestamps:** Daftar bab dengan penunjuk waktu yang dapat diklik langsung untuk melompat ke pembahasan tertentu.
* **Interactive Action Checklist:** Daftar aksi praktik langkah-demi-langkah dengan status checklist tersimpan otomatis di browser (`localStorage`).
* **Downloadable Assets:** Download langsung file kerja `.xlsx`, panduan `.pdf`, dan template dokumen kontrak.
* **Mentor Directory & Jadwal Belajar:** Widget kalender belajar dan daftar profil instruktur terverifikasi.

### 3. Insights & Editorial Blog Hub (`/blog` & `/blog/:id`)
* **Halaman Artikel Editorial Penuh:** Tata letak bacaan majalah digital yang nyaman untuk studi kasus dan analisis karir.
* **Quick Share:** Tombol sekali klik untuk berbagi artikel ke WhatsApp dan menyalin tautan.
* **Author Card & Navigasi Runtut:** Bio penulis terverifikasi serta navigasi ke artikel sebelumnya dan selanjutnya.

### 4. Backend Ringan & Portabel (`public/api`)
* **`leads.php`:** Endpoint penerima lead (Nama, WhatsApp, Email, Peminatan) yang otomatis menyimpan data ke file CSV berformat UTF-8 BOM (siap buka di Microsoft Excel & Google Sheets) dan JSON.
* **`registrations.php`:** Endpoint pencatatan registrasi peserta program.
* **`export-leads.php`:** Endpoint ekspor data lead secara aman.
* **`.htaccess`:** Konfigurasi LiteSpeed / Apache lengkap dengan kompresi Gzip/Deflate, caching aset statis, proteksi direktori data, dan rewrite rules untuk Single Page Application (SPA).

---

## 🛠️ Tech Stack

* **Frontend Framework:** [React 18](https://react.dev/) + [Vite 6](https://vitejs.dev/)
* **Routing:** [React Router v7](https://reactrouter.com/)
* **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) + PostCSS + Autoprefixer
* **Motion & Animation:** [Framer Motion](https://www.framer.com/motion/)
* **Smooth Scrolling:** [Lenis](https://lenis.darkroom.engineering/)
* **Icons:** [Lucide React](https://lucide.dev/) + Custom SVG Brand Icons (WhatsApp, Verified Seal, dll.)
* **Notification / Toast:** [Sonner](https://sonner.emilkowal.ski/)
* **Backend API:** Native PHP (Serverless / Shared Hosting / cPanel / VPS compatible)

---

## 📁 Struktur Direktori

```text
MicelAcademyproject/
├── public/
│   ├── api/                     # Backend PHP endpoints (leads, registrations)
│   ├── img/                     # Aset foto & thumbnail visual
│   ├── .htaccess                # Konfigurasi Apache / LiteSpeed & SPA Rewriting
│   └── favicon.svg              # Favicon resmi
├── src/
│   ├── components/
│   │   ├── site/                # Komponen landing page (Hero, Nav, Reviews, dll.)
│   │   └── ui/                  # Komponen UI dasar (Sonner Toaster)
│   ├── data/
│   │   ├── modulesData.js       # Database konten silabus & materi belajar
│   │   └── articlesData.js      # Database artikel, studi kasus, & insights
│   ├── pages/
│   │   ├── HomePage.jsx         # Landing page utama
│   │   ├── MateriPlayerPage.jsx # Indeks katalog Classroom
│   │   ├── MateriDetailPage.jsx # Halaman materi mandiri + Video Player
│   │   ├── BlogPage.jsx         # Indeks artikel Insights
│   │   └── BlogDetailPage.jsx   # Halaman artikel editorial penuh
│   ├── App.jsx                  # Main router & app container
│   ├── App.css                  # Style kustom, efek neon & grid background
│   ├── index.css                # Tailwind directives & base layers
│   └── main.jsx                 # Entry point React
├── index.html                   # HTML template
├── package.json                 # Dependency & build scripts
├── tailwind.config.js           # Konfigurasi tema & warna kustom
└── vite.config.js               # Konfigurasi Vite bundler
```

---

## 🚀 Memulai (Local Development)

### 1. Prasyarat
* Node.js v18.0 atau lebih tinggi
* npm atau pnpm / yarn

### 2. Instalasi Dependensi
```bash
git clone https://github.com/YerikhoArfensiasEffendi/MicelAcademyproject.git
cd MicelAcademyproject
npm install
```

### 3. Menjalankan Server Development
```bash
npm run dev
```
Buka browser di `http://localhost:5173` (atau port yang ditampilkan di terminal).

### 4. Build untuk Produksi
```bash
npm run build
```
Hasil build yang optimal dan siap deploy akan dihasilkan di folder `dist/`.

### 5. Preview Hasil Build
```bash
npm run preview
```

---

## 🌐 Panduan Deployment

### Shared Hosting / cPanel / LiteSpeed:
1. Jalankan `npm run build`.
2. Unggah seluruh isi folder `dist/` ke direktori `public_html` domain Anda.
3. Pastikan file `.htaccess` ikut terunggah agar routing SPA (`/materi`, `/materi/:id`, `/blog`, dll.) berjalan mulus tanpa error 404.
4. Pastikan folder `public_html/api/` memiliki hak akses tulis (*write permission*) untuk menyimpan file data leads.

---

## 📄 Lisensi
Hak Cipta © 2026 Micell Academy. Seluruh hak cipta dilindungi undang-undang.
