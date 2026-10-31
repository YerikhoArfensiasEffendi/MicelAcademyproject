import { useState } from "react";
import { Reveal } from "./motion";
import { AlertCircle, CheckCircle2, TrendingUp, Sliders, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const BeforeAfterComparison = () => {
  const [sliderPos, setSliderPos] = useState(50); // 50% split

  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="comparison-section">
      <Reveal>
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-neon uppercase tracking-wider">
            <Sliders className="h-4 w-4" />
            <span>TRANSFORMASI NYATA SISWA</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl tracking-tight">
            Perbandingan Riil: Sebelum vs Sesudah Menjalankan Blueprint
          </h2>
          <p className="mt-4 text-base text-zinc-300 md:text-lg leading-relaxed">
            Bukan sulap atau kekayaan instan. Ini perubahan matematis dan kualitas hidup yang dialami
            para alumni saat menerapkan formula diversifikasi pendapatan.
          </p>
        </div>
      </Reveal>

      {/* Comparison Cards Grid */}
      <div className="mt-14 grid gap-8 md:grid-cols-2 items-stretch">
        {/* Card 1: SEBELUM */}
        <div className="rounded-3xl border border-red-500/20 bg-gradient-to-b from-red-950/15 via-[#0c0c0c] to-[#080808] p-7 sm:p-9 space-y-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-red-500/20 pb-4">
            <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
              <AlertCircle className="h-4 w-4" />
              <span>SEBELUM (Jebakan Gaji UMR)</span>
            </div>
            <span className="font-mono text-xs text-red-400/80 bg-red-500/10 px-2.5 py-0.5 rounded border border-red-500/20">
              Siklus Rutinitas
            </span>
          </div>

          <div className="space-y-1">
            <span className="font-mono text-xs text-zinc-400">Total Penghasilan Bulanan:</span>
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-white">
              Rp 4.200.000 <span className="text-xs font-mono text-zinc-500 font-normal">/ bln</span>
            </p>
            <p className="font-mono text-xs text-red-400">100% bergantung pada 1 sumber gaji kantor</p>
          </div>

          <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-300 font-sans">
            <li className="flex items-start gap-3">
              <span className="text-red-400 shrink-0 font-bold">✕</span>
              <span><strong>Waktu Habis:</strong> Berangkat pagi dalam macet, pulang malam hanya untuk membayar tagihan.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-400 shrink-0 font-bold">✕</span>
              <span><strong>Tabungan Minus:</strong> Gaji habis di 5 hari pertama, cemas setiap ada kebutuhan mendadak.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-400 shrink-0 font-bold">✕</span>
              <span><strong>Skill Stagnan:</strong> Mengerjakan tugas repetitif yang sewaktu-waktu bisa digantikan sistem atau tenaga magang murah.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-red-400 shrink-0 font-bold">✕</span>
              <span><strong>Mental Tertekan:</strong> Takut dipecat karena tidak punya alternatif penghasilan lain.</span>
            </li>
          </ul>
        </div>

        {/* Card 2: SESUDAH */}
        <div className="rounded-3xl border border-neon/50 bg-gradient-to-b from-neon/10 via-[#0e0e0e] to-[#070707] p-7 sm:p-9 space-y-6 shadow-2xl shadow-neon/10 relative overflow-hidden">
          {/* Subtle Ambient Light */}
          <div className="absolute -right-20 -top-20 h-44 w-44 rounded-full bg-neon/15 blur-3xl pointer-events-none" />

          <div className="flex items-center justify-between border-b border-neon/30 pb-4 relative z-10">
            <div className="flex items-center gap-2 text-neon font-mono text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="h-4 w-4" />
              <span>SESUDAH (Gaji Kantor + 2 Klien)</span>
            </div>
            <span className="font-mono text-xs text-neon bg-neon/15 px-2.5 py-0.5 rounded-full border border-neon/40 font-semibold">
              Kenaikan +150%
            </span>
          </div>

          <div className="space-y-1 relative z-10">
            <span className="font-mono text-xs text-zinc-400">Total Penghasilan Gabungan:</span>
            <p className="font-display text-3xl sm:text-4xl font-extrabold text-neon">
              Rp 10.500.000 <span className="text-xs font-mono text-zinc-400 font-normal">/ bln</span>
            </p>
            <p className="font-mono text-xs text-emerald-400">Gaji Pokok Rp 4,2 Jt + 2 Klien Sampingan Rp 6,3 Jt</p>
          </div>

          <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-200 font-sans relative z-10">
            <li className="flex items-start gap-3">
              <span className="text-neon shrink-0 font-bold">✓</span>
              <span><strong>Kendali Penuh:</strong> Gaji kantor aman untuk operasional bulanan, uang freelance masuk investasi & tabungan.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon shrink-0 font-bold">✓</span>
              <span><strong>Dana Darurat Terkunci:</strong> Punya cadangan biaya hidup 6 bulan ke depan, pikiran tenang tanpa beban utang.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon shrink-0 font-bold">✓</span>
              <span><strong>Skill Komersial Tinggi:</strong> Menguasai otomasi AI, landing page, dan cara negosiasi tarif yang dihargai mahal oleh bisnis.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-neon shrink-0 font-bold">✓</span>
              <span><strong>Rasa Percaya Diri:</strong> Punya posisi tawar tinggi karena tahu ke mana harus mencari klien saat dibutuhkan.</span>
            </li>
          </ul>

          <div className="pt-4 border-t border-white/10 relative z-10">
            <Link
              to="/materi"
              className="btn-neon w-full py-3.5 text-xs font-mono font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-neon/15"
            >
              <span>Pelajari Cara Transisi Aman di Modul 07</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterComparison;
