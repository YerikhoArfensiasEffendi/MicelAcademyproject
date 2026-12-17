<p align="center">
  <img src="./public/img/cover.jpg" alt="Micell Academy Web Platform Banner" width="100%" />
</p>

<h1 align="center">Micell Academy Web Platform</h1>

<p align="center">
  <strong>Interactive Masterclass &amp; Career Portal</strong><br />
  Portal edukasi digital dan platform pembelajaran terstruktur untuk program pelatihan karir Micell Academy, dilengkapi pemutar materi interaktif, kalkulator target penghasilan, katalog artikel, serta formulir pendaftaran peserta.
</p>

<p align="center">
  <a href="#gambaran-umum">Gambaran Umum</a>
  &nbsp;&middot;&nbsp;
  <a href="#peta-halaman-dan-fitur">Peta Halaman</a>
  &nbsp;&middot;&nbsp;
  <a href="#tumpukan-teknologi">Teknologi</a>
  &nbsp;&middot;&nbsp;
  <a href="#panduan-menjalankan-secara-lokal">Instalasi</a>
  &nbsp;&middot;&nbsp;
  <a href="./LICENSE">Lisensi MIT</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-0A1935?style=flat-square&logo=react&logoColor=38BDF8" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-6.0-0A1935?style=flat-square&logo=vite&logoColor=F5C542" alt="Vite 6" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-153A75?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-F5C542?style=flat-square" alt="Lisensi MIT" />
</p>

---

## Gambaran Umum

**Micell Academy Web Platform** menghadirkan pengalaman belajar digital yang cepat, interaktif, dan terarah bagi peserta pelatihan karir. Antarmuka dibangun dengan React 18 dan Vite, memadukan navigasi gulir halus (*Lenis*), animasi transisi komponen (*Framer Motion*), penyimpanan progres belajar pada peramban lokal, serta integrasi formulir pendaftaran dengan endpoint PHP ringan untuk hosting bersama (*shared hosting* Apache/LiteSpeed).

### Fitur Utama

1. **Halaman Beranda Interaktif:** Menyajikan pemutar rekaman suara mentor asli, kalkulator simulasi target penghasilan, perbandingan jalur transformasi karir, notifikasi aktivitas pendaftaran waktu nyata, serta pilihan paket pembelajaran.
2. **Ruang Kelas & Pemutar Materi:** Memuat silabus lengkap dengan delapan modul utama ditambah modul spreadsheet pendukung, lengkap dengan pemutar video, penanda waktu bab (*chapter timestamps*), daftar periksa praktik tersimpan di peramban lokal, unduhan berkas pendukung, dan profil mentor.
3. **Pusat Artikel & Studi Kasus:** Halaman bacaan editorial berisi panduan karir digital, profil penulis, dan tombol berbagi langsung ke WhatsApp.
4. **Formulir Pendaftaran Komunitas:** Terhubung langsung ke layanan penerima data berbasis PHP native pada direktori `public/api/`.

---

## Peta Halaman dan Fitur

| Halaman | Berkas Komponen | Fungsi Utama |
| :--- | :--- | :--- |
| Beranda | `src/pages/HomePage.jsx` | Presentasi program, audio mentor, kalkulator target, paket belajar, dan formulir pendaftaran |
| Pemutar Materi | `src/pages/MateriPlayerPage.jsx` | Ruang belajar video interaktif dengan penanda waktu bab dan daftar centang progres |
| Detail Silabus | `src/pages/MateriDetailPage.jsx` | Ringkasan kurikulum tiap modul, prasyarat, serta tautan unduhan pendukung |
| Katalog Artikel | `src/pages/BlogPage.jsx` | Daftar bacaan edukasi karir dan studi kasus |
| Detail Artikel | `src/pages/BlogDetailPage.jsx` | Tampilan bacaan penuh dengan profil penulis dan tombol berbagi WhatsApp |

---

## Arsitektur Sistem

```mermaid
flowchart LR
    A[Browser Peserta] --> B[React 18 + React Router + Vite]
    B --> C[Data Silabus & Artikel /src/data]
    B --> D[LocalStorage Progres Belajar]
    B --> E[Endpoint Pendaftaran PHP /public/api]
```

---

## Tumpukan Teknologi

| Kategori | Teknologi | Peran dalam Sistem |
| :--- | :--- | :--- |
| Inti Frontend | React 18, Vite 6, React Router DOM 7 | Perutean halaman tunggal (*SPA*) dan kompilasi bundel cepat |
| Desain & Gerak | Tailwind CSS 3.4, Framer Motion, Lenis | Tata letak responsif, animasi transisi antarmuka, dan gulir halus |
| Manajemen Data & UI | TanStack React Query, Axios, Lucide React, Sonner | Pengelolaan permintaan jaringan, ikon vektor, dan notifikasi toast |
| Backend Pendaftaran | PHP Native (`public/api/`) | Penerima data formulir peserta ringan pada server Apache atau LiteSpeed |

---

## Struktur Direktori

```text
MicelAcademyproject/
├── public/
│   ├── api/                         # Endpoint penerima data formulir (PHP)
│   ├── img/                         # Cover banner & aset gambar antarmuka
│   └── favicon.svg                  # Ikon tab peramban
├── src/
│   ├── components/
│   │   ├── site/                    # Komponen navigasi, header, footer, dan bagian situs
│   │   └── ui/                      # Elemen antarmuka dapat digunakan ulang
│   ├── data/
│   │   ├── modulesData.js           # Katalog silabus 8 modul + spreadsheet
│   │   └── articlesData.js          # Katalog artikel dan studi kasus
│   ├── pages/                       # 5 halaman utama aplikasi
│   ├── App.jsx                      # Definisi rute dan tata letak utama
│   └── main.jsx                     # Titik masuk aplikasi React
├── index.html                       # Dokumen HTML utama
├── package.json                     # Skrip proyek & dependensi
├── vite.config.js                   # Konfigurasi Vite
├── LICENSE                          # Lisensi MIT
└── README.md                        # Dokumentasi proyek
```

---

## Panduan Menjalankan Secara Lokal

1. Kloning repositori dan masuk ke folder proyek:

```bash
git clone https://github.com/YerikhoArfensiasEffendi/MicelAcademyproject.git
cd MicelAcademyproject
```

2. Pasang dependensi:

```bash
npm install
```

3. Jalankan server pengembangan lokal:

```bash
npm run dev
```

4. Bangun berkas produksi untuk diterapkan ke server Apache atau LiteSpeed:

```bash
npm run build
npm run preview
```

---

## Pengembang dan Lisensi

Dirancang dan dikembangkan oleh **[Yerikho Arfensias Effendi](https://github.com/YerikhoArfensiasEffendi)**.

Proyek ini didistribusikan di bawah ketentuan **MIT License**. Informasi lengkap tersedia pada berkas [LICENSE](./LICENSE).

Hak cipta &copy; 2026 **Yerikho Arfensias Effendi**.
