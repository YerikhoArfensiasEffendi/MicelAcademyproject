import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { Reveal } from "./motion";

const Counter = ({ to, prefix = "", suffix = "", testid }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [v, setV] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const c = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (n) => setV(Math.round(n)),
    });
    return () => c.stop();
  }, [inView, to]);

  return (
    <span ref={ref} data-testid={testid}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
};

export const Reality = () => (
  <section id="realita" className="bg-white py-24 text-black md:py-32" data-testid="reality-section">
    <div className="mx-auto max-w-7xl px-5 md:px-10">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-zinc-600">Tapi —</p>
        <h2 className="mt-4 font-display text-4xl uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
          Ini bukan buat kamu yang ngarepin <span className="bg-black px-2 text-neon">kaya instan.</span>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <Reveal className="space-y-5 text-base leading-relaxed text-zinc-800 md:text-lg">
          <p>
            Modal rebahan, kerjanya cuma main HP tanpa mau mikir, lalu berharap tiba-tiba dapat gaji 2 digit? Pikiranmu begitu?{" "}
            <b>Silahkan tutup halaman ini sekarang juga.</b>
          </p>
          <p>
            Di balik semua pencapaian di atas, ada proses disiplin yang harus dijalani. Harus meluangkan waktu belajar sepulang kerja, melawan rasa malas, dan berani mencoba hal baru yang mungkin terasa bikin canggung di awal.
          </p>
          <p>
            Karena faktanya, banyak orang tahu apa yang harus dilakukan, tapi menolak mengeksekusinya. Punya mimpi besar tapi tidak mau bayar harganya dengan aksi.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-black p-6 text-white shadow-xl">
            <p className="font-display text-5xl md:text-6xl font-extrabold text-white">
              <Counter to={700} suffix="+" testid="stat-participants" />
            </p>
            <p className="mt-3 text-sm text-zinc-300">
              orang telah mengakses materi masterclass ini.
            </p>
          </div>

          <div className="rounded-3xl bg-neon p-6 text-black shadow-xl">
            <p className="font-display text-5xl md:text-6xl font-extrabold text-black">
              <Counter to={50} prefix="<" testid="stat-actiontakers" />
            </p>
            <p className="mt-3 text-sm font-semibold text-black/90">
              yang punya hasil nyata. Karena cuma mereka yang berani <b>gerak & eksekusi.</b>
            </p>
          </div>

          <p className="col-span-2 text-base leading-relaxed text-zinc-800 mt-2">
            Sisanya? Cuma termotivasi sebentar, simpan videonya di folder, lalu balik ke rutinitas biasa tanpa perubahan apa pun. 0 aksi.{" "}
            <br />
            <b>Tapi kalau kamu tipe orang yang siap berjuang dan butuh arahan konkret yang bisa langsung diterapkan? Ini untukmu.</b>
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);
