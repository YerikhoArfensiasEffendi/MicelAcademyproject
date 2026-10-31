import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Globe2, BookOpen, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "./motion";
import { MODULES } from "./content";
import { VerifiedSealIcon } from "./BrandIcons";

export const Modules = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggle = (i) => {
    setExpandedIndex(expandedIndex === i ? null : i);
  };

  return (
    <section id="modul" className="relative mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="modules-section">
      <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-white/10 pb-10">
        <div>
          <p className="label flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-neon" /> Silabus Kurikulum · Micell Academy
          </p>
          <h2 className="mt-4 font-display text-3xl font-extrabold text-white md:text-5xl">
            Emangnya dapat apa aja sih?
          </h2>
        </div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <p className="max-w-sm text-sm text-zinc-400">
            8 modul inti padat daging + 1 bonus spesial. Rekaman lengkap Full HD tersimpan di cloud seumur hidup.
          </p>
          <Link
            to="/materi"
            className="btn-neon text-xs px-4 py-2.5 font-mono shrink-0"
          >
            Buka Ruang Belajar & Player →
          </Link>
        </div>
      </Reveal>

      {/* Silabus Terbuka: Mengalir Bebas Tanpa Kotak Card Terisolasi */}
      <div className="mt-8 divide-y divide-white/10">
        {MODULES.map((m, i) => {
          const isExpanded = expandedIndex === i;
          return (
            <div
              key={m.t}
              className="py-6 transition-colors hover:bg-white/[0.02] px-3 -mx-3 rounded-xl cursor-pointer"
              onClick={() => toggle(i)}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-6">
                  {/* Nomor Modul Elegan */}
                  <span className="font-display text-3xl sm:text-4xl font-extrabold text-white/20 transition-colors group-hover:text-neon">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {m.t}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400 max-w-2xl leading-relaxed">
                      {m.d}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 self-end sm:self-center shrink-0">
                  <span className="font-mono text-xs text-neon bg-neon/10 px-3 py-1 rounded-full border border-neon/30">
                    Modul 0{i + 1}
                  </span>
                  <div
                    className={`grid h-8 w-8 place-items-center rounded-full border border-white/10 text-zinc-400 transition-transform duration-300 ${
                      isExpanded ? "rotate-180 text-neon border-neon/40" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </div>
              </div>

              {/* Rincian Expandable Materi */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 pt-4 border-t border-white/5 pl-14 sm:pl-16 grid gap-4 sm:grid-cols-2 text-xs text-zinc-300">
                      <div>
                        <p className="font-mono uppercase text-neon font-semibold text-[10px] tracking-wider mb-2">
                          Fokus Pembahasan:
                        </p>
                        <p className="leading-relaxed text-zinc-300">
                          {m.d} Dilengkapi studi kasus nyata dari alumni yang berhasil keluar dari situasi serupa.
                        </p>
                      </div>
                      <div className="flex items-center sm:justify-end">
                        <Link
                          to="/materi"
                          className="inline-flex items-center gap-1.5 text-neon hover:underline font-mono text-xs font-semibold"
                        >
                          Lihat video player & rincian materi lengkap <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Bonus Module Banner Terintegrasi Menyatu */}
      <Reveal className="mt-12">
        <div
          className="relative overflow-hidden rounded-2xl bg-neon p-6 text-black md:flex md:items-center md:justify-between md:p-8 shadow-2xl"
          data-testid="module-bonus"
        >
          <div className="flex items-start md:items-center gap-5">
            <Globe2 className="h-10 w-10 shrink-0 mt-1 md:mt-0" />
            <div>
              <span className="font-mono text-xs font-black uppercase tracking-widest bg-black text-white px-2.5 py-0.5 rounded">
                MODUL BONUS EKSKLUSIF
              </span>
              <p className="font-display text-xl md:text-2xl font-extrabold mt-1.5">
                Blueprint & Cara Dapat Kerja Remote 2 Digit USD.
              </p>
              <p className="text-xs text-black/80 mt-1">
                Panduan melamar perusahaan luar negeri tanpa harus keluar negeri.
              </p>
            </div>
          </div>
          <div className="mt-4 md:mt-0 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="font-mono text-xs font-bold rounded-full bg-black/10 px-3.5 py-1.5 border border-black/20">
              + Rekaman Sudah Include
            </span>
            <Link
              to="/materi"
              className="bg-black text-white px-4 py-2 rounded-full font-mono text-xs font-bold hover:bg-zinc-800 transition-colors"
            >
              Putar di Player →
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
