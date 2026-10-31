import { useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "./motion";
import { Calculator, ArrowRight, CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { VerifiedSealIcon } from "./BrandIcons";

const SERVICES = [
  {
    id: "landing-page",
    name: "Landing Page & Web UMKM (No-Code)",
    ratePerClient: 2500000,
    hoursPerClient: 8,
    unit: "klien",
  },
  {
    id: "copywriting",
    name: "Copywriting & Pengelolaan Konten Medsos",
    ratePerClient: 1800000,
    hoursPerClient: 6,
    unit: "klien retainer",
  },
  {
    id: "automation",
    name: "Sistem Otomasi Spreadsheet & AI Dashboard",
    ratePerClient: 3200000,
    hoursPerClient: 10,
    unit: "klien sistem",
  },
];

export const IncomeCalculator = () => {
  const [currentSalary, setCurrentSalary] = useState(4800000); // 4.8 Juta
  const [hoursPerDay, setHoursPerDay] = useState(2); // 2 jam sepulang kerja
  const [selectedServiceId, setSelectedServiceId] = useState("landing-page");

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  // Hitungan:
  // Total jam luang per bulan (22 hari kerja) = hoursPerDay * 22
  const monthlyAvailableHours = hoursPerDay * 22;
  // Berapa klien yang bisa ditangani realistis
  const clientCapacity = Math.max(1, Math.floor(monthlyAvailableHours / selectedService.hoursPerClient));
  // Estimasi side income
  const sideIncome = clientCapacity * selectedService.ratePerClient;
  // Total gabungan
  const totalIncome = currentSalary + sideIncome;
  // Kenaikan persentase
  const growthPercent = Math.round((sideIncome / currentSalary) * 100);

  const formatIDR = (val) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(val);

  return (
    <section className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="calculator-section">
      <Reveal>
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-neon uppercase tracking-wider">
            <Calculator className="h-4 w-4" />
            <span>SIMULATOR INTERAKTIF · MATEMATIKA REALISTIS</span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl tracking-tight">
            Hitung Potensi Tambahan Penghasilanmu Sepulang Kerja
          </h2>
          <p className="mt-4 text-base text-zinc-300 md:text-lg leading-relaxed">
            Geser slider di bawah untuk melihat simulasi riil berapa tambahan penghasilan yang bisa kamu raih
            tanpa harus nekat resign dari pekerjaan utamamu.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_1fr] items-stretch">
        {/* Left: Interactive Controls */}
        <div className="rounded-3xl border border-white/10 bg-[#0c0c0c] p-6 sm:p-8 space-y-8 shadow-2xl">
          {/* Slider 1: Gaji Kantor Saat Ini */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                1. Gaji Pokok Saat Ini:
              </label>
              <span className="font-display text-lg font-bold text-white tabular-nums">
                {formatIDR(currentSalary)}
              </span>
            </div>
            <input
              type="range"
              min={3000000}
              max={10000000}
              step={250000}
              value={currentSalary}
              onChange={(e) => setCurrentSalary(Number(e.target.value))}
              className="w-full accent-neon cursor-pointer h-2 bg-white/10 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-500">
              <span>Rp 3.000.000</span>
              <span>Rp 6.500.000</span>
              <span>Rp 10.000.000</span>
            </div>
          </div>

          {/* Slider 2: Jam Luang Sepulang Kerja */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                2. Waktu Luang Sepulang Kerja:
              </label>
              <span className="font-mono text-sm font-bold text-neon bg-neon/10 px-3 py-1 rounded-full border border-neon/30">
                {hoursPerDay} Jam / Hari (22 Hari Kerja)
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={4}
              step={0.5}
              value={hoursPerDay}
              onChange={(e) => setHoursPerDay(Number(e.target.value))}
              className="w-full accent-neon cursor-pointer h-2 bg-white/10 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-mono text-zinc-500">
              <span>1 Jam (Santai)</span>
              <span>2 Jam (Ideal)</span>
              <span>4 Jam (Intensif)</span>
            </div>
          </div>

          {/* Selector 3: Jasa Digital Pilihan */}
          <div className="space-y-3">
            <label className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
              3. Spesialisasi Jasa Digital Pilihan:
            </label>
            <div className="space-y-2">
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedServiceId(s.id)}
                  className={`w-full text-left p-3.5 rounded-xl border text-xs font-mono transition-all cursor-pointer flex items-center justify-between ${
                    selectedServiceId === s.id
                      ? "border-neon bg-neon/10 text-white font-semibold"
                      : "border-white/10 bg-black/40 text-zinc-400 hover:border-white/20 hover:text-white"
                  }`}
                >
                  <span>{s.name}</span>
                  <span className="text-neon tabular-nums">~{formatIDR(s.ratePerClient)}/deal</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dynamic Calculated Outcome Card */}
        <div className="rounded-3xl border border-neon/40 bg-gradient-to-b from-[#121212] via-[#0a0a0a] to-[#050505] p-7 sm:p-9 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,255,102,0.1)] relative overflow-hidden">
          {/* Subtle Ambient Light */}
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-neon/15 blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider flex items-center gap-1.5">
                <TrendingUp className="h-4 w-4" />
                HASIL SIMULASI REALISTIS
              </span>
              <span className="rounded-full bg-neon/15 border border-neon/40 px-2.5 py-0.5 font-mono text-xs font-bold text-neon">
                +{growthPercent}% Kenaikan
              </span>
            </div>

            {/* Big Numbers */}
            <div className="space-y-2">
              <p className="font-mono text-xs text-zinc-400">Estimasi Tambahan Side-Income:</p>
              <p className="font-display text-4xl sm:text-5xl font-extrabold text-neon tracking-tight tabular-nums">
                +{formatIDR(sideIncome)}
              </p>
              <p className="text-xs text-zinc-400 font-mono">
                Total Penghasilan Gabungan: <strong className="text-white font-display text-base">{formatIDR(totalIncome)} / bulan</strong>
              </p>
            </div>

            {/* Target Breakdown Box */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs sm:text-sm text-zinc-300 space-y-2 font-sans">
              <p className="font-semibold text-white flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-neon shrink-0" />
                Target Realistis yang Harus Kamu Capai:
              </p>
              <p className="leading-relaxed pl-6 text-zinc-300">
                Kamu hanya butuh <strong className="text-neon">{clientCapacity} {selectedService.unit}</strong> per bulan
                dengan total komitmen kerja sekitar {clientCapacity * selectedService.hoursPerClient} jam.
                Tidak perlu resign atau mengorbankan waktu tidur.
              </p>
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-8 pt-6 border-t border-white/10 space-y-3 relative z-10">
            <Link
              to="/materi"
              className="btn-neon w-full py-4 text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-lg shadow-neon/15"
            >
              <span>Pelajari Blueprint & Script Closing di Modul 03</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="text-center font-mono text-[11px] text-zinc-500">
              Formula validasi studi kasus teruji di ratusan alumni Micell Academy
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IncomeCalculator;
