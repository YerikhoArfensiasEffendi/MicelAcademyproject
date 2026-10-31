import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./motion";
import { STORY, TIMELINE } from "./content";

const SeamlessPhoto = ({ src, alt }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="relative aspect-[3/4] overflow-hidden w-full max-w-md mx-auto">
      {/* Foto dengan Parallax yang Menyatu dengan Background */}
      <motion.img
        style={{ y, scale: 1.2 }}
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover grayscale opacity-75 contrast-125"
        loading="lazy"
      />

      {/* Gradasi Halus yang Membaurkan Foto ke Background (Tanpa Bingkai Card) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 35%, #050505 85%)",
        }}
      />

      {/* Caption Elegan Menyatu */}
      <div className="absolute bottom-6 inset-x-6 text-center">
        <p className="font-mono text-xs text-neon font-semibold tracking-wider">
          08.00 s/d 17.00 (+ Macet 2 Jam PP)
        </p>
        <p className="text-xs text-zinc-400 mt-1">
          Rutinitas yang berulang setiap hari, tapi tabungan tidak pernah bertambah.
        </p>
      </div>
    </div>
  );
};

export const Story = () => (
  <section className="relative border-t border-white/10 py-24 md:py-32" data-testid="story-section">
    <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[1fr_1.3fr] items-start">
      {/* Kolom Kiri: Foto Menyatu Tanpa Bingkai Card */}
      <div className="lg:sticky lg:top-28 lg:self-start flex justify-center">
        <SeamlessPhoto src="/img/commute.jpg" alt="Perjalanan pulang kerja yang melelahkan di jalanan Jakarta" />
      </div>

      {/* Kolom Kanan: Narasi Tipografi Mengalir Bebas Card */}
      <div className="space-y-16">
        {STORY.map((s, i) => (
          <Reveal key={i}>
            <div className="border-l-2 border-neon/50 pl-6 md:pl-8 space-y-2">
              <span className="font-mono text-xs font-bold text-neon tracking-widest uppercase">
                Fakta 0{i + 1}
              </span>
              <h3 className="font-display text-2xl font-bold leading-snug text-white md:text-4xl">
                {s.big}
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
                {s.small}
              </p>
            </div>
          </Reveal>
        ))}

        <Reveal>
          <div className="border-t border-white/10 pt-10">
            <p className="font-mono text-xs text-neon uppercase tracking-widest font-semibold">
              Perjalanan Iterasi Materi
            </p>
            <h4 className="mt-2 font-display text-2xl font-bold text-white">
              Dari Eksperimen Nyata Menjadi Blueprint Teruji
            </h4>

            {/* List Garis Tipis Alih-alih Kotak Card Tebal */}
            <div className="mt-6 divide-y divide-white/10" data-testid="timeline">
              {TIMELINE.map((t, idx) => (
                <div key={t.v} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-bold text-neon bg-neon/10 px-2.5 py-1 rounded-md border border-neon/30 shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-white">{t.v}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{t.when}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm leading-relaxed text-zinc-400">
              Artinya semua formula dan hasil yang kamu pelajari di versi 3.0 ini adalah hasil penyempurnaan nyata{" "}
              <span className="text-white font-semibold">dari ratusan jam praktik para peserta sebelumnya.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);
