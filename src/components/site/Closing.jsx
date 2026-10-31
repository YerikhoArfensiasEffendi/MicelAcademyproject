import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./motion";
import { PRODUCT, waLink } from "./content";
import { RegisterForm } from "./RegisterForm";

export const Closing = () => (
  <section id="daftar" className="relative overflow-hidden border-t border-white/10 py-24 md:py-32" data-testid="closing-section">
    <div className="glow-orb pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px]" />
    <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-2">
      <Reveal>
        <p className="label">Surat dari mentor</p>
        <h2 className="mt-4 font-display text-3xl leading-tight text-white md:text-5xl">
          Ayo kita ubah hidup sama-sama.
        </h2>
        <div className="mt-8 space-y-4 text-base text-zinc-300 md:text-lg leading-relaxed">
          <p>
            Harapanku cuma satu: masterclass ini bisa jadi langkah pertama yang beneran ngubah jalan hidup dan cara pandangmu terhadap uang. Jadi jangan sia-siakan kesempatan untuk melangkah lebih awal.
          </p>
          <p className="text-white font-medium">
            Remember, successful people love to see you win.
          </p>
          <p className="font-display text-xl text-neon pt-2">
            Sampai jumpa di puncak,<br />— {PRODUCT.by}
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-neon/40 bg-neon/5 p-6" data-testid="limited-seats">
          <p className="font-display text-lg text-white font-bold">
            Akses Terbuka untuk Batch 3.0
          </p>
          <p className="mt-2 text-sm text-zinc-300">
            Dapatkan rekaman utuh Full HD, Notion toolkit, script outreach klien, serta arsip tanya jawab live. Akses langsung aktif setelah konfirmasi pembayaran.
          </p>
        </div>

        <a
          href={waLink()}
          target="_blank"
          rel="noreferrer"
          data-testid="closing-cta-btn"
          className="btn-neon mt-8 px-7 py-4 text-sm"
        >
          Beli via WhatsApp · {PRODUCT.price} <ArrowUpRight className="h-4 w-4" />
        </a>
      </Reveal>

      <Reveal delay={0.15}>
        <RegisterForm />
      </Reveal>
    </div>
  </section>
);
