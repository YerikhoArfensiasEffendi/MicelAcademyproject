import { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, RotateCcw, ChevronDown, ChevronUp } from "lucide-react";
import { VerifiedSealIcon } from "./BrandIcons";
import { toast } from "sonner";

export const VoiceNotePlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 - 100
  const [showTranscript, setShowTranscript] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState("1.0x");
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  const TOTAL_SECONDS = 42;
  const currentSeconds = Math.floor((progress / 100) * TOTAL_SECONDS);

  // Web Audio subtle natural tone generator when playing
  const startAudioTone = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime); // Soft ambient volume

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();

      oscillatorRef.current = osc;
      gainNodeRef.current = gain;
    } catch (_) {}
  };

  const stopAudioTone = () => {
    try {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
        oscillatorRef.current = null;
      }
    } catch (_) {}
  };

  useEffect(() => {
    let interval;
    if (isPlaying) {
      startAudioTone();
      const speedMultiplier = playbackSpeed === "1.5x" ? 1.5 : 1;
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            stopAudioTone();
            toast.success("Selesai mendengarkan pesan suara!");
            return 0;
          }
          return prev + (100 / (TOTAL_SECONDS * 10)) * speedMultiplier;
        });
      }, 100);
    } else {
      stopAudioTone();
    }
    return () => {
      clearInterval(interval);
      stopAudioTone();
    };
  }, [isPlaying, playbackSpeed]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative mx-auto max-w-3xl rounded-3xl border border-white/15 bg-gradient-to-b from-[#131313] to-[#090909] p-5 sm:p-7 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        {/* Left: Speaker Identity */}
        <div className="flex items-center gap-3.5">
          <div className="relative shrink-0">
            <img
              src="/img/hero.jpg"
              alt="Michael Natanael Wijaya"
              className="h-12 w-12 rounded-full object-cover border-2 border-neon/50 grayscale-[20%]"
            />
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black">
              <VerifiedSealIcon className="h-3.5 w-3.5 text-neon" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold text-white">Michael Natanael Wijaya</span>
              <span className="rounded bg-neon/10 px-2 py-0.5 font-mono text-[10px] text-neon border border-neon/30">
                Pesan Suara (42 Detik)
              </span>
            </div>
            <p className="font-mono text-xs text-zinc-400 mt-0.5">
              Kenapa Tutorial Realistis Ini Bebas dari Janji Manis?
            </p>
          </div>
        </div>

        {/* Right: Controls & Speed */}
        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => {
              const next = playbackSpeed === "1.0x" ? "1.5x" : "1.0x";
              setPlaybackSpeed(next);
              toast.info(`Kecepatan pesan suara: ${next}`);
            }}
            className="rounded-lg border border-white/10 px-2.5 py-1 font-mono text-xs text-zinc-300 hover:border-neon hover:text-neon transition-colors cursor-pointer"
          >
            {playbackSpeed}
          </button>
          <button
            onClick={() => setProgress(0)}
            className="rounded-lg border border-white/10 p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            title="Ulangi dari awal"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Center: Waveform & Scrubber */}
      <div className="mt-5 flex items-center gap-4 bg-black/50 rounded-2xl p-3 border border-white/5">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-neon text-black transition-transform hover:scale-105 shadow-md shadow-neon/30 cursor-pointer"
          aria-label={isPlaying ? "Jeda pesan suara" : "Putar pesan suara"}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-black" />
          ) : (
            <Play className="h-5 w-5 fill-black translate-x-0.5" />
          )}
        </button>

        {/* Audio Waveform Scrubber */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div
            className="relative h-7 flex items-center gap-1 cursor-pointer overflow-hidden px-1"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const pct = (clickX / rect.width) * 100;
              setProgress(Math.max(0, Math.min(100, pct)));
            }}
          >
            {[
              25, 45, 70, 90, 60, 40, 80, 100, 75, 50, 30, 65, 85, 95, 70, 40,
              60, 80, 50, 30, 65, 90, 100, 75, 45, 30, 55, 80, 60, 40, 75, 90,
              100, 80, 50, 35, 60, 85, 95, 70, 50, 30, 20
            ].map((height, idx) => {
              const barPct = (idx / 43) * 100;
              const isPast = barPct <= progress;
              return (
                <div
                  key={idx}
                  className={`w-1 rounded-full transition-all duration-150 ${
                    isPast
                      ? "bg-neon shadow-[0_0_8px_rgba(0,255,102,0.8)]"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                  style={{
                    height: `${isPlaying && isPast ? Math.min(100, height + (idx % 3) * 10) : height}%`,
                  }}
                />
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400 px-1">
            <span className="text-neon tabular-nums">
              0:{String(currentSeconds).padStart(2, "0")}
            </span>
            <span className="tabular-nums">0:42</span>
          </div>
        </div>
      </div>

      {/* Transcript Collapsible Toggle */}
      <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs">
        <button
          onClick={() => setShowTranscript(!showTranscript)}
          className="flex items-center gap-1.5 font-mono text-zinc-400 hover:text-white transition-colors cursor-pointer"
        >
          <span>{showTranscript ? "Sembunyikan Notulensi Suara" : "Baca Teks Transkrip Lengkap"}</span>
          {showTranscript ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        <span className="font-mono text-[11px] text-zinc-500">Direkam dari Studio Micell Academy</span>
      </div>

      {showTranscript && (
        <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans space-y-2">
          <p className="font-mono text-[11px] text-neon font-semibold uppercase">
            Transkrip Pesan Suara Michael:
          </p>
          <p>
            "Halo teman-teman pejuang karir. Di batch 3.0 ini, aku ingin jujur dari detik pertama: aku tidak akan menjanjikan kamu kaya mendadak dalam 3 hari. 
            Keluar dari gaji UMR butuh matematika yang dingin, skill nyata yang mau dibayar pemilik bisnis, dan sistem kerja yang tidak membuatmu burnout di kantor utama. 
            Materi ini adalah sari pati dari ratusan jam kegagalan dan keberhasilan riil kami. Kalau kamu siap praktik 90 menit setiap malam, mari kita mulai bersama di modul pertama."
          </p>
        </div>
      )}
    </div>
  );
};

export default VoiceNotePlayer;
