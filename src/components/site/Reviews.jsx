import { useState } from "react";
import { Star, ArrowUpRight } from "lucide-react";
import { Reveal } from "./motion";
import { VerifiedSealIcon, InstagramIcon, LinkedInIcon, QuoteWatermark } from "./BrandIcons";
import { SpotlightCard } from "./SpotlightCard";

const DETAILED_REVIEWS = [
  {
    name: "Riski Febriansyah",
    handle: "@rski.ferdiansyah",
    platform: "instagram",
    role: "Ex-Staff Logistik Jakarta",
    achievement: "Deal Klien Pertama Rp 2.500.000",
    batch: "Batch 2.0",
    text: "Berguna banget, daging banget serius tanpa basa-basi. Cara Michael jelasin itu realistis dan bikin ngerasa: bisa nih melangkah tanpa harus nunggu kondisi ideal atau laptop mahal.",
    gradient: "from-emerald-500/20 to-teal-500/5",
  },
  {
    name: "Dimas Pratama",
    handle: "@dimaspratama_",
    platform: "instagram",
    role: "Admin Distributor Jawa Tengah",
    achievement: "Remote Work Dashboard Rp 18.000.000/bln",
    batch: "Batch 2.0",
    text: "Pengalaman yang dibagikan sangat relate dengan struggle banyak anak muda saat ini. Terutama bagian bikin portofolio tiruan, beneran ngebuka jalan buat dapat klien pertama tanpa pengalaman formal.",
    gradient: "from-neon/20 to-emerald-500/5",
  },
  {
    name: "Annisa Larasati",
    handle: "@annisa.laras",
    platform: "instagram",
    role: "Copywriter & Social Media Specialist",
    achievement: "Retainer Klien UMKM Rp 4.200.000/bln",
    batch: "Batch 1.0",
    text: "Lebih mengutamakan esensi dan cara berpikir strategis daripada nyuapin hal teknis yang sebenarnya bisa dicari sendiri di Google. Sangat membuka pikiran cara menjual value ke pemilik bisnis.",
    gradient: "from-green-500/20 to-lime-500/5",
  },
  {
    name: "Fikri Firmansyah",
    handle: "@fikrifrmnsyh",
    platform: "linkedin",
    role: "Frontend Developer Junior",
    achievement: "Tembus Kerja Remote Perusahaan Singapura",
    batch: "Batch 2.0",
    text: "Nampar banget + daging banget. Berjam-jam tapi jujur gak bosen dengerin karena contoh kasusnya nyata dan relate banget sama dunia kerja Indonesia. Bukan kelas motivasi kosong.",
    gradient: "from-teal-500/20 to-emerald-500/5",
  },
  {
    name: "Budi Santoso",
    handle: "@budisantoso.id",
    platform: "instagram",
    role: "Admin Operasional Gudang",
    achievement: "Side-Income Stabil Melebihi Gaji Pokok",
    batch: "Batch 1.0",
    text: "Runtut, jelas, asik, dan no wasted time. Omongannya realistis dan ga dimanis-manisin dengan janji instan. Di modul alokasi waktu itu beneran ngebantu aku yang kerjanya 10 jam sehari.",
    gradient: "from-lime-500/20 to-emerald-500/5",
  },
  {
    name: "Kevin Kurniawan",
    handle: "@kevin.kurnia",
    platform: "instagram",
    role: "Freelance Landing Page Builder",
    achievement: "Closing 2 Klien dalam 48 Jam Pertama",
    batch: "Batch 2.0",
    text: "To the point, sangat aplikatif. Script DM-nya langsung aku tes ke 5 bisnis lokal dan dapat 1 respons positif dalam 48 jam pertama. Balik modal dari pembelian webinar ini cuma dalam seminggu!",
    gradient: "from-neon/25 to-teal-500/5",
  },
];

export const Reviews = () => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  return (
    <section id="bukti" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="reviews-section">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs text-neon uppercase tracking-wider">
              <VerifiedSealIcon className="h-4 w-4 text-neon" />
              <span>TESTIMONI TERVERIFIKASI · ALUMNI BATCH 1.0 & 2.0</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl tracking-tight">
              Bukan Teori. Ini Kata Mereka yang Sudah Melangkah.
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Semua ulasan berasal dari peserta riil yang mempraktikkan script penawaran, portofolio tiruan, dan modul alokasi finansial.
          </p>
        </div>
      </Reveal>

      {/* Testimonial Cards Grid with Rich Hover Effects */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {DETAILED_REVIEWS.map((review, i) => {
          const isHovered = hoveredIdx === i;

          return (
            <Reveal key={review.name} delay={(i % 3) * 0.08}>
              <SpotlightCard
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`group relative flex h-full flex-col justify-between p-7 transition-all duration-300 ease-out cursor-default ${
                  isHovered
                    ? "border-neon/60 bg-gradient-to-b from-[#141414] to-[#080808] -translate-y-2 shadow-[0_20px_40px_-15px_rgba(0,255,102,0.18)]"
                    : "border-white/10 bg-[#0d0d0d] hover:border-white/20"
                }`}
                data-testid={`review-card-${i}`}
              >
                {/* Background Subtle Gradient Glow */}
                <div
                  className={`absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 ${
                    isHovered ? "opacity-60 bg-neon/15" : "opacity-0"
                  }`}
                />

                {/* Subtle Quote Watermark in Background */}
                <div
                  className={`absolute right-4 top-4 text-white/5 transition-all duration-300 pointer-events-none ${
                    isHovered ? "text-neon/15 scale-110" : ""
                  }`}
                >
                  <QuoteWatermark className="h-12 w-12" />
                </div>

                {/* Card Top: Rating, Batch & Outcome Tag */}
                <div className="relative z-10 space-y-3">
                  <div className="flex items-center justify-between">
                    {/* 5-Star Rating */}
                    <div className="flex items-center gap-1 text-neon">
                      {[...Array(5)].map((_, k) => (
                        <Star key={k} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>

                    {/* Batch Badge */}
                    <span className="font-mono text-[10px] text-zinc-400 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      {review.batch}
                    </span>
                  </div>

                  {/* Tangible Outcome Tag */}
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-neon/40 bg-neon/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-neon">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse" />
                    <span>{review.achievement}</span>
                  </div>

                  {/* Review Text */}
                  <blockquote className="mt-4 text-sm leading-relaxed text-zinc-200 font-sans">
                    "{review.text}"
                  </blockquote>
                </div>

                {/* Card Bottom: Author Info, Role & Verified Badge */}
                <figcaption className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Stylized Avatar with Initial */}
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/15 font-display text-sm font-bold text-white group-hover:border-neon/60 transition-colors">
                      {review.name.charAt(0)}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="block text-sm font-bold text-white truncate group-hover:text-neon transition-colors">
                          {review.name}
                        </span>
                        <VerifiedSealIcon className="h-3.5 w-3.5 text-neon shrink-0" title="Alumni Terverifikasi" />
                      </div>
                      <span className="block text-xs text-zinc-400 truncate">
                        {review.role}
                      </span>
                    </div>
                  </div>

                  {/* Social Handle Tag */}
                  <span className="font-mono text-[11px] text-zinc-500 group-hover:text-zinc-300 transition-colors shrink-0 flex items-center gap-1">
                    {review.platform === "instagram" ? (
                      <InstagramIcon className="h-3 w-3" />
                    ) : (
                      <LinkedInIcon className="h-3 w-3" />
                    )}
                    <span className="hidden sm:inline">{review.handle}</span>
                  </span>
                </figcaption>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Reviews;
