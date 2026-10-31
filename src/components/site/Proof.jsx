import { motion } from "framer-motion";
import { Reveal } from "./motion";
import { PROOFS } from "./content";
import { VerifiedSealIcon } from "./BrandIcons";

const ProofCard = ({ p, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
    whileHover={{ y: -6, scale: 1.015 }}
    className={`group relative mb-4 break-inside-avoid rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 transition-all duration-300 hover:border-neon/60 hover:bg-[#121212] hover:shadow-[0_15px_35px_-10px_rgba(0,255,102,0.15)] cursor-default ${
      p.h === "tall" ? "min-h-[230px]" : "min-h-[170px]"
    }`}
    data-testid={`proof-card-${i}`}
  >
    <div className="flex items-center justify-between">
      <span className="rounded-full border border-neon/40 bg-neon/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-neon">
        {p.tag}
      </span>
      <span className="font-mono text-[11px] text-neon flex items-center gap-1.5">
        <VerifiedSealIcon className="h-3.5 w-3.5 text-neon" />
        <span>Terverifikasi</span>
      </span>
    </div>
    <p className="mt-5 font-mono text-[11px] text-zinc-400 uppercase tracking-wider">Nominal Closing / Transfer</p>
    <p className="font-display text-2xl font-bold text-white group-hover:text-neon transition-colors mt-0.5">{p.amount}</p>
    <p className="mt-3.5 flex items-start gap-2 text-xs sm:text-sm leading-snug text-zinc-300">
      <span className="text-neon mt-0.5 shrink-0">✓</span>
      <span>{p.note}</span>
    </p>
  </motion.div>
);

export const Proof = () => (
  <section id="bukti" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32" data-testid="proof-section">
    <Reveal>
      <div className="inline-flex items-center gap-2 font-mono text-xs text-neon uppercase tracking-wider">
        <VerifiedSealIcon className="h-4 w-4 text-neon" />
        <span>REKAPITULASI BUKTI TRANSFER & CLOSING</span>
      </div>
      <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight text-white md:text-5xl tracking-tight">
        Hasil Nyata dari Mereka yang Langsung Menerapkan, dalam <span className="text-neon">48 Jam Pertama</span>.
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400">
        Bukti transfer masuk, penutupan klien freelance, dan offering letter nyata dari alumni yang langsung mempraktikkan blueprint materi tanpa menunda-nunda.
      </p>
    </Reveal>
    <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-4">
      {PROOFS.map((p, i) => (
        <ProofCard key={i} p={p} i={i} />
      ))}
    </div>
  </section>
);

export default Proof;
