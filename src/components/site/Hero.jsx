import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MaskLine } from "./motion";
import { PRODUCT } from "./content";
import { VerifiedSealIcon } from "./BrandIcons";
import { VoiceNotePlayer } from "./VoiceNotePlayer";

export const Hero = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-[90vh] overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28 flex items-center justify-center"
      data-testid="hero-section"
    >
      {/* 1. Wallpaper Background Foto Menyatu dengan Gradasi */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 pointer-events-none"
      >
        <img
          src="/img/hero.jpg"
          alt="Michael Natanael Wijaya - Tutorial Realistis Keluar Dari Gaji UMR 3.0"
          className="h-full w-full object-cover object-center grayscale-[20%] opacity-35 brightness-75 contrast-125"
          loading="eager"
        />
      </motion.div>

      {/* 2. Gradasi Berlapis Halus & Seamless */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#050505]/95 via-[#050505]/65 to-[#050505] pointer-events-none" />
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 35%, rgba(0, 255, 102, 0.08) 0%, rgba(5, 5, 5, 0.6) 55%, #050505 95%)",
        }}
      />
      <div className="spotlight absolute inset-0 z-[3] pointer-events-none opacity-80" />

      {/* 3. Grid Kotak-Kotak Signature */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-[4]" />

      {/* 4. Konten Hero: PALING ATAS ADALAH JUDUL (DI ATAS JUDUL TIDAK ADA APAPUN LAGI) */}
      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center flex flex-col items-center">
        {/* JUDUL UTAMA BERADA PALING ATAS */}
        <h1
          className="font-display text-[12vw] leading-[0.92] tracking-tight text-white sm:text-7xl lg:text-[5.6rem] mx-auto text-center"
          data-testid="hero-title"
        >
          <MaskLine delay={0.1}>Cara keluar</MaskLine>
          <MaskLine delay={0.25}>dari gaji</MaskLine>
          <MaskLine delay={0.4} className="text-neon neon-text">
            UMR 3.0
          </MaskLine>
        </h1>

        {/* Subtitle Deskriptif */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 max-w-2xl mx-auto text-center text-base leading-relaxed text-zinc-300 md:text-xl font-normal"
        >
          {PRODUCT.title}. Bukan jualan mimpi atau janji kaya kilat, melainkan blueprint praktikal yang bisa kamu jalankan sepulang kerja untuk membangun skill, portofolio nyata, dan menaikkan penghasilan menuju 2 digit.
        </motion.p>

        {/* Info Praktisi & Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-4 py-1.5 text-xs font-mono text-zinc-300 backdrop-blur"
        >
          <span className="h-2 w-2 rounded-full bg-neon animate-pulse" />
          <span className="flex items-center gap-1.5">
            Dipandu langsung oleh <strong className="text-white font-semibold flex items-center gap-1">{PRODUCT.by} <VerifiedSealIcon className="h-3.5 w-3.5 text-neon inline" /></strong> · Founder Micell Academy
          </span>
        </motion.div>

        {/* Card Rekaman Suara Menggantikan Price Card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 w-full max-w-2xl text-left"
          data-testid="hero-voice-card"
        >
          <VoiceNotePlayer />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
