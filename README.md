# Micell Academy Web Platform

Portal edukasi modern dan platform pembelajaran digital untuk program pelatihan karir Micell Academy. Proyek ini memuat antarmuka pengguna interaktif, pemutar materi video, katalog artikel edukasi, serta formulir pengumpulan data calon peserta.

## Fitur Utama

1. Halaman Beranda Interaktif
Memuat tata letak visual modern, pemutar rekaman audio bersuara asli dari mentor, simulasi kalkulator target penghasilan, perbandingan transformasi karir, notifikasi aktivitas pendaftaran waktu nyata, serta dua pilihan paket pembelajaran.

2. Ruang Kelas dan Pemutar Materi
Memuat silabus lengkap dengan delapan materi utama serta materi spreadsheet tambahan. Setiap materi memiliki halaman tersendiri dengan pemutar video, daftar penanda waktu bab, daftar periksa praktik yang tersimpan pada penyimpanan peramban lokal, dokumen pendukung yang dapat diunduh, serta daftar mentor pembimbing.

3. Pusat Bacaan dan Artikel
Halaman editorial untuk membaca studi kasus serta panduan karir digital secara lengkap, dilengkapi tombol berbagi ke WhatsApp dan profil penulis.

4. Integrasi Formulir Pendaftaran
Formulir pendaftaran komunitas yang langsung terhubung ke sistem penyimpanan data backend sederhana berbasis PHP pada folder public api.

## Teknologi yang Digunakan

1. React versi 18 dan Vite
2. Tailwind CSS dan PostCSS
3. Framer Motion untuk animasi tata letak
4. Lenis untuk navigasi gulir layar halus
5. Lucide React untuk ikon visual
6. Sonner untuk notifikasi popup
7. PHP native untuk endpoint penerima data

## Struktur Proyek

```text
MicelAcademyproject/
  public/
    api/
    img/
    favicon.svg
  src/
    components/
      site/
      ui/
    data/
      modulesData.js
      articlesData.js
    pages/
      HomePage.jsx
      MateriPlayerPage.jsx
      MateriDetailPage.jsx
      BlogPage.jsx
      BlogDetailPage.jsx
    App.jsx
    App.css
    index.css
    main.jsx
  index.html
  package.json
  tailwind.config.js
  vite.config.js
```

## Panduan Menjalankan Proyek

1. Pasang dependensi proyek
```bash
npm install
```

2. Jalankan server lokal pengembangan
```bash
npm run dev
```

3. Lakukan kompilasi untuk produksi
```bash
npm run build
```

4. Tinjau hasil kompilasi
```bash
npm run preview
```

## Penerapan ke Server

Kompilasi kode menggunakan perintah npm run build lalu salin berkas di dalam folder hasil kompilasi ke folder publik server web hosting yang mendukung Apache atau LiteSpeed.

## Lisensi

Proyek ini didistribusikan menggunakan Lisensi MIT. Keterangan lengkap dapat dilihat pada berkas LICENSE.
