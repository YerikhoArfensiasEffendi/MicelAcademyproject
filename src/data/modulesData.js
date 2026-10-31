export const MODULES_DATA = [
  {
    id: "modul-01",
    num: "01",
    category: "Mindset & Keuangan",
    badgeIcon: "💼",
    title: "Mindset & Realitas Finansial 2026",
    priceTag: "FREE",
    rating: "5.0",
    date: "15 Oktober 2026",
    duration: "18:42",
    tags: ["Mindset", "Leverage", "Keuangan", "Kalkulasi UMR"],
    image: "/img/workspace.jpg",
    description: "Membedah jebakan rutinitas 9-to-5, inflasi riil vs kenaikan upah, dan mengapa lembur secara matematis tidak akan pernah membuatmu menyentuh angka 2 digit.",
    overviewLong: `
Banyak pekerja kantoran di kota besar terjebak dalam ilusi 'kerja keras konvensional'. Kita diajarkan sejak bangku sekolah bahwa kunci kenaikan karir adalah datang paling pagi, pulang paling malam, dan tidak pernah menolak lembur.

Namun mari kita lihat angka riil di lapangan pada tahun 2026:
Kenaikan upah minimum rata-rata berkisar 3% - 6% per tahun. Di sisi lain, inflasi riil untuk kebutuhan hidup dasar seperti sewa tempat tinggal, transportasi harian, dan pangan bergizi di kawasan perkotaan melonjak 8% - 12%. 

Secara matematis, jika kamu hanya mengandalkan jam kerja 1:1 (menukar waktu dengan uang tetap), daya belimu justru menurun setiap tahun meski gajimu naik sedikit di atas kertas. Di modul ini, kita akan membongkar konsep **Leverage (Daya Ungkit)**: bagaimana mengalihkan fokus dari sekadar 'bekerja lebih lama' menjadi 'membangun aset solusi' yang bisa dihargai berkali-kali lipat tanpa menambah jam kerja fisik.
    `,
    chapters: [
      { time: "00:00", title: "Pendahuluan: Kenapa Lembur Bukan Solusi Jangka Panjang" },
      { time: "03:45", title: "Matematika Inflasi Riil vs Kenaikan Gaji Pokok 2026" },
      { time: "08:12", title: "Kalkulasi Nilai Jam Kerja Riil (Gaji Bersih vs Macet & Energi)" },
      { time: "12:30", title: "3 Pilar Daya Ungkit (Leverage Pengetahuan, Media, dan Kode/AI)" },
      { time: "16:15", title: "Langkah Aksi Pertama: Mengunci Slot 90 Menit Sepulang Kantor" }
    ],
    keyTakeaways: [
      "Lembur fisik memiliki batas plafon biologis 24 jam sehari. Leverage tidak memiliki batas plafon.",
      "Nilai jam kerjamu saat ini kemungkinan hanya Rp 25.000 - Rp 35.000/jam jika dihitung dengan waktu perjalanan dan persiapan kerja.",
      "Untuk tembus ke angka 2 digit (Rp 10.000.000+), kamu wajib memiliki minimal 1 keahlian yang dihargai berdasarkan dampak bisnis, bukan absensi jempol."
    ],
    steps: [
      "Hitung Nilai Jam Kerja Nyata: Buka template kalkulator dan bagi total penghasilan bersih dengan total jam komitmen kerja (termasuk macet & lembur).",
      "Identifikasi Titik Bocor Energi: Catat aktivitas 3 jam pertama sepulang kantor selama 5 hari kerja terakhir.",
      "Kunci Slot 90 Menit: Alokasikan waktu konsisten pukul 20.00 - 21.30 WIB setiap malam khusus untuk belajar tanpa menyentuh feed media sosial.",
      "Tentukan Target 2 Digit Realistis: Pecah target Rp 10 - 20 juta menjadi target mingguan yang terukur (misal: 2 project sampingan x Rp 3 juta/bulan)."
    ],
    practicalCase: `
**Studi Kasus Alumni: Hendra (27 Tahun) - Staf Operasional di Cikarang**
* **Kondisi Awal:** Gaji pokok Rp 5.400.000. Mengambil lembur 30 jam sebulan demi tambahan Rp 1.500.000. Fisik drop, sering migrain, dan tidak punya waktu bersama keluarga.
* **Tindakan Modul 1:** Menghentikan lembur yang tidak wajib. Mengamankan slot 90 menit pukul 20.30 - 22.00 untuk mempelajari sistem dashboard inventory otomatis.
* **Hasil 4 Bulan Kemudian:** Mendapatkan 2 klien UMKM distributor sparepart motor dengan sistem retainer Rp 2.500.000/bulan per klien. Total pendapatan meningkat menjadi Rp 10.400.000 tanpa merusak kesehatan.
    `,
    resources: [
      { name: "Kalkulator Nilai Jam Kerja & Target 2 Digit.xlsx", type: "sheet", size: "142 KB" },
      { name: "Mindmap Blueprint Transisi UMR 3.0.pdf", type: "pdf", size: "1.2 MB" },
      { name: "Template Pelacak Kebiasaan 90 Menit Harian.pdf", type: "pdf", size: "480 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana jika saya pulang kantor sudah capek sekali dan tidak kuat mikir?",
        a: "Jangan langsung memaksakan belajar 3 jam sekaligus. Cukup mulai dengan 30 menit micro-learning. Kuncinya adalah frekuensi harian, bukan durasi maraton yang memicu burnout."
      },
      {
        q: "Apakah saya harus keluar dari kantor saat ini juga?",
        a: "Sangat TIDAK disarankan! Pertahankan pekerjaan utamamu sebagai safety net (penjamin kebutuhan dapur) selagi kamu membangun keahlian sampingan di waktu senggang."
      },
      {
        q: "Kapan waktu yang paling tepat untuk mulai mengejar klien?",
        a: "Setelah kamu menyelesaikan Modul 2 (Audit Skill) dan Modul 3 (Proof of Work), biasanya di minggu ke-4 sampai ke-6 sejak mulai belajar."
      }
    ],
    prevId: null,
    nextId: "modul-02"
  },
  {
    id: "modul-02",
    num: "02",
    category: "Skill & Portofolio",
    badgeIcon: "🎯",
    title: "Audit Skill Pribadi & Validasi Market",
    priceTag: "FREE",
    rating: "4.9",
    date: "18 Oktober 2026",
    duration: "24:15",
    tags: ["Audit Skill", "Validasi", "UMKM", "Skill-Stacking"],
    image: "/img/learning.jpg",
    description: "Cara membedah pengalaman kerja harianmu saat ini dan mengidentifikasi 1 spesialisasi bernilai komersial tinggi yang dicari pemilik bisnis UMKM dan startup.",
    overviewLong: `
Kesalahan paling umum pekerja yang ingin menambah penghasilan adalah mengira mereka harus mulai dari nol belajar coding rumit atau desain grafis tingkat dewa.

Faktanya, sebagian besar pemilik bisnis UMKM di Indonesia tidak butuh teknologi canggih tingkat Silicon Valley. Mereka butuh orang yang bisa merapikan kekacauan operasional harian mereka: stok barang yang sering selisih, pesan WhatsApp calon pembeli yang tidak sempat dibalas, atau laporan keuangan yang masih dicatat di buku tulis kusut.

Di modul ini, kamu akan membedah pekerjaan harianmu saat ini dan menerapkan konsep **Skill-Stacking**: menggabungkan 2 keahlian dasar menjadi 1 penawaran spesifik bernilai komersial jutaan rupiah.
    `,
    chapters: [
      { time: "00:00", title: "Mitos 'Harus Jago Koding' untuk Dapat Gaji 2 Digit" },
      { time: "04:20", title: "Framework Skill-Stacking: Formula 1 + 1 = 10x Value" },
      { time: "09:50", title: "Riset Keluhan Pemilik UMKM di Media Sosial & Komunitas Bisnis" },
      { time: "16:00", title: "Memilih 1 Spesialisasi High-Demand Tanpa Saingan Berdarah" },
      { time: "21:10", title: "Validasi Ide dalam 48 Jam Sebelum Bikin Materi Apapun" }
    ],
    keyTakeaways: [
      "Keahlian biasa jika dikemas sebagai pemecah masalah omzet akan dihargai mahal.",
      "Kombinasi skill (misal: Admin Excel + Otomasi Pesan WhatsApp) jauh lebih langka dan bernilai daripada orang yang hanya bisa Excel sendirian.",
      "Jangan pernah menawarkan 'jasa input data'. Tawarkan 'Sistem Otomasi Laporan Penjualan yang Menghemat 20 Jam Kerja Owner'."
    ],
    steps: [
      "Audit 5 Tugas Kerja Rutin Harian: Tuliskan pekerjaan yang paling sering kamu lakukan di kantor saat ini.",
      "Konversi Tugas ke Dampak Bisnis: Ubah bahasa teknis menjadi bahasa profit (misal: 'bikin grafik' -> 'dashboard pantau produk paling laris').",
      "Lakukan Riset 30 Menit di Facebook Group & TikTok: Cari postingan pemilik toko online yang mengeluh kerepotan rekap pesanan manual.",
      "Tentukan 1 Penawaran Inti (Core Offer): Rumuskan 1 kalimat solusi yang ringkas untuk calon klien."
    ],
    practicalCase: `
**Studi Kasus Alumni: Ratna (25 Tahun) - Customer Service Online Shop**
* **Kondisi Awal:** Gaji Rp 3.900.000. Mahir membalas chat dan hafal keluhan pembeli, tapi merasa keahliannya tidak bernilai tinggi.
* **Penerapan Skill-Stacking:** Menggabungkan pemahaman pola chat CS dengan template automasi balasan cepat WhatsApp.
* **Penawaran:** 'Sistem Auto-Reply CS yang Mengurangi Respon Time dari 30 Menit Menjadi 10 Detik untuk Toko Hijab'.
* **Hasil:** 3 brand lokal menyewa jasanya dengan biaya setup Rp 2.000.000 per brand + retainer Rp 1.000.000/bulan per brand.
    `,
    resources: [
      { name: "Template Audit Keahlian Pribadi.xlsx", type: "sheet", size: "88 KB" },
      { name: "Daftar 25 Jasa Digital Paling Dibutuhkan UMKM.pdf", type: "pdf", size: "850 KB" },
      { name: "Lembar Kerja Validasi Pasar 48 Jam.docx", type: "doc", size: "55 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana kalau latar belakang saya bukan bidang digital sama sekali?",
        a: "Setiap industri punya masalah operasional. Orang gudang paham logistik, orang kasir paham selisih uang. Konsep operasional itulah yang diotomasi dengan tool modern."
      },
      {
        q: "Apakah pasar UMKM mau bayar mahal?",
        a: "UMKM yang sedang bertumbuh (omzet Rp 30 - 200 juta/bulan) sangat mau membayar Rp 2 - 5 juta jika jasamu terbukti menghemat biaya gaji karyawan tambahan atau mencegah kebocoran stok."
      }
    ],
    prevId: "modul-01",
    nextId: "modul-03"
  },
  {
    id: "modul-03",
    num: "03",
    category: "Skill & Portofolio",
    badgeIcon: "📁",
    title: "Cara Mendapatkan Klien Pertama Tanpa Portofolio",
    priceTag: "VIP",
    rating: "5.0",
    date: "21 Oktober 2026",
    duration: "32:10",
    tags: ["Portfolio", "Cold Pitch", "Closing", "Proof of Work"],
    image: "/img/commute.jpg",
    description: "Framework Proof of Work: strategi membuat mock project dan studi kasus terarah yang membuat calon klien percaya 100% meski belum pernah punya klien berbayar.",
    overviewLong: `
Paradoks klasik pencari kerja sampingan: *"Mau dapat klien butuh portofolio, tapi mau punya portofolio butuh klien dulu."*

Cara keluar dari lingkaran setan ini adalah dengan menghentikan cara lama membuat portofolio yang membosankan (PDF 20 halaman berisi desain yang tidak jelas konteksnya). 

Di modul ini, kamu akan mempelajari strategi **Proof of Work Terarah**: membuat 1 prototype studi kasus nyata untuk bisnis yang spesifik, lalu mengirimkan video audit 3 menit gratis yang langsung menunjukkan celah perbaikan pada bisnis calon klien. Pendekatan ini membuat calon klien merasa kamu sudah bekerja untuk mereka sebelum mereka membayar sepeser pun.
    `,
    chapters: [
      { time: "00:00", title: "Memecahkan Paradoks: 'Klien Butuh Portofolio vs Portofolio Butuh Klien'" },
      { time: "05:15", title: "Metode Mock Project: Membuat Portofolio Fiktif yang Terlihat Sangat Nyata" },
      { time: "11:40", title: "Formula Video Audit 3 Menit (Loom) yang Disukai Pemilik Bisnis" },
      { time: "18:25", title: "Script WhatsApp Outreach Tanpa Terkesan Salesy / Spam" },
      { time: "25:30", title: "Teknik Closing Percakapan WhatsApp Menjadi Sesi Diskusi Singkat" }
    ],
    keyTakeaways: [
      "Calon klien tidak menilai seberapa banyak portofoliomu, melainkan seberapa relevan 1 contoh kerjamu dengan masalah mereka hari ini.",
      "Video audit 3 menit memiliki tingkat respon 5x lebih tinggi dibandingkan mengirim proposal PDF panjang.",
      "Kirim pesan yang memberi value terlebih dahulu (diagnosa gratis), jangan langsung jualan di chat pertama."
    ],
    steps: [
      "Pilih 1 Bisnis Target Nyata: Cari akun Instagram UMKM lokal yang aktif beriklan tapi profilnya belum optimal.",
      "Buat 1 Solusi Prototype: Bikin 1 halaman landing page atau 1 sheet laporan contoh untuk bisnis tersebut.",
      "Rekam Video Audit 3 Menit: Jelaskan secara sopan 2 celah yang bisa diperbaiki untuk meningkatkan penjualan mereka.",
      "Kirimkan via WhatsApp / DM Instagram: Gunakan script etis yang disediakan di resource modul ini."
    ],
    practicalCase: `
**Studi Kasus Alumni: Bayu (26 Tahun) - Freelance Baru Tanpa Pengalaman**
* **Eksekusi:** Bayu memilih 10 kafe lokal di kotanya. Ia membuat prototype formulir reservasi online otomatis untuk masing-masing kafe dan merekam video audit 2 menit via handphone.
* **Hasil Outreach:** Dari 10 pesan yang dikirim, 4 kafe membalas ramah, 2 kafe bersedia zoom, dan 1 kafe langsung deal paket setup senilai Rp 2.800.000 dalam 14 hari kerja pertama.
    `,
    resources: [
      { name: "Script Cold Pitching WhatsApp Klien UMKM.docx", type: "doc", size: "45 KB" },
      { name: "Template Portfolio 1 Halaman Siap Pakai.zip", type: "code", size: "320 KB" },
      { name: "Checklist Video Audit 3 Menit Berkonversi Tinggi.pdf", type: "pdf", size: "620 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana kalau pesan saya cuma di-read oleh calon klien?",
        a: "Itu hal wajar dalam bisnis (rasio respon normal adalah 20-30%). Jangan baper. Kirim follow-up sopan 3 hari kemudian dengan tips tambahan singkat."
      },
      {
        q: "Apakah boleh membuat studi kasus untuk brand besar sebagai contoh portofolio?",
        a: "Boleh sekali! Sebutkan dengan jujur bahwa itu adalah 'Konsep Redesign / Audit Solusi' independen. Klien tetap bisa melihat kapasitas analisismu."
      }
    ],
    prevId: "modul-02",
    nextId: "modul-04"
  },
  {
    id: "modul-04",
    num: "04",
    category: "AI & Automation",
    badgeIcon: "⚡",
    title: "AI & No-Code Automation untuk Efisiensi 3x",
    priceTag: "VIP",
    rating: "4.8",
    date: "25 Oktober 2026",
    duration: "41:05",
    tags: ["AI Tools", "Make.com", "Automation", "Workflow"],
    image: "/img/workspace.jpg",
    description: "Tutorial praktis menggunakan tool AI modern dan automasi tanpa koding agar pekerjaan 8 jam bisa diselesaikan dalam 2 jam dengan kualitas agensi papan atas.",
    overviewLong: `
Di tahun 2026, bukan AI yang akan mengambil alih pekerjaanmu, melainkan orang yang mahir mengorkestrasi AI untuk menyelesaikan pekerjaan 5x lebih cepat dari orang biasa.

Banyak orang salah menggunakan ChatGPT dan Claude: mereka hanya memasukkan prompt pendek satu kalimat, lalu kecewa saat hasilnya terdengar kaku, generik, dan murahan (AI slop).

Di modul ini, kita akan mempelajari **Chain Prompting** terstruktur dan menghubungkan AI ke alur kerja nyata menggunakan Make.com (tanpa koding). Kamu bisa mengotomasi pembuatan draf konten, rekap invoice otomatis, sinkronisasi leads, dan riset pasar mendalam dalam hitungan menit.
    `,
    chapters: [
      { time: "00:00", title: "Kenapa Output AI Sering Terlihat 'Murahan' & Cara Mengatasinya" },
      { time: "06:30", title: "Teknik Context Engineering & Chain Prompting Tingkat Lanjut" },
      { time: "14:15", title: "Menghubungkan Make.com dengan Google Sheets & WhatsApp API" },
      { time: "24:40", title: "Membangun Bot Asisten Rekap Pesanan Otomatis (Live Demo)" },
      { time: "34:10", title: "Quality Control Manual: Sentuhan Manusia yang Bikin Hasil Kerja Mahal" }
    ],
    keyTakeaways: [
      "AI adalah mesin draf super cepat, manusia adalah editor dan penilai konteks bisnis.",
      "Gunakan tool tanpa koding (Make.com) untuk menghubungkan aplikasi yang terpisah agar data mengalir otomatis.",
      "Klien tidak peduli kamu pakai AI atau tidak; klien hanya peduli hasilnya akurat, tepat waktu, dan meningkatkan omzet."
    ],
    steps: [
      "Buat Akun Gratis Make.com & Hubungkan ke Akun Google Sheets pribadimu.",
      "Salin Blueprint Skenario Otomasi yang ada di resource modul ini.",
      "Gunakan Template Master Prompt Chain untuk menghasilkan draf copy penawaran klien.",
      "Lakukan Review Manual 15 Menit: Ganti kata-kata klise AI dengan bahasa percakapan bisnis yang hangat."
    ],
    practicalCase: `
**Studi Kasus Alumni: Bagas (29 Tahun) - Jasa Copywriting & Landing Page**
* **Sebelum Pakai AI:** Butuh waktu 12 jam riset dan menulis 1 landing page. Maksimal hanya bisa pegang 2 klien sebulan.
* **Sesudah Pakai AI Chain Workflow:** Memakai prompt chain riset audiens dan struktur Make.com. Waktu pengerjaan turun menjadi 3 jam per landing page dengan tingkat konversi meningkat 18%.
* **Kapasitas:** Berhasil melayani 6 klien sebulan dengan total omzet sampingan tembus Rp 21.000.000.
    `,
    resources: [
      { name: "Master Prompt Chain AI Copywriting & Landing Page.pdf", type: "pdf", size: "1.4 MB" },
      { name: "Blueprint Skenario Otomasi Make.json", type: "code", size: "18 KB" },
      { name: "Daftar 10 Tool AI Gratis Terbaik untuk Pekerja 2026.pdf", type: "pdf", size: "640 KB" }
    ],
    faqs: [
      {
        q: "Apakah Make.com berbayar?",
        a: "Make.com menyediakan paket gratis 1.000 operasi per bulan, sangat cukup untuk melayani 2-3 klien awal tanpa biaya langganan."
      },
      {
        q: "Bagaimana jika klien bertanya apakah saya menggunakan AI?",
        a: "Jawab dengan percaya diri: 'Ya, kami memanfaatkan AI untuk efisiensi riset, lalu dipoles dan diuji oleh tim kami agar hasilnya akurat dan relevan dengan target pasarmu'."
      }
    ],
    prevId: "modul-03",
    nextId: "modul-05"
  },
  {
    id: "modul-05",
    num: "05",
    category: "Klien & Nego",
    badgeIcon: "💎",
    title: "Negosiasi Tarif & Positioning High-Income",
    priceTag: "VIP",
    rating: "4.9",
    date: "29 Oktober 2026",
    duration: "28:50",
    tags: ["Pricing", "Nego", "Kontrak", "Value-Based"],
    image: "/img/learning.jpg",
    description: "Hentikan perang banting harga. Pelajari psikologi penetapan harga berbasis nilai (Value-based Pricing) agar dihargai mahal oleh pemilik bisnis.",
    overviewLong: `
Salah satu penyebab utama freelancer merasa kelelahan dan tetap miskin adalah jebakan 'jasa murah meriah'. Mereka memasang tarif Rp 150.000 untuk pekerjaan yang memakan waktu 3 hari, lalu berhadapan dengan klien rewel yang meminta 10 kali revisi tanpa henti.

Di modul ini, kita akan membalik dinamika kekuasaan: dari pengemis project menjadi partner strategis bisnis.

Kamu akan belajar cara menghitung **Return on Investment (ROI)** yang kamu berikan kepada klien, menetapkan batas ruang lingkup kerja (scope boundaries), dan mengunci pembayaran DP 50% di muka secara profesional tanpa rasa sungkan.
    `,
    chapters: [
      { time: "00:00", title: "Psikologi Harga: Kenapa Jasa Murah Justru Menarik Klien Paling Buruk" },
      { time: "05:10", title: "Kalkulasi Value-Based Pricing: Menghubungkan Tarif dengan Omzet Klien" },
      { time: "11:20", title: "Format Proposal 3 Opsi (Anchor Pricing) yang Memancing Pilihan Tertinggi" },
      { time: "17:45", title: "Klausul Kontrak Wajib: Batasan Revisi & DP 50% di Muka" },
      { time: "23:30", title: "Menghadapi Keberatan: 'Bisa Kurang Nggak Harganya?'" }
    ],
    keyTakeaways: [
      "Klien yang menawar harga sampai ke titik terendah biasanya adalah klien yang paling sering komplain dan lambat bayar pelunasan.",
      "Tawarkan 3 pilihan paket (Basic, Recommended, Premium). 70% klien akan memilih paket tengah (Recommended).",
      "Jangan pernah menurunkan harga tanpa mengurangi fitur atau volume pekerjaan yang diberikan."
    ],
    steps: [
      "Buka Template Kalkulator Nilai Investasi Klien (ROI Estimator).",
      "Tentukan Estimasi Nilai Tambah yang Kamu Ciptakan (misal: penghematan 1 staf admin = Rp 4 juta/bulan).",
      "Pasang Tarif Jasa di Kisaran 10% - 25% dari Total Nilai Tambah Tersebut.",
      "Gunakan Template Surat Perjanjian Jasa & Kontrak Freelance untuk Mengunci DP 50% Sebelum Mulai Bekerja."
    ],
    practicalCase: `
**Studi Kasus Alumni: Reza (28 Tahun) - Sistem Setup UMKM**
* **Kondisi Awal:** Selalu pasang harga Rp 500.000 per project. Selalu ditawar jadi Rp 300.000 dan dikejar-kejar revisi tengah malam.
* **Penerapan Modul 5:** Merubah struktur penawaran menjadi 3 paket (Paket Setup Rp 2,5 jt, Paket Otomasi Komplit Rp 4,5 jt, Paket VIP Retainer Rp 7 jt).
* **Hasil:** Klien baru memilih paket Rp 4,5 juta tanpa menawar karena melihat estimasi ROI penghematan gaji yang dipaparkan dengan jelas di proposal.
    `,
    resources: [
      { name: "Template Surat Perjanjian Jasa & Kontrak Freelance.docx", type: "doc", size: "64 KB" },
      { name: "Kalkulator Nilai Investasi Klien (ROI Estimator).xlsx", type: "sheet", size: "95 KB" },
      { name: "Script Jawaban Menolak Tawar Menawar Murah.pdf", type: "pdf", size: "380 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana jika klien bersikeras tidak mau bayar DP?",
        a: "Tolak dengan sopan. Klien yang menolak DP 50% memiliki risiko gagal bayar (ghosting) di atas 80% setelah project selesai."
      },
      {
        q: "Kapan saya boleh menaikkan tarif?",
        a: "Setiap kali jadwal kerjamu sudah terisi penuh (kapasitas 80%), naikkan tarif 20-30% untuk calon klien berikutnya."
      }
    ],
    prevId: "modul-04",
    nextId: "modul-06"
  },
  {
    id: "modul-06",
    num: "06",
    category: "Mindset & Keuangan",
    badgeIcon: "📈",
    title: "Sistem Alokasi Finansial Menuju 2 Digit",
    priceTag: "VIP",
    rating: "4.9",
    date: "02 November 2026",
    duration: "22:30",
    tags: ["Cashflow", "Dana Darurat", "Investasi", "Multi-Rekening"],
    image: "/img/workspace.jpg",
    description: "Cara mengelola arus kas ketika uang sampingan mulai masuk agar tidak lenyap untuk gaya hidup konsumtif, melainkan mempercepat fondasi kemandirian finansialmu.",
    overviewLong: `
Banyak orang berhasil menghasilkan uang tambahan Rp 5 - 10 juta per bulan dari sampingan, namun 6 bulan kemudian saldo rekening mereka tetap nol.

Penyebabnya adalah **Lifestyle Creep (Kenaikan Gaya Hidup Tanpa Sadar)**: begitu ada uang masuk lebih banyak, pengeluaran untuk nongkrong, gadget baru, dan self-reward impulsif langsung membengkak mengimbangi pemasukan tersebut.

Di modul ini, kita akan membangun sistem **Arsitektur 3 Rekening Otomatis**: bagaimana memisahkan uang kebutuhan hidup harian, dana operasional ekspansi skill, dan dana darurat aman agar setiap rupiah yang kamu hasilkan sepulang kantor benar-benar mendekatkanmu ke kebebasan finansial.
    `,
    chapters: [
      { time: "00:00", title: "Penyakit 'Lifestyle Creep': Kenapa Gaji Naik Saldo Tetap Ludes" },
      { time: "04:30", title: "Struktur Sistem 3 Rekening: Operasional, Pertumbuhan, dan Tabungan" },
      { time: "09:45", title: "Kalkulasi Dana Darurat 6 Bulan Khusus Calon Pekerja Mandiri" },
      { time: "14:20", title: "Alokasi 10% untuk Self-Upgrading: Investasi dengan Return Tertinggi" },
      { time: "18:50", title: "Menghindari Jebakan Utang Konsumtif Saat Penghasilan Naik" }
    ],
    keyTakeaways: [
      "Penghasilan sampingan tidak boleh dicampur ke dalam rekening gaji kantor harian.",
      "Gunakan gaji kantormu untuk menutup 100% biaya hidup pokok, gunakan penghasilan sampingan untuk mempertebal dana darurat dan modal belajar.",
      "Kebebasan finansial bukan tentang seberapa banyak uang yang masuk, melainkan seberapa besar selisih yang bisa kamu pertahankan."
    ],
    steps: [
      "Buka 1 Rekening Bank Digital Baru Khusus Penerimaan Hasil Freelance/Sampingan.",
      "Tetapkan Aturan Alokasi 50/30/20 Khusus Uang Sampingan: 50% Dana Darurat, 30% Investasi Leher ke Atas, 20% Self-Reward Terencana.",
      "Unduh Spreadsheet Cash Flow Multi-Rekening dan Catat Transaksi Setiap Tanggal 1 & 15.",
      "Capai Milestones Pertama: Amankan Rp 15.000.000 di Rekening Dana Darurat yang Tidak Boleh Disentuh."
    ],
    practicalCase: `
**Studi Kasus Alumni: Dian (30 Tahun) - Akuntan Junior**
* **Pola Lama:** Saat dapat project sampingan Rp 6 juta, uang langsung habis dalam 2 minggu untuk belanja online dan makan di restoran mahal.
* **Penerapan Sistem 3 Rekening:** Membuka rekening bank digital tanpa kartu ATM debit fisik untuk menyimpan uang sampingan.
* **Hasil 8 Bulan:** Berhasil mengumpulkan dana darurat Rp 42.000.000, melunasi cicilan paylater, dan memiliki ketenangan mental luar biasa saat bekerja di kantor.
    `,
    resources: [
      { name: "Spreadsheet Cash Flow Multi-Rekening Otomatis.xlsx", type: "sheet", size: "110 KB" },
      { name: "Panduan Alokasi Finansial Menuju 2 Digit.pdf", type: "pdf", size: "750 KB" }
    ],
    faqs: [
      {
        q: "Kapan saya boleh mulai menikmati hasil uang sampingan?",
        a: "Tetap boleh menikmati (20% alokasi reward), asalkan dana kebutuhan pokok dan 50% alokasi dana darurat sudah diamankan terlebih dahulu."
      },
      {
        q: "Apakah perlu langsung investasi saham atau crypto?",
        a: "Prioritaskan dana darurat tunai dulu! Jangan taruh uang di instrumen berisiko tinggi sebelum kamu punya bantalan aman 6 bulan pengeluaran."
      }
    ],
    prevId: "modul-05",
    nextId: "modul-07"
  },
  {
    id: "modul-07",
    num: "07",
    category: "Klien & Nego",
    badgeIcon: "🛡️",
    title: "Strategi Transisi Aman Tanpa Resign Ceroboh",
    priceTag: "VIP",
    rating: "5.0",
    date: "06 November 2026",
    duration: "35:14",
    tags: ["Transisi", "Retainer", "Karir", "Safety Net"],
    image: "/img/commute.jpg",
    description: "Langkah terukur berpindah dari karyawan UMR menjadi profesional berpenghasilan ganda atau full-time remote worker tanpa membahayakan kebutuhan dapur keluarga.",
    overviewLong: `
Banyak motivator karir yang menyarankan: *"Bakar kapalnya, resign sekarang juga agar kamu terpepet dan sukses!"*

Itu adalah nasihat yang sangat berbahaya dan tidak bertanggung jawab bagi orang yang memiliki tanggungan keluarga, cicilan rumah, atau orang tua yang harus dibantu. Terpepet dalam kondisi kelaparan tidak melahirkan kreativitas; yang lahir adalah kepanikan dan keputusan banting harga demi menyambung hidup esok hari.

Di modul ini, kita akan membahas **Transisi Model Jembatan**: bagaimana merancang jembatan yang kokoh dari status karyawan menjadi profesional berpenghasilan ganda, mengubah klien one-time menjadi retainer bulanan, dan baru memutuskan resign secara tenang ketika penghasilan sampinganmu sudah stabil 1.5x - 2x gaji kantor.
    `,
    chapters: [
      { time: "00:00", title: "Mitos 'Bakar Kapal' & Bahaya Resign Tanpa Safety Net" },
      { time: "05:40", title: "Roadmap Transisi 90 Hari: Milestone per Bulan yang Terukur" },
      { time: "12:15", title: "Mengubah Klien Satu Kali Jadi Retainer Bulanan (Income Pasif)" },
      { time: "19:30", title: "Menjaga Etika & Integritas Profesional di Kantor Utama" },
      { time: "27:10", title: "Komunikasi dengan Pasangan & Keluarga Mengenai Rencana Transisi" }
    ],
    keyTakeaways: [
      "Jaga etika: jangan pernah menggunakan fasilitas kantor, jam kerja kantor, atau membocorkan data perusahaan untuk urusan freelance.",
      "Kunci kestabilan adalah sistem Retainer: 3 klien yang membayar Rp 2,5 juta/bulan lebih berharga daripada 1 project Rp 10 juta yang selesai dalam 1 minggu.",
      "Resign hanyalah pilihan opsional. Banyak profesional memilih tetap menjadi karyawan dan menikmati status double-income."
    ],
    steps: [
      "Kunci 3 Klien Model Retainer Berkelanjutan sebelum memikirkan kata resign.",
      "Pastikan Saldo Dana Darurat Minimal Mencukupi 6 sampai 9 Bulan Biaya Hidup Penuh.",
      "Susun Rencana Kerja Harian: 08.00 - 17.00 Fokus Kantor, 20.00 - 22.00 Fokus Klien Pribadi.",
      "Diskusikan Rencana dengan Keluarga secara terbuka dan tunjukkan angka riil pencapaianmu."
    ],
    practicalCase: `
**Studi Kasus Alumni: Wahyu (31 Tahun) - Supervisor Logistik**
* **Kondisi:** Memiliki istri dan 1 anak balita. Penghasilan kantor Rp 6.200.000.
* **Proses Transisi:** Menjalankan jasa manajemen inventaris selama 7 bulan sepulang kerja. Mengamankan 3 klien kafe langganan dengan total retainer Rp 9.000.000/bulan stabil selama 4 bulan berturut-turut.
* **Keputusan Transisi:** Karena beban kerja bertambah, ia mengajukan resign dengan baik-baik, bahkan mantan bos kantornya menjadi klien pertamanya untuk automasi sistem logistik pabrik!
    `,
    resources: [
      { name: "Roadmap 90 Hari Menuju Transisi Karir Mandiri.pdf", type: "pdf", size: "920 KB" },
      { name: "Template Surat Penawaran Retainer Bulanan Klien.docx", type: "doc", size: "48 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana jika bos saya tahu saya punya project sampingan?",
        a: "Selama performa kerjamu di kantor tetap prima, kamu tidak melanggar klausul non-compete, dan kamu tidak mengerjakan project saat jam kerja, hal itu sah secara hukum."
      },
      {
        q: "Apakah saya harus resign jika sudah mencapai penghasilan 2 digit?",
        a: "Tidak harus! Sekitar 40% alumni kami memilih tetap bekerja di kantor karena menikmati lingkungan sosialnya, sambil menikmati penghasilan tambahan 2 digit setiap bulannya."
      }
    ],
    prevId: "modul-06",
    nextId: "modul-08"
  },
  {
    id: "modul-08",
    num: "08",
    category: "AI & Automation",
    badgeIcon: "🌐",
    title: "Scaling ke Klien Internasional & Dollar",
    priceTag: "VIP",
    rating: "4.9",
    date: "10 November 2026",
    duration: "48:00",
    tags: ["Remote Work", "USD", "Wise", "Global Market"],
    image: "/img/learning.jpg",
    description: "Membuka peluang penghasilan global (USD / SGD). Cara berkomunikasi dengan klien luar negeri meski bahasa Inggrismu pas-pasan menggunakan bantuan AI.",
    overviewLong: `
Mengapa bekerja untuk klien luar negeri adalah jalan pintas tercepat menyentuh angka 2 digit? 

Karena perbedaan nilai tukar mata uang (Arbitrase Geografis). Bagi pemilik UMKM di Australia, Singapura, atau Amerika Serikat, membayar $15 - $20 per jam (sekitar Rp 240.000 - Rp 320.000/jam) adalah tarif yang sangat murah di negara mereka (di bawah UMR mereka). 

Namun bagi pekerja di Indonesia, bekerja 20 jam seminggu dengan tarif $15/jam menghasilkan $1.200 atau sekitar Rp 19.000.000 per bulan! 

Di modul pamungkas ini, kita akan membedah cara setup akun bank global legal (Wise), mencari pekerjaan remote asynchronous di platform global terpercaya, dan menggunakan AI sebagai penerjemah real-time agar kendala bahasa Inggris bukan lagi penghalang.
    `,
    chapters: [
      { time: "00:00", title: "Kekuatan Arbitrase Geografis: Bekerja di Indonesia, Digaji Dollar" },
      { time: "07:15", title: "Platform Remote Global yang Ramah Pemula 2026 (Bukan Upwork Murahan)" },
      { time: "16:40", title: "Setup Akun Wise & Rekening Penampung Dollar Bebas Potongan Tinggi" },
      { time: "25:20", title: "Trik Komunikasi Asynchronous: Chat Slack & Email Profesional Berbantuan AI" },
      { time: "37:50", title: "Menghadapi Wawancara Singkat: Template Jawaban & Persiapan Teknis" }
    ],
    keyTakeaways: [
      "90% pekerjaan remote berbasis asynchronous tidak memerlukan meeting video harian; komunikasi utama adalah teks dan tugas tertulis.",
      "Klien global mencari keandalan (reliability), kejujuran tenggat waktu, dan hasil yang rapi.",
      "Manfaatkan tool AI untuk menyusun email dan laporan dalam bahasa Inggris bisnis yang sempurna tanpa perlu kursus mahal bertahun-tahun."
    ],
    steps: [
      "Buka Akun Wise Personal dan Lengkapi Verifikasi Identitas (KTP/Paspor).",
      "Buat Profil Profesional di 3 Job Board Remote Global yang Tercantum di Resource Modul.",
      "Gunakan Template Cover Letter Bahasa Inggris Berbantuan AI yang Ada di Resource.",
      "Kirimkan 5 Lamaran Terarah per Minggu Khusus untuk Posisi Virtual Assistant atau Data Specialist."
    ],
    practicalCase: `
**Studi Kasus Alumni: Citra (28 Tahun) - Eks Admin Pabrik Tekstil**
* **Kondisi:** Bahasa Inggris pas-pasan (skor TOEFL prediksi hanya 420).
* **Solusi Modul 8:** Melamar posisi Asynchronous Store Assistant untuk brand e-commerce di Melbourne, Australia. Menggunakan Deepl & Claude untuk membalas email pembeli dan update stok Shopify.
* **Hasil:** Diterima part-time 15 jam/minggu dengan tarif $14/jam. Menghasilkan rata-rata Rp 13.500.000/bulan dari meja kamarnya di Sukabumi.
    `,
    resources: [
      { name: "Daftar 18 Job Board Remote Global Terpercaya 2026.pdf", type: "pdf", size: "780 KB" },
      { name: "Panduan Setup Akun Wise Luar Negeri.docx", type: "doc", size: "52 KB" },
      { name: "Master Cover Letter & Cold Email Template Bahasa Inggris.docx", type: "doc", size: "60 KB" }
    ],
    faqs: [
      {
        q: "Bagaimana masalah perbedaan zona waktu dengan klien luar negeri?",
        a: "Klien di Australia dan Asia (Singapura, Jepang) hanya berbeda 1-4 jam dari WIB. Untuk klien AS/Eropa, model kerja asynchronous memungkinkanmu bekerja di jam normal Indonesia tanpa begadang."
      },
      {
        q: "Apakah uang dollar di Wise bisa ditarik ke rekening bank lokal seperti BCA/Mandiri?",
        a: "Bisa dalam hitungan detik! Wise terhubung langsung dengan sistem kliring bank Indonesia dengan kurs penukaran riil."
      }
    ],
    prevId: "modul-07",
    nextId: "bonus-01"
  },
  {
    id: "bonus-01",
    num: "BONUS",
    category: "Bonus",
    badgeIcon: "📊",
    title: "Master Spreadsheet: Kalkulator Tarif & Proposal Otomatis",
    priceTag: "FREE",
    rating: "5.0",
    date: "Live Toolkit",
    duration: "Spreadsheet",
    tags: ["Spreadsheet", "Formula", "Invoice", "Kalkulator"],
    image: "/img/workspace.jpg",
    description: "Spreadsheet siap pakai formula otomatis untuk menghitung harga pokok per jam, estimasi margin keuntungan project, dan generate invoice instan profesional.",
    overviewLong: `
Banyak calon pekerja sampingan bingung saat ditanya klien: *"Berapa tarif jasamu untuk project ini?"*

Jika kamu menjawab terlalu cepat tanpa perhitungan, kamu berisiko rugi waktu. Jika kamu menjawab ragu-ragu, klien akan meragukan profesionalitasmu.

Tool bonus ini adalah spreadsheet lengkap yang sudah diprogram dengan formula otomatis: kamu cukup memasukkan biaya hidup bulananmu, target tabungan, dan estimasi jam pengerjaan. Sistem akan langsung mengeluarkan angka rekomendasi tarif per jam, tarif per project, serta draft invoice resmi yang siap di-ekspor menjadi PDF untuk dikirimkan ke calon klien.
    `,
    chapters: [
      { time: "00:00", title: "Panduan Mengoperasikan Spreadsheet Master: Sekali Input, Langsung Otomatis" },
      { time: "05:00", title: "Menghitung Harga Pokok Jam Kerja Riil (Cost per Hour)" },
      { time: "10:30", title: "Fitur Auto-Invoice: Ekspor Faktur Tagihan Resmi dalam 30 Detik" }
    ],
    keyTakeaways: [
      "Jangan pernah menebak harga jasa; gunakan kalkulator berbasis data.",
      "Invoice profesional meningkatkan kredibilitas dan membuat klien membayar tepat waktu.",
      "Simpan template ini di Google Drive pribadimu agar bisa diakses kapan pun lewat HP atau laptop."
    ],
    steps: [
      "Buka File Google Sheets Melalui Tautan yang Diberikan.",
      "Klik Menu 'File' > 'Make a Copy' untuk Menyimpan ke Google Drive Pribadimu.",
      "Buka Tab 'Kalkulator Tarif' dan Masukkan Angka Pengeluaran Bulananmu.",
      "Lihat Hasil Angka Minimal Tarif per Jam dan Gunakan Tab 'Invoice Generator' untuk Menagih Klien."
    ],
    practicalCase: `
Spreadsheet ini telah digunakan oleh lebih dari 1.200 alumni Micell Academy untuk menetapkan tarif yang adil dan mengamankan pembayaran klien secara tepat waktu tanpa selisih hitung.
    `,
    resources: [
      { name: "Master Template Kalkulator Tarif & Invoice Generator.xlsx", type: "sheet", size: "210 KB" },
      { name: "Panduan Cara Pakai & Video Walkthrough Spreadsheet.pdf", type: "pdf", size: "540 KB" }
    ],
    faqs: [
      {
        q: "Apakah spreadsheet ini bisa dibuka di Microsoft Excel dan Google Sheets?",
        a: "Bisa keduanya! Format file kompatibel dengan Microsoft Excel 2016+, Google Sheets, dan Numbers di Mac."
      }
    ],
    prevId: "modul-08",
    nextId: null
  }
];

export const MENTORS_LIST = [
  { name: "Michael Natanael Wijaya", role: "Founder & Lead Mentor", exp: "8 yr exp", img: "/img/hero.jpg", verified: true, bio: "Praktisi digital dan mentor yang membantu ribuan pekerja Indonesia bertransisi dari gaji UMR ke penghasilan 2 digit melalui skill komersial dan otomasi." },
  { name: "Dimas Pratama", role: "Remote Dashboard Specialist", exp: "5 yr exp", img: "/img/workspace.jpg", verified: true, bio: "Mantan staf admin yang kini melayani 5 klien retainers dashboard bisnis dengan pendapatan stabil 2 digit dari rumah." },
  { name: "Annisa Larasati", role: "Conversion Copywriter", exp: "4 yr exp", img: "/img/learning.jpg", verified: true, bio: "Spesialis copywriting penawaran UMKM dan landing page berkonversi tinggi." },
  { name: "Fikri Firmansyah", role: "AI Automation Engineer", exp: "6 yr exp", img: "/img/commute.jpg", verified: true, bio: "Pakar integrasi no-code Make.com, ChatGPT API, dan workflow otomasi operasional bisnis." }
];
