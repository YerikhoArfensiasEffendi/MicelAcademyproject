import { useState } from "react";
import { Check, ArrowUpRight, Sparkles } from "lucide-react";
import { Reveal } from "./motion";
import { SpotlightCard } from "./SpotlightCard";
import { waLink } from "./content";

export const PricingPlans = ({ onSelectPackage }) => {
  const [selectedPlan, setSelectedPlan] = useState("bundle"); // 'community' | 'bundle'

  const handleChoosePlan = (planId, planName, planPrice) => {
    setSelectedPlan(planId);
    if (onSelectPackage) {
      onSelectPackage(planId, planName, planPrice);
    }
  };

  const getWaUrl = (planName, price) => {
    const text = `Halo Michael & admin Micell Academy, saya ingin mendaftar paket: ${planName} (${price}). Mohon panduan konfirmasi dan rekening pembayarannya.`;
    return waLink(text);
  };

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-32" data-testid="pricing-section">
      {/* Top Header matching user's photo */}
      <Reveal>
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-neon font-semibold">
            PILIHAN AKSES & INVESTASI DIRI
          </p>
          <p className="text-base sm:text-lg md:text-xl text-zinc-300 font-sans leading-relaxed">
            Investasi sekali seharga traktir kopi, untuk dampak jangka panjang pada pola pikir & penghasilan lo.
          </p>
        </div>
      </Reveal>

      {/* 2-Column Pricing Cards Grid */}
      <div className="mt-14 grid gap-8 md:grid-cols-2 items-stretch">
        {/* Tier 1: Inner Circle Community (Rp 50.000) */}
        <Reveal delay={0.1}>
          <SpotlightCard
            className={`group flex h-full flex-col justify-between rounded-3xl border p-7 sm:p-9 transition-all duration-300 ${
              selectedPlan === "community"
                ? "border-white/30 bg-[#121212] shadow-xl"
                : "border-white/10 bg-[#0d0d0d] hover:border-white/20"
            }`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  Inner Circle Community
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed min-h-[40px]">
                  Cocok buat lo yang butuh lingkungan positif, diskusi bisnis harian, dan jaringan satu visi.
                </p>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 pt-2">
                <span className="font-display text-4xl sm:text-5xl font-extrabold text-white">
                  Rp 50.000
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  / akses masuk
                </span>
              </div>

              {/* Features List */}
              <ul className="space-y-3.5 pt-4 border-t border-white/10 text-xs sm:text-sm text-zinc-300 font-sans">
                <li className="flex items-start gap-3">
                  <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                  <span>Akses Grup Eksklusif Komunitas Michael</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                  <span>Networking dengan sesama perintis bisnis & kreator</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                  <span>Update insight mingguan seputar Mindset & Strategi</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                  <span>Sesi diskusi terbuka & bedah masalah bareng member</span>
                </li>
              </ul>
            </div>

            {/* CTA Button */}
            <div className="pt-8">
              <a
                href={getWaUrl("Inner Circle Community", "Rp 50.000")}
                target="_blank"
                rel="noreferrer"
                onClick={() => handleChoosePlan("community", "Inner Circle Community", "Rp 50.000")}
                className="w-full rounded-2xl border border-white/20 bg-white/5 py-4 text-center font-mono text-xs font-bold text-white transition-all hover:bg-white/15 hover:border-white/40 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Pilih Inner Circle · Rp 50.000</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Tier 2: Full Digital Workshop + VIP Community (Rp 189.000) - Best Value */}
        <Reveal delay={0.2}>
          <div className="relative h-full">
            <SpotlightCard
              spotlightColor="rgba(0, 255, 102, 0.18)"
              borderColor="rgba(0, 255, 102, 0.6)"
              className="group relative flex h-full flex-col justify-between rounded-3xl border-2 border-white/40 bg-gradient-to-b from-[#141414] via-[#0d0d0d] to-[#080808] p-7 sm:p-9 shadow-2xl shadow-neon/15"
            >
              {/* Badge pinned on top right exactly like user's photo */}
              <div className="absolute -top-3.5 right-6 z-20">
                <span className="rounded-full bg-[#f4f4f0] px-4 py-1 font-mono text-[11px] font-black text-black shadow-lg uppercase tracking-wider">
                  PALING BANYAK DIPILIH (BEST VALUE)
                </span>
              </div>

              <div className="space-y-6 pt-2">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Full Digital Workshop + VIP Community
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed min-h-[40px]">
                    Blueprint lengkap dari perombakan mindset, cara bangun bisnis dari nol, hingga teknik storytelling yang menghasilkan uang.
                  </p>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-2 pt-2">
                  <span className="font-display text-4xl sm:text-5xl font-extrabold text-neon neon-text">
                    Rp 189.000
                  </span>
                  <span className="font-mono text-xs text-zinc-400">
                    / full bundle
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-3.5 pt-4 border-t border-white/10 text-xs sm:text-sm text-zinc-200 font-sans">
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                    <span><strong>Akses Penuh Kelas</strong> / Digital Workshop Eksklusif Batch 3.0</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                    <span className="text-neon font-semibold">GRATIS Akses Inner Circle Community (Senilai Rp 50.000)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                    <span>Framework Storytelling untuk Personal Branding & Jualan</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                    <span>Blueprint Eksekusi Bisnis Praktis (Bukan Sekadar Teori)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-neon font-bold mt-0.5 shrink-0">✓</span>
                    <span>Sesi Live Q&A / Bedah Kasus Langsung Bareng</span>
                  </li>
                </ul>
              </div>

              {/* CTA Button */}
              <div className="pt-8">
                <a
                  href={getWaUrl("Full Digital Workshop + VIP Community", "Rp 189.000")}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => handleChoosePlan("bundle", "Full Digital Workshop + VIP Community", "Rp 189.000")}
                  className="btn-neon w-full py-4 text-center text-xs font-mono font-bold flex items-center justify-center gap-2 shadow-xl shadow-neon/20 cursor-pointer"
                >
                  <span>Ambil Akses Full Workshop · Rp 189.000</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </SpotlightCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default PricingPlans;
