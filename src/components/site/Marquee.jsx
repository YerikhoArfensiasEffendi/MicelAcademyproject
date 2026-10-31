const WORDS = [
  "Realistis",
  "Bukan janji manis",
  "100% full praktikal",
  "Keluar dari perangkap UMR",
  "Gerak, bukan rebahan",
  "Aksi 48 jam pertama",
  "Sampai jumpa di puncak",
];

export const Marquee = () => (
  <div className="relative overflow-hidden border-y border-white/10 bg-neon py-5 text-black select-none" data-testid="marquee">
    <div className="marquee-track flex w-max">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {WORDS.map((w) => (
            <span key={w} className="flex items-center font-display text-2xl uppercase md:text-4xl font-extrabold tracking-tight">
              <span className="px-6 md:px-10">{w}</span>
              <span className="text-xl">✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);
