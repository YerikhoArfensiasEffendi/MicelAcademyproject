import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Calendar, ArrowUpRight, BookOpen, ChevronRight, Tag } from "lucide-react";
import { ARTICLES_DATA, ARTICLE_CATEGORIES } from "@/data/articlesData";
import { VerifiedSealIcon } from "@/components/site/BrandIcons";

export const BlogPage = ({ onOpenCommunity }) => {
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredArticles =
    selectedCategory === "Semua"
      ? ARTICLES_DATA
      : ARTICLES_DATA.filter((a) => a.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-28">
      {/* Hero Header */}
      <div className="relative border-b border-white/10 overflow-hidden py-16 md:py-20 bg-gradient-to-b from-black via-zinc-950 to-[#050505]">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-10 text-center">
          <span className="font-mono text-xs font-bold text-neon uppercase tracking-widest">
            Knowledge Base & Resource Hub
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white sm:text-5xl md:text-6xl tracking-tight">
            Artikel, Riset & Blueprint Karir Bebas UMR
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-sm text-zinc-300 md:text-base leading-relaxed">
            Kumpulan tulisan praktikal, analisis finansial tanpa filter, dan studi kasus nyata
            tentang bagaimana talenta Indonesia membangun kemandirian finansial dari nol. Setiap artikel memiliki halaman lengkap tersendiri.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {ARTICLE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-mono transition-all cursor-pointer ${
                    isActive
                      ? "bg-neon text-black font-bold shadow-md shadow-neon/20"
                      : "border border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              to={`/blog/${article.id}`}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 card-glow hover:border-neon/40 hover:bg-[#0c0d12] transition-all block cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="rounded bg-neon/10 border border-neon/30 px-2.5 py-0.5 text-neon font-semibold">
                    {article.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {article.readTime}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-neon transition-colors leading-snug">
                  {article.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {article.excerpt}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-white/[0.02] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer row with explicit page navigation trigger */}
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono text-zinc-400">
                <span>{article.date} · {article.author}</span>
                <span className="flex items-center gap-1 font-semibold text-neon group-hover:translate-x-1 transition-transform">
                  Baca Halaman Lengkap →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Lead Magnet CTA Section at Bottom of Blog */}
        <div className="mt-16 rounded-3xl border border-white/15 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-8 sm:p-12 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
              Gabung Ribuan Pembaca Lainnya
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Dapatkan Update Studi Kasus & Template Setiap Minggu
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Kami membagikan template spreadsheet kalkulator tarif, script penawaran klien, dan riset peluang kerja remote langsung ke grup komunitas resmi.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onOpenCommunity}
                className="btn-neon px-6 py-3.5 text-xs font-mono font-bold cursor-pointer w-full sm:w-auto"
              >
                Gabung Komunitas Gratis Sekarang
              </button>
              <Link
                to="/materi"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-mono text-zinc-200 hover:border-white/40 transition-colors w-full sm:w-auto"
              >
                Lihat Ruang Belajar & Video Player →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
