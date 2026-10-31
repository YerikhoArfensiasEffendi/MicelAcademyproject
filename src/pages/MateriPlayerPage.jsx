import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  Search,
  Star,
  ArrowRight,
  Calendar as CalendarIcon,
  BookOpen,
  Clock,
  Sparkles,
  Layers,
  CheckCircle2
} from "lucide-react";
import { MODULES_DATA, MENTORS_LIST } from "@/data/modulesData";
import { WhatsAppIcon, VerifiedSealIcon } from "@/components/site/BrandIcons";

const CATEGORIES = ["All", "Mindset & Keuangan", "Skill & Portofolio", "AI & Automation", "Klien & Nego", "Bonus"];

export const MateriPlayerPage = ({ onOpenCommunity }) => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter modules
  const filteredModules = MODULES_DATA.filter((m) => {
    const matchesCat = selectedCategory === "All" || m.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === "" ||
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-24 pb-20 md:pt-28 md:pb-28 overflow-hidden">
      {/* 1. Signature Background Grid Matching Website */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-0 opacity-60" />

      {/* 2. Ambient Neon Glow Matching Website */}
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[500px] z-0"
        style={{
          background: "radial-gradient(circle at 50% 12%, rgba(0, 255, 102, 0.08) 0%, rgba(5, 5, 5, 0.6) 60%, transparent 100%)",
        }}
      />
      <div className="spotlight absolute inset-0 z-0 pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        {/* ==============================================================
            PAGE HEADER: Clean, Professional, Matching Website's Typography
        ============================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3.5 py-1 text-xs font-mono text-zinc-300 backdrop-blur mb-3">
              <span className="h-2 w-2 rounded-full bg-neon animate-pulse" />
              <span>Ruang Belajar Digital · Micell Academy</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Classroom & <span className="text-neon neon-text">Masterclass</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              Katalog silabus blueprint keluar dari UMR 3.0. Setiap modul memiliki halaman lengkap tersendiri dengan rekaman video Full HD, action steps interaktif, dan file spreadsheet siap pakai.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCommunity}
              className="btn-neon text-xs px-5 py-2.5 font-mono cursor-pointer"
            >
              <WhatsAppIcon className="h-4 w-4 fill-current" />
              <span>Grup Diskusi VIP</span>
            </button>
            <Link
              to="/"
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-mono text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
            >
              ← Beranda
            </Link>
          </div>
        </div>

        {/* ==============================================================
            2-COLUMN HARMONIOUS LAYOUT (Main Feed 8 cols + Console Hub 4 cols)
        ============================================================== */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ------------------------------------------------------------
              MAIN COURSES FEED (lg:col-span-8)
          ------------------------------------------------------------ */}
          <main className="lg:col-span-8 space-y-6">
            
            {/* Filter Bar & Search Input (Website's Crisp Obsidian Inputs) */}
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/80 backdrop-blur-md p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <input
                    type="text"
                    placeholder="Cari materi, skill komersial, atau tool..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-xl bg-black/60 border border-white/10 pl-10 pr-4 py-2.5 text-xs font-mono text-white placeholder:text-zinc-500 outline-none transition-colors focus:border-neon focus:ring-1 focus:ring-neon/30"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono text-zinc-500 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 shrink-0">
                  <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px]">
                    <strong className="text-neon">{filteredModules.length}</strong> Modul Siap Akses
                  </span>
                </div>
              </div>

              {/* Horizontal Category Tab Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                        isActive
                          ? "bg-neon text-black font-bold shadow-md shadow-neon/20"
                          : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/20"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Empty State */}
            {filteredModules.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0a0a0c] p-12 text-center space-y-3">
                <Search className="h-8 w-8 text-zinc-600 mx-auto" />
                <p className="font-display text-base font-bold text-white">Materi tidak ditemukan</p>
                <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                  Tidak ada materi yang sesuai dengan kata kunci "{searchQuery}". Silakan coba kata kunci lain atau reset filter.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("All");
                  }}
                  className="btn-neon text-xs px-4 py-2 font-mono mt-2"
                >
                  Reset Pencarian
                </button>
              </div>
            )}

            {/* Course Cards List (Each Card Links Directly to its Dedicated Standalone Page) */}
            <div className="space-y-4">
              {filteredModules.map((item) => (
                <Link
                  key={item.id}
                  to={`/materi/${item.id}`}
                  className="group rounded-2xl border border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md p-4 sm:p-5 card-glow hover:border-neon/40 hover:bg-[#0c0d12] transition-all duration-300 cursor-pointer flex flex-col sm:flex-row items-stretch gap-5 block"
                >
                  {/* Left: Thumbnail with Floating Tags */}
                  <div className="relative aspect-[16/10] sm:w-60 sm:h-38 shrink-0 overflow-hidden rounded-xl bg-black border border-white/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-500 brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                    {/* Badge Icon Top Left */}
                    <div className="absolute top-2.5 left-2.5 grid h-7 w-7 place-items-center rounded-lg bg-black/75 backdrop-blur border border-white/15 text-xs">
                      {item.badgeIcon}
                    </div>

                    {/* Price/Duration Badge Top Right */}
                    <div className="absolute top-2.5 right-2.5">
                      {item.priceTag === "FREE" ? (
                        <span className="rounded bg-neon/15 border border-neon/40 px-2 py-0.5 text-[10px] font-mono font-bold text-neon backdrop-blur">
                          FREE
                        </span>
                      ) : (
                        <span className="rounded bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-mono font-semibold text-zinc-300 backdrop-blur">
                          {item.duration}
                        </span>
                      )}
                    </div>

                    {/* Schedule / Status Info Bottom Left */}
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between text-[10px] font-mono text-zinc-300">
                      <span className="truncate bg-black/60 backdrop-blur px-2 py-0.5 rounded border border-white/10">
                        {item.date}
                      </span>
                      <span className="flex items-center gap-1 text-neon bg-black/60 backdrop-blur px-1.5 py-0.5 rounded border border-neon/20 font-bold">
                        Buka Halaman →
                      </span>
                    </div>
                  </div>

                  {/* Right: Content Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between space-y-3">
                    <div>
                      {/* Category Label & Star Rating */}
                      <div className="flex items-start justify-between gap-3">
                        <span className="font-mono text-[10px] text-neon font-bold uppercase tracking-wider">
                          MODUL {item.num} · {item.category}
                        </span>

                        {/* Gold Star Rating */}
                        <div className="flex items-center gap-1 font-mono text-xs text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20 shrink-0">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          <span className="font-bold">{item.rating}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h2 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-neon transition-colors mt-1 leading-snug">
                        {item.title}
                      </h2>

                      {/* 2-line Description */}
                      <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    {/* Footer Row: Tags + Explicit Dedicated Page Trigger */}
                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-mono text-zinc-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="hidden sm:inline font-mono text-[11px] text-zinc-400 group-hover:text-neon transition-colors font-bold">
                          Pelajari Modul Ini
                        </span>
                        <div className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 group-hover:bg-neon group-hover:text-black group-hover:border-neon transition-all shrink-0">
                          <ArrowRight className="h-4 w-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </main>

          {/* ------------------------------------------------------------
              RIGHT CONSOLE HUB (lg:col-span-4 - Sticky Sidebar)
          ------------------------------------------------------------ */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Student VIP Profile Card */}
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src="/img/hero.jpg"
                      alt="Student VIP Profile"
                      className="h-11 w-11 rounded-full object-cover border border-white/20"
                    />
                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-neon border-2 border-black" />
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-xs font-bold text-white">
                      Student VIP Member <VerifiedSealIcon className="h-3.5 w-3.5 text-neon" />
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 block mt-0.5">
                      Batch 3.0 · Akses Seumur Hidup
                    </span>
                  </div>
                </div>
                <span className="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-mono text-neon font-semibold">
                  ACTIVE
                </span>
              </div>

              {/* Progress Tracker (Unified Neon Theme) */}
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-zinc-400">Modul Inti Selesai</span>
                  <span className="text-neon font-bold">80% (6/8 Modul)</span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/60 border border-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-neon rounded-full"
                    style={{ width: "80%" }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] pt-1">
                  <span className="text-zinc-400">Bonus Toolkit & Action Plan</span>
                  <span className="text-zinc-200 font-bold">60%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-black/60 border border-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-zinc-600 to-emerald-400 rounded-full"
                    style={{ width: "60%" }}
                  />
                </div>
              </div>
            </div>

            {/* Oktober 2026 Interactive Calendar Widget (Website Theme) */}
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md p-5 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-display font-bold text-white flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-neon" />
                  Jadwal Belajar
                </span>
                <span className="font-mono text-[11px] text-zinc-400">Oktober 2026</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 text-center font-mono text-[10px] text-zinc-500 gap-1">
                <span>MIN</span>
                <span>SEN</span>
                <span className="text-neon font-bold">SEL</span>
                <span>RAB</span>
                <span>KAM</span>
                <span>JUM</span>
                <span>SAB</span>
              </div>

              <div className="grid grid-cols-7 text-center font-mono text-xs gap-1">
                <span className="py-1 text-zinc-600">12</span>
                <span className="py-1 text-zinc-600">13</span>
                <span className="py-1 rounded-lg bg-neon text-black font-bold shadow-md shadow-neon/30">14</span>
                <span className="py-1 text-zinc-300">15</span>
                <span className="py-1 text-zinc-300">16</span>
                <span className="py-1 text-zinc-300">17</span>
                <span className="py-1 text-zinc-300">18</span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-neon font-semibold">Live Q&A Mendatang</span>
                  <span className="text-zinc-500">20.00 WIB</span>
                </div>
                <p className="text-zinc-300 font-display font-bold text-xs">
                  Sesi Bedah Portofolio & Audit Klien Bareng Michael
                </p>
              </div>
            </div>

            {/* Mentors Directory */}
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/90 backdrop-blur-md p-5 space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-3">
                <span className="font-display font-bold text-white">Instruktur & Mentor</span>
                <span className="font-mono text-[11px] text-neon">4 Mentor Aktif</span>
              </div>

              <div className="space-y-3">
                {MENTORS_LIST.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between rounded-xl p-2 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={m.img}
                        alt={m.name}
                        className="h-9 w-9 rounded-full object-cover border border-white/10 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate flex items-center gap-1">
                          {m.name} {m.verified && <VerifiedSealIcon className="h-3 w-3 text-neon inline shrink-0" />}
                        </p>
                        <p className="text-[10px] font-mono text-zinc-400 truncate">{m.role}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-zinc-500 shrink-0">{m.exp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* VIP WhatsApp Community Card (Action Trigger) */}
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#0e1310] to-[#0a0a0c] p-5 text-center relative overflow-hidden">
              <div className="relative z-10 space-y-3">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-neon/15 text-neon border border-neon/30">
                  <WhatsAppIcon className="h-6 w-6 fill-neon" />
                </div>
                <p className="font-display text-base font-bold text-white">
                  Komunitas Diskusi VIP
                </p>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Tanya jawab harian, konsultasi penawaran klien, dan networking sesama alumni pekerja.
                </p>
                <button
                  type="button"
                  onClick={onOpenCommunity}
                  className="btn-neon w-full py-3 text-xs font-mono font-bold cursor-pointer"
                >
                  Masuk Grup VIP Sekarang →
                </button>
              </div>
            </div>

          </aside>
        </div>
      </div>
    </div>
  );
};

export default MateriPlayerPage;
