import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Clock,
  Calendar,
  ArrowLeft,
  ArrowRight,
  Share2,
  Tag,
  BookOpen,
  ChevronRight,
  Check,
  Sparkles,
  Award
} from "lucide-react";
import { toast } from "sonner";
import { ARTICLES_DATA } from "@/data/articlesData";
import { VerifiedSealIcon, WhatsAppIcon } from "@/components/site/BrandIcons";

// Helper to format long markdown string into styled React elements
const renderMarkdownContent = (content) => {
  if (!content) return null;
  const lines = content.trim().split("\n");

  const elements = [];
  let currentList = [];
  let inBlockquote = false;
  let blockquoteLines = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${elements.length}`} className="my-4 space-y-2.5 pl-2 text-zinc-300">
          {currentList.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-neon mt-2 shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  const flushBlockquote = () => {
    if (blockquoteLines.length > 0) {
      elements.push(
        <blockquote
          key={`quote-${elements.length}`}
          className="my-6 rounded-2xl border-l-4 border-neon bg-neon/[0.04] p-5 text-sm sm:text-base italic text-zinc-200 leading-relaxed space-y-2"
        >
          {blockquoteLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </blockquote>
      );
      blockquoteLines = [];
      inBlockquote = false;
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    if (line.startsWith("> ")) {
      flushList();
      inBlockquote = true;
      blockquoteLines.push(line.replace(/^>\s*/, "").replace(/\*\*(.*?)\*\*/g, "$1"));
      return;
    } else if (inBlockquote) {
      flushBlockquote();
    }

    if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3
          key={`h3-${idx}`}
          className="mt-8 mb-4 font-display text-xl sm:text-2xl font-bold text-white tracking-tight"
        >
          {line.replace(/^###\s*/, "")}
        </h3>
      );
      return;
    }

    if (line.startsWith("#### ")) {
      flushList();
      elements.push(
        <h4
          key={`h4-${idx}`}
          className="mt-6 mb-3 font-display text-lg font-bold text-neon tracking-tight"
        >
          {line.replace(/^####\s*/, "")}
        </h4>
      );
      return;
    }

    if (line.startsWith("* ") || line.startsWith("- ")) {
      currentList.push(line.replace(/^[\*\-]\s*/, ""));
      return;
    }

    if (/^\d+\.\s/.test(line)) {
      currentList.push(line.replace(/^\d+\.\s*/, ""));
      return;
    }

    if (line === "---") {
      flushList();
      elements.push(<hr key={`hr-${idx}`} className="my-8 border-white/10" />);
      return;
    }

    if (line.length > 0) {
      flushList();
      // Render paragraph
      elements.push(
        <p key={`p-${idx}`} className="my-3 text-sm sm:text-base leading-relaxed text-zinc-300">
          {line}
        </p>
      );
    }
  });

  flushList();
  flushBlockquote();

  return elements;
};

export const BlogDetailPage = ({ onOpenCommunity }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentArticle = ARTICLES_DATA.find((a) => a.id === id) || ARTICLES_DATA[0];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [currentArticle.id]);

  // Find index and prev/next articles
  const currentIndex = ARTICLES_DATA.findIndex((a) => a.id === currentArticle.id);
  const prevArticle = currentIndex > 0 ? ARTICLES_DATA[currentIndex - 1] : null;
  const nextArticle = currentIndex < ARTICLES_DATA.length - 1 ? ARTICLES_DATA[currentIndex + 1] : null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Tautan artikel berhasil disalin ke clipboard!");
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Baca artikel menarik ini: "${currentArticle.title}"\n${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, "_blank");
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-24 pb-28 overflow-hidden">
      {/* Background Grid & Ambient Glow */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-0 opacity-50" />
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[500px] z-0"
        style={{
          background: "radial-gradient(circle at 50% 10%, rgba(0, 255, 102, 0.08) 0%, rgba(5, 5, 5, 0.8) 65%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 md:px-8">
        
        {/* Top Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <nav className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Link to="/" className="hover:text-neon transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <Link to="/blog" className="hover:text-neon transition-colors">
              Insights
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="text-neon font-semibold truncate max-w-[200px] sm:max-w-none">
              {currentArticle.category}
            </span>
          </nav>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-mono text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Semua Artikel</span>
          </Link>
        </div>

        {/* Editorial Article Header */}
        <header className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-neon/15 border border-neon/30 px-3.5 py-1 font-mono text-xs font-semibold text-neon">
              {currentArticle.category}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <Clock className="h-3.5 w-3.5 text-zinc-500" /> {currentArticle.readTime}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
              <Calendar className="h-3.5 w-3.5 text-zinc-500" /> {currentArticle.date}
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {currentArticle.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-normal">
            {currentArticle.excerpt}
          </p>

          {/* Author row & Social Share Buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y border-white/10 py-4">
            <div className="flex items-center gap-3">
              <img
                src={currentArticle.authorImg}
                alt={currentArticle.author}
                className="h-11 w-11 rounded-full object-cover border border-neon/40"
              />
              <div>
                <span className="flex items-center gap-1.5 text-sm font-bold text-white">
                  {currentArticle.author}
                  <VerifiedSealIcon className="h-4 w-4 text-neon inline" />
                </span>
                <span className="text-xs font-mono text-zinc-400 block mt-0.5">
                  {currentArticle.authorRole}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShareWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white hover:border-neon transition-colors cursor-pointer"
                title="Bagikan ke WhatsApp"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 fill-current" />
                <span>Share WA</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-zinc-300 hover:text-white hover:border-neon transition-colors cursor-pointer"
                title="Salin Tautan"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Salin Link</span>
              </button>
            </div>
          </div>
        </header>

        {/* Featured Cover Image */}
        {currentArticle.coverImage && (
          <div className="mt-8 aspect-[21/9] w-full overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl relative">
            <img
              src={currentArticle.coverImage}
              alt={currentArticle.title}
              className="h-full w-full object-cover brightness-90 grayscale-[15%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Main Article Content Body */}
        <article className="mt-10 rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-10 shadow-xl space-y-4">
          <div className="prose prose-invert max-w-none">
            {renderMarkdownContent(currentArticle.content)}
          </div>

          {/* Tags */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-zinc-500 mr-2 flex items-center gap-1">
              <Tag className="h-3 w-3" /> Topik Terkait:
            </span>
            {currentArticle.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-mono text-zinc-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>

        {/* Author Bio Box */}
        <div className="mt-10 rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
          <img
            src={currentArticle.authorImg}
            alt={currentArticle.author}
            className="h-20 w-20 rounded-2xl object-cover border-2 border-neon/40 shrink-0"
          />
          <div className="space-y-2 text-center sm:text-left">
            <span className="font-display text-base font-bold text-white flex items-center justify-center sm:justify-start gap-1.5">
              Ditulis oleh {currentArticle.author}
              <VerifiedSealIcon className="h-4 w-4 text-neon inline" />
            </span>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Praktisi digital dan Founder Micell Academy. Berfokus membagikan sistem berpikir realistis, blueprint karir bebas UMR, dan strategi komersial halal yang dapat dipraktikkan langsung oleh pekerja Indonesia.
            </p>
            <div className="pt-1">
              <button
                onClick={onOpenCommunity}
                className="font-mono text-xs text-neon hover:underline cursor-pointer font-bold inline-flex items-center gap-1"
              >
                Diskusi langsung dengan Michael di WhatsApp VIP →
              </button>
            </div>
          </div>
        </div>

        {/* Previous & Next Article Navigation */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch justify-between gap-4 pt-6 border-t border-white/10">
          {prevArticle ? (
            <Link
              to={`/blog/${prevArticle.id}`}
              className="flex-1 rounded-2xl border border-white/10 bg-[#0a0a0c] p-5 hover:border-neon/40 hover:bg-[#0c0d12] transition-colors group flex items-center gap-4"
            >
              <ArrowLeft className="h-5 w-5 text-zinc-500 group-hover:text-neon group-hover:-translate-x-1 transition-all shrink-0" />
              <div className="min-w-0">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">
                  ← Artikel Sebelumnya
                </span>
                <span className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-neon transition-colors truncate block mt-0.5">
                  {prevArticle.title}
                </span>
              </div>
            </Link>
          ) : (
            <div className="flex-1" />
          )}

          {nextArticle ? (
            <Link
              to={`/blog/${nextArticle.id}`}
              className="flex-1 rounded-2xl border border-white/10 bg-[#0a0a0c] p-5 hover:border-neon/40 hover:bg-[#0c0d12] transition-colors group flex items-center justify-between gap-4 text-right"
            >
              <div className="min-w-0 flex-1">
                <span className="font-mono text-[10px] text-neon uppercase tracking-wider block">
                  Artikel Selanjutnya →
                </span>
                <span className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-neon transition-colors truncate block mt-0.5">
                  {nextArticle.title}
                </span>
              </div>
              <ArrowRight className="h-5 w-5 text-zinc-500 group-hover:text-neon group-hover:translate-x-1 transition-all shrink-0" />
            </Link>
          ) : (
            <div className="flex-1" />
          )}
        </div>

        {/* Lead Magnet CTA Banner at Bottom */}
        <div className="mt-12 rounded-3xl border border-white/15 bg-gradient-to-r from-zinc-950 via-black to-zinc-950 p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
              Gabung Ribuan Pembaca Lainnya
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Dapatkan Update Studi Kasus & Template Setiap Minggu
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Kami membagikan template spreadsheet kalkulator tarif, script penawaran klien, dan riset peluang kerja remote langsung ke grup komunitas resmi.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onOpenCommunity}
                className="btn-neon px-6 py-3 text-xs font-mono font-bold cursor-pointer w-full sm:w-auto"
              >
                Gabung Komunitas Gratis Sekarang
              </button>
              <Link
                to="/materi"
                className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-mono text-zinc-200 hover:border-white/40 transition-colors w-full sm:w-auto"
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

export default BlogDetailPage;
