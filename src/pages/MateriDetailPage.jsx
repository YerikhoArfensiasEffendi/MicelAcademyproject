import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Circle,
  FileSpreadsheet,
  FileText,
  FileCode,
  ArrowRight,
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  Download,
  Share2,
  Check,
  BookOpen,
  HelpCircle,
  Sparkles,
  ChevronRight,
  ListOrdered,
  Layers,
  Award
} from "lucide-react";
import { toast } from "sonner";
import { MODULES_DATA, MENTORS_LIST } from "@/data/modulesData";
import { WhatsAppIcon, VerifiedSealIcon } from "@/components/site/BrandIcons";

export const MateriDetailPage = ({ onOpenCommunity }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find module
  const currentModule = MODULES_DATA.find((m) => m.id === id) || MODULES_DATA[0];

  // Video Player States
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [playerProgress, setPlayerProgress] = useState(25);
  const [isCompleted, setIsCompleted] = useState(false);

  // Checklist state stored in localStorage per module
  const [completedSteps, setCompletedSteps] = useState({});

  useEffect(() => {
    // Scroll to top on page or module change
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Load completed steps from localStorage
    const saved = localStorage.getItem(`micell_steps_${currentModule.id}`);
    if (saved) {
      try {
        setCompletedSteps(JSON.parse(saved));
      } catch (e) {
        setCompletedSteps({});
      }
    } else {
      setCompletedSteps({});
    }

    // Check if module is marked completed
    const completedModules = JSON.parse(localStorage.getItem("micell_completed_modules") || "[]");
    setIsCompleted(completedModules.includes(currentModule.id));
    setIsPlaying(false);
  }, [currentModule.id]);

  // Video progress timer simulation
  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        setPlayerProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 0.3 * playbackSpeed;
        });
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed]);

  const handleToggleStep = (stepIdx) => {
    const next = { ...completedSteps, [stepIdx]: !completedSteps[stepIdx] };
    setCompletedSteps(next);
    localStorage.setItem(`micell_steps_${currentModule.id}`, JSON.stringify(next));
    if (!completedSteps[stepIdx]) {
      toast.success("Langkah praktik berhasil diselesaikan!");
    }
  };

  const handleMarkModuleCompleted = () => {
    const completedModules = JSON.parse(localStorage.getItem("micell_completed_modules") || "[]");
    if (!completedModules.includes(currentModule.id)) {
      completedModules.push(currentModule.id);
      localStorage.setItem("micell_completed_modules", JSON.stringify(completedModules));
      setIsCompleted(true);
      toast.success(`Selamat! Modul ${currentModule.num} berhasil ditandai selesai.`);
    } else {
      const filtered = completedModules.filter((mId) => mId !== currentModule.id);
      localStorage.setItem("micell_completed_modules", JSON.stringify(filtered));
      setIsCompleted(false);
      toast.info("Status modul diubah menjadi belum selesai.");
    }
  };

  const handleDownload = (resName) => {
    toast.success(`Mengunduh file materi: ${resName}`);
  };

  // Find prev & next modules
  const prevModule = currentModule.prevId ? MODULES_DATA.find((m) => m.id === currentModule.prevId) : null;
  const nextModule = currentModule.nextId ? MODULES_DATA.find((m) => m.id === currentModule.nextId) : null;

  // Completed steps count
  const checkedStepsCount = Object.values(completedSteps).filter(Boolean).length;
  const totalStepsCount = currentModule.steps?.length || 0;
  const checklistPercentage = totalStepsCount > 0 ? Math.round((checkedStepsCount / totalStepsCount) * 100) : 0;

  return (
    <div className="relative min-h-screen bg-[#050505] text-white pt-24 pb-28 overflow-hidden">
      {/* Background Grid & Ambient Glow */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-0 opacity-50" />
      <div
        className="pointer-events-none absolute top-0 inset-x-0 h-[550px] z-0"
        style={{
          background: "radial-gradient(circle at 50% 10%, rgba(0, 255, 102, 0.08) 0%, rgba(5, 5, 5, 0.8) 65%, transparent 100%)",
        }}
      />
      <div className="spotlight absolute inset-0 z-0 pointer-events-none opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        
        {/* ==============================================================
            BREADCRUMBS & TOP NAV BAR
        ============================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <nav className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Link to="/" className="hover:text-neon transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <Link to="/materi" className="hover:text-neon transition-colors">
              Classroom
            </Link>
            <ChevronRight className="h-3 w-3 text-zinc-600" />
            <span className="text-neon font-semibold truncate max-w-[200px] sm:max-w-none">
              Modul {currentModule.num}: {currentModule.title}
            </span>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/materi"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-mono text-zinc-300 hover:border-white/30 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Semua Modul</span>
            </Link>

            <button
              onClick={onOpenCommunity}
              className="btn-neon text-xs px-4 py-1.5 font-mono cursor-pointer"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 fill-current" />
              <span>Tanya Mentor</span>
            </button>
          </div>
        </div>

        {/* ==============================================================
            MAIN CONTENT & SIDEBAR SPLIT (8 cols main + 4 cols syllabus)
        ============================================================== */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ------------------------------------------------------------
              MAIN STAGE (lg:col-span-8) - Video Player & Rich Content
          ------------------------------------------------------------ */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header Title & Badges */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-neon/15 border border-neon/30 px-3 py-1 font-mono text-xs font-bold text-neon">
                  MODUL {currentModule.num} · {currentModule.category}
                </span>
                <span className="flex items-center gap-1 font-mono text-xs text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span>{currentModule.rating} (Rating Peserta)</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-zinc-500" /> {currentModule.duration}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" /> {currentModule.date}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {currentModule.title}
              </h1>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {currentModule.description}
              </p>
            </div>

            {/* CINEMA VIDEO PLAYER */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black border border-white/15 shadow-2xl">
              <img
                src={currentModule.image}
                alt={currentModule.title}
                className={`h-full w-full object-cover transition-all duration-700 ${
                  isPlaying ? "opacity-30 filter blur-sm scale-105" : "opacity-70 contrast-125"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

              {/* Video Top Floating Badges */}
              <div className="absolute top-4 inset-x-5 flex items-center justify-between font-mono text-xs z-10">
                <span className="rounded bg-neon px-3 py-1 font-bold text-black shadow-md shadow-neon/30">
                  FULL HD 1080p · 60 FPS
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-black/80 px-2.5 py-1 text-zinc-300 border border-white/15 backdrop-blur">
                    Cloud Video Server
                  </span>
                </div>
              </div>

              {/* Video Center Play Trigger */}
              <div className="absolute inset-0 grid place-items-center z-10">
                {!isPlaying ? (
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="group/btn grid h-20 w-20 place-items-center rounded-full bg-neon text-black shadow-2xl shadow-neon/40 hover:scale-110 transition-transform cursor-pointer"
                    aria-label="Putar Materi Video"
                  >
                    <Play className="h-9 w-9 fill-black translate-x-1" />
                  </button>
                ) : (
                  <div className="text-center space-y-3 pointer-events-none">
                    <div className="inline-flex items-center gap-2 rounded-full bg-black/90 border border-neon/50 px-5 py-2 font-mono text-xs text-neon backdrop-blur">
                      <span className="h-2.5 w-2.5 rounded-full bg-neon animate-pulse" />
                      <span>SEDANG MEMUTAR MATERI: MODUL {currentModule.num}</span>
                    </div>
                    {/* Audio wave animation */}
                    <div className="flex items-center justify-center gap-1.5 h-8">
                      {[35, 75, 95, 60, 40, 85, 100, 50, 90, 65, 40, 80].map((h, i) => (
                        <div
                          key={i}
                          className="w-1.5 bg-neon rounded-full animate-pulse"
                          style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Video Bottom Custom Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/95 to-transparent p-4 sm:p-5 z-20 space-y-3">
                {/* Timeline Scrubber */}
                <div
                  className="relative h-2 w-full rounded-full bg-white/20 cursor-pointer overflow-hidden group/scrub"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    setPlayerProgress(Math.round((clickX / rect.width) * 100));
                  }}
                >
                  <div
                    className="h-full bg-neon rounded-full transition-all"
                    style={{ width: `${playerProgress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="hover:text-neon transition-colors cursor-pointer"
                    >
                      {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                    </button>
                    
                    <button
                      onClick={() => setPlayerProgress(0)}
                      className="hover:text-neon transition-colors cursor-pointer"
                      title="Ulangi dari Awal"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>

                    <span className="text-[11px] text-zinc-400 tabular-nums">
                      {Math.floor((playerProgress / 100) * 18)}:00 / {currentModule.duration}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Speed Selector */}
                    <div className="flex items-center rounded-lg bg-black/60 border border-white/10 px-2 py-0.5 text-[11px]">
                      {[1, 1.25, 1.5].map((spd) => (
                        <button
                          key={spd}
                          onClick={() => setPlaybackSpeed(spd)}
                          className={`px-1.5 py-0.5 rounded cursor-pointer transition-colors ${
                            playbackSpeed === spd ? "text-neon font-bold" : "text-zinc-500 hover:text-white"
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={handleMarkModuleCompleted}
                      className={`rounded-lg px-3 py-1 text-xs font-bold font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
                        isCompleted
                          ? "bg-neon text-black shadow-md shadow-neon/30"
                          : "border border-neon/40 bg-neon/10 text-neon hover:bg-neon/20"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>{isCompleted ? "Terselesaikan ✓" : "Tandai Selesai"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* VIDEO CHAPTERS QUICK JUMP */}
            {currentModule.chapters && (
              <div className="rounded-2xl border border-white/10 bg-[#0a0a0c]/80 backdrop-blur-md p-5 space-y-3">
                <span className="font-display text-sm font-bold text-white flex items-center gap-2">
                  <ListOrdered className="h-4 w-4 text-neon" />
                  Daftar Timestamp & Bab Video
                </span>
                <div className="divide-y divide-white/5 font-mono text-xs">
                  {currentModule.chapters.map((ch, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        setIsPlaying(true);
                        toast.info(`Melompat ke: ${ch.title}`);
                      }}
                      className="py-2.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] px-2 rounded-lg cursor-pointer transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="rounded bg-white/5 border border-white/10 px-2 py-0.5 text-zinc-400 group-hover:text-neon group-hover:border-neon/40 transition-colors">
                          {ch.time}
                        </span>
                        <span className="text-zinc-300 group-hover:text-white truncate">
                          {ch.title}
                        </span>
                      </div>
                      <span className="text-[11px] text-zinc-500 group-hover:text-neon">Putar →</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 1: PENJELASAN MENDALAM & REALITAS */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 space-y-5">
              <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
                Analisis & Latar Belakang Konseptual
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                Membedah Prinsip di Balik Modul Ini
              </h2>
              <div className="text-sm sm:text-base text-zinc-300 leading-relaxed whitespace-pre-line space-y-4 font-normal">
                {currentModule.overviewLong}
              </div>

              {/* Key Takeaways Callout Card */}
              {currentModule.keyTakeaways && (
                <div className="mt-6 rounded-2xl border border-neon/30 bg-neon/[0.04] p-5 space-y-3">
                  <span className="font-display text-xs font-bold text-neon flex items-center gap-1.5 uppercase tracking-wider">
                    <Sparkles className="h-4 w-4 text-neon" />
                    Poin Kunci & Prinsip Eksekusi (Rule of Thumb)
                  </span>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-200">
                    {currentModule.keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-neon mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* SECTION 2: CHECKLIST AKSI PRAKTIK (INTERAKTIF & TERSIMPAN) */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
                    Checklist Eksekusi Harian
                  </span>
                  <h2 className="font-display text-xl font-bold text-white mt-1">
                    Langkah Aksi Praktik (Action Steps)
                  </h2>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                  <span>Progres:</span>
                  <strong className="text-neon">{checkedStepsCount}/{totalStepsCount} Selesai</strong>
                  <span className="text-zinc-600">({checklistPercentage}%)</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full rounded-full bg-black/60 border border-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-neon rounded-full transition-all duration-300"
                  style={{ width: `${checklistPercentage}%` }}
                />
              </div>

              <div className="space-y-3 pt-2">
                {currentModule.steps?.map((step, idx) => {
                  const isChecked = !!completedSteps[idx];
                  return (
                    <div
                      key={idx}
                      onClick={() => handleToggleStep(idx)}
                      className={`flex items-start gap-3.5 rounded-2xl p-4 border transition-all cursor-pointer ${
                        isChecked
                          ? "bg-neon/10 border-neon/40 text-white"
                          : "bg-white/[0.02] border-white/10 text-zinc-300 hover:bg-white/5"
                      }`}
                    >
                      <div className="mt-0.5 shrink-0">
                        {isChecked ? (
                          <CheckCircle2 className="h-5 w-5 text-neon" />
                        ) : (
                          <Circle className="h-5 w-5 text-zinc-500" />
                        )}
                      </div>
                      <div className="space-y-1">
                        <span className="font-mono text-[11px] font-bold text-neon block">
                          LANGKAH #{idx + 1}
                        </span>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isChecked ? "line-through text-zinc-400" : ""}`}>
                          {step}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* SECTION 3: DOWNLOADABLE ASSETS & SPREADSHEETS */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 space-y-5">
              <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
                File Pendukung & Toolkit Siap Pakai
              </span>
              <h2 className="font-display text-xl font-bold text-white">
                Download Resource & Lembar Kerja
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Gunakan file spreadsheet, mindmap PDF, dan template dokumen ini untuk menghemat waktu kerja tanpa perlu membuat dari nol.
              </p>

              <div className="space-y-3 pt-2">
                {currentModule.resources?.map((res, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-neon/10 border border-neon/30 text-neon shrink-0">
                        {res.type === "sheet" ? (
                          <FileSpreadsheet className="h-5 w-5" />
                        ) : res.type === "code" ? (
                          <FileCode className="h-5 w-5" />
                        ) : (
                          <FileText className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <p className="font-mono text-xs font-bold text-white leading-snug">{res.name}</p>
                        <p className="text-[10px] font-mono text-zinc-500 mt-0.5">Format: {res.type.toUpperCase()} · Ukuran: {res.size}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDownload(res.name)}
                      className="btn-neon px-4 py-2 font-mono text-xs font-bold shrink-0 self-start sm:self-auto"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download File</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* SECTION 4: STUDI KASUS NYATA */}
            {currentModule.practicalCase && (
              <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 space-y-4">
                <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
                  Bedah Kasus Lapangan
                </span>
                <h2 className="font-display text-xl font-bold text-white">
                  Studi Kasus Implementasi Nyata
                </h2>
                <div className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-line rounded-2xl border border-white/5 bg-white/[0.015] p-5">
                  {currentModule.practicalCase}
                </div>
              </div>
            )}

            {/* SECTION 5: FAQ MENTOR */}
            {currentModule.faqs && currentModule.faqs.length > 0 && (
              <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-6 sm:p-8 space-y-4">
                <span className="font-mono text-xs font-bold text-neon uppercase tracking-wider">
                  Tanya Jawab Seputar Materi
                </span>
                <h2 className="font-display text-xl font-bold text-white">
                  Pertanyaan Populer Siswa
                </h2>

                <div className="space-y-3 pt-2">
                  {currentModule.faqs.map((f, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-2 text-xs sm:text-sm"
                    >
                      <p className="font-bold text-white flex items-start gap-2">
                        <span className="text-neon font-mono">Q:</span>
                        <span>{f.q}</span>
                      </p>
                      <p className="text-zinc-300 leading-relaxed pl-5">
                        <strong className="text-neon font-mono">Jawaban Mentor:</strong> {f.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PREVIOUS / NEXT MODULE NAVIGATION FOOTER */}
            <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4 pt-6 border-t border-white/10">
              {prevModule ? (
                <Link
                  to={`/materi/${prevModule.id}`}
                  className="flex-1 rounded-2xl border border-white/10 bg-[#0a0a0c] p-4 hover:border-neon/40 hover:bg-[#0c0d12] transition-colors group flex items-center gap-3"
                >
                  <ArrowLeft className="h-5 w-5 text-zinc-500 group-hover:text-neon group-hover:-translate-x-1 transition-all shrink-0" />
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">
                      ← Modul Sebelumnya
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-neon transition-colors truncate block">
                      Modul {prevModule.num}: {prevModule.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {nextModule ? (
                <Link
                  to={`/materi/${nextModule.id}`}
                  className="flex-1 rounded-2xl border border-white/10 bg-[#0a0a0c] p-4 hover:border-neon/40 hover:bg-[#0c0d12] transition-colors group flex items-center justify-between gap-3 text-right"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[10px] text-neon uppercase tracking-wider block">
                      Modul Selanjutnya →
                    </span>
                    <span className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-neon transition-colors truncate block">
                      Modul {nextModule.num}: {nextModule.title}
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-zinc-500 group-hover:text-neon group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>

          </div>

          {/* ------------------------------------------------------------
              SIDEBAR (lg:col-span-4) - Complete Course Navigator & Mentor
          ------------------------------------------------------------ */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            
            {/* Quick Course Syllabus Navigator (All Modules 1-8 + Bonus) */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-display text-xs font-bold text-white flex items-center gap-2">
                  <Layers className="h-4 w-4 text-neon" />
                  Silabus Seluruh Modul
                </span>
                <span className="font-mono text-[10px] text-zinc-500">
                  {MODULES_DATA.length} Topik
                </span>
              </div>

              <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
                {MODULES_DATA.map((mod) => {
                  const isCurrent = mod.id === currentModule.id;
                  const isModCompleted = JSON.parse(
                    localStorage.getItem("micell_completed_modules") || "[]"
                  ).includes(mod.id);

                  return (
                    <Link
                      key={mod.id}
                      to={`/materi/${mod.id}`}
                      className={`flex items-center justify-between gap-3 rounded-xl p-3 text-xs transition-all ${
                        isCurrent
                          ? "bg-neon/15 border border-neon/50 text-white font-bold"
                          : "border border-white/5 bg-white/[0.02] text-zinc-400 hover:text-white hover:border-white/15"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            isCurrent
                              ? "bg-neon text-black"
                              : "bg-white/5 text-zinc-500"
                          }`}
                        >
                          {mod.num}
                        </span>
                        <span className="truncate">{mod.title}</span>
                      </div>

                      {isModCompleted && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-neon shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mentor Profile Card */}
            <div className="rounded-3xl border border-white/10 bg-[#0a0a0c] p-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={MENTORS_LIST[0].img}
                  alt={MENTORS_LIST[0].name}
                  className="h-12 w-12 rounded-full object-cover border border-neon/40 shrink-0"
                />
                <div>
                  <span className="font-display text-xs font-bold text-white flex items-center gap-1.5">
                    {MENTORS_LIST[0].name}
                    <VerifiedSealIcon className="h-3.5 w-3.5 text-neon" />
                  </span>
                  <span className="font-mono text-[10px] text-zinc-400 block mt-0.5">
                    {MENTORS_LIST[0].role}
                  </span>
                </div>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed">
                {MENTORS_LIST[0].bio}
              </p>
              <button
                type="button"
                onClick={onOpenCommunity}
                className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 font-mono text-xs font-bold text-zinc-200 hover:text-white hover:border-neon transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 fill-current" />
                <span>Konsultasi Materi Ini</span>
              </button>
            </div>

            {/* VIP WhatsApp Community Card */}
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0d130f] to-[#0a0a0c] p-6 text-center space-y-3">
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-neon/15 text-neon border border-neon/30">
                <WhatsAppIcon className="h-6 w-6 fill-neon" />
              </div>
              <p className="font-display text-sm font-bold text-white">
                Grup Diskusi Siswa VIP
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Punya pertanyaan saat mempraktikkan materi ini? Tanyakan langsung di grup WhatsApp resmi batch 3.0.
              </p>
              <button
                type="button"
                onClick={onOpenCommunity}
                className="btn-neon w-full py-2.5 text-xs font-mono font-bold cursor-pointer"
              >
                Gabung WhatsApp VIP →
              </button>
            </div>

          </aside>
        </div>

      </div>
    </div>
  );
};

export default MateriDetailPage;
