import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./motion";
import { Laptop, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { WhatsAppIcon, VerifiedSealIcon } from "./BrandIcons";

export const VisualShowcase = ({ onOpenCommunity }) => {
  const ref1 = useRef(null);
  const ref2 = useRef(null);

  const { scrollYProgress: sp1 } = useScroll({ target: ref1, offset: ["start end", "end start"] });
  const y1 = useTransform(sp1, [0, 1], ["-8%", "8%"]);

  const { scrollYProgress: sp2 } = useScroll({ target: ref2, offset: ["start end", "end start"] });
  const y2 = useTransform(sp2, [0, 1], ["-8%", "8%"]);

  return (
    <section className="relative border-t border-white/10 py-24 md:py-32 overflow-hidden bg-[#050505]">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-neon uppercase tracking-wider">
              <VerifiedSealIcon className="h-4 w-4 text-neon" />
              <span>EKOSISTEM & REALITAS PRAKTIK</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-white md:text-5xl tracking-tight">
              Bukan Teori di Atas Kertas. Ini Suasana Kerja Nyata.
            </h2>
            <p className="mt-4 text-base text-zinc-300 md:text-lg leading-relaxed">
              Semua modul dirancang dari workstation kerja riil, terbukti langsung dari cara kami meriset pasar, menguji otomasi AI,
              hingga berdiskusi memecahkan kendala klien bersama ribuan alumni lainnya.
            </p>
          </div>
        </Reveal>

        {/* Visual 1: Workstation Setup - Seamless Blend */}
        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
          <div ref={ref1} className="relative aspect-[16/10] overflow-hidden rounded-none">
            <motion.img
              style={{ y: y1, scale: 1.15 }}
              src="/img/workspace.jpg"
              alt="Workstation modern setup"
              className="absolute inset-0 h-full w-full object-cover grayscale-[30%] brightness-90 contrast-125"
              loading="lazy"
            />
            {/* Seamless Edge Blends */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, transparent 30%, #050505 85%)",
              }}
            />
          </div>

          <Reveal>
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-neon">
                <Laptop className="h-4 w-4" />
                <span>PRAKTIK LANGSUNG DI LAPTOP PRIBADI</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                Alur Kerja Digital yang Siap Pakai Tanpa Gelar IT
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
                Kamu tidak perlu kuliah ilmu komputer 4 tahun. Di materi ini kita langsung membedah
                tool gratis, ekstensi AI, dan template yang langsung bisa kamu deploy dalam 48 jam
                pertama untuk menghasilkan output profesional.
              </p>
              <div className="pt-2">
                <Link
                  to="/materi"
                  className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-neon hover:underline"
                >
                  <span>Buka Video Player & Rincian Silabus</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Visual 2: Community Collaboration - Seamless Blend */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                <WhatsAppIcon className="h-4 w-4 fill-emerald-400" />
                <span>JARINGAN & DUKUNGAN SESAMA PEJUANG</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
                Tidak Lagi Berjuang Sendirian di Tengah Malam
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
                Beban mental terbesar saat mencoba keluar dari rutinitas adalah rasa sendirian dan tidak
                tahu bertanya ke siapa saat mentok. Di grup komunitas kami, kamu bisa bertukar feedback
                portofolio, lowongan freelance internal, hingga sharing problem nyata.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenCommunity}
                  className="btn-neon px-5 py-2.5 text-xs font-mono font-semibold cursor-pointer flex items-center gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4 fill-black" />
                  <span>Gabung Komunitas WhatsApp Gratis</span>
                </button>
              </div>
            </div>
          </Reveal>

          <div ref={ref2} className="relative aspect-[16/10] overflow-hidden rounded-none order-1 lg:order-2">
            <motion.img
              style={{ y: y2, scale: 1.15 }}
              src="/img/community.jpg"
              alt="Komunitas diskusi belajar bersama"
              className="absolute inset-0 h-full w-full object-cover grayscale-[30%] brightness-90 contrast-125"
              loading="lazy"
            />
            {/* Seamless Edge Blends */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505] pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at center, transparent 30%, #050505 85%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisualShowcase;
