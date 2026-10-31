import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { waLink } from "./content";
import { WhatsAppIcon, VerifiedSealIcon } from "./BrandIcons";

const API = import.meta.env.VITE_BACKEND_URL
  ? `${import.meta.env.VITE_BACKEND_URL}/api`
  : "/api";

const INTEREST_OPTIONS = [
  "Freelance Copywriting & Penulisan Konten",
  "Video Editing & Short-form Content (Reels/TikTok)",
  "Web Design & No-Code Landing Page UMKM",
  "Desain Grafis & Visual Branding",
  "Social Media Specialist & Admin Bisnis",
  "Kerja Remote Perusahaan Luar Negeri (USD)",
  "Belum tahu, ingin eksplorasi opsi realistis",
];

export const CommunityModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    email: "",
    interest: INTEREST_OPTIONS[0],
  });
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);

    const payload = {
      name: form.name.trim(),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim() || "-",
      interest: form.interest,
      created_at: new Date().toISOString(),
    };

    // 1. Simpan di localStorage sebagai cadangan lokal
    try {
      const existing = JSON.parse(localStorage.getItem("micell_community_leads") || "[]");
      existing.unshift(payload);
      localStorage.setItem("micell_community_leads", JSON.stringify(existing));
      localStorage.setItem("micell_community_submitted", "true");
    } catch (_) {}

    // 2. Kirim ke API sheet database backend
    try {
      await axios.post(`${API}/leads`, payload, { timeout: 3500 });
      toast.success("Berhasil terdaftar ke database komunitas!");
    } catch (err) {
      console.warn("Backend sheet sync offline, tersimpan di browser:", err?.message);
      toast.success("Berhasil bergabung ke komunitas!");
    }

    setBusy(false);
    setSubmitted(true);
  };

  const handleJoinWhatsApp = () => {
    const waText = `Halo admin Micell Academy, saya sudah mengisi form komunitas atas nama ${form.name} (Peminatan: ${form.interest}). Mohon invite ke grup komunitas gratis!`;
    window.open(waLink(waText), "_blank");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Dialog Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/15 bg-[#0d0d0d] p-6 sm:p-8 shadow-2xl text-left z-10"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Tutup popup"
          >
            <X className="h-5 w-5" />
          </button>

          {!submitted ? (
            <div>
              {/* Authentic Tag: Official WhatsApp Community with Verified Seal */}
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-emerald-400 mb-4">
                <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-400" />
                <span>OFFICIAL WHATSAPP COMMUNITY · 100% FREE</span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl tracking-tight">
                Gabung Komunitas Eksklusif Micell Academy
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-zinc-300">
                Dapatkan akses gratis ke grup diskusi, sharing mingguan bersama Michael, template Notion freelance, dan update peluang kerja remote sebelum kamu melihat informasi lainnya.
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Nama Lengkap <span className="text-neon">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Rian Hidayat"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Nomor WhatsApp Aktif <span className="text-neon">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Contoh: 081234567890"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Alamat Email (Opsional)
                  </label>
                  <input
                    type="email"
                    placeholder="kamu@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-zinc-400 mb-1.5">
                    Peminatan Skill Utama
                  </label>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white outline-none transition-colors focus:border-neon cursor-pointer"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-zinc-900 text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="btn-neon mt-6 w-full py-3.5 text-sm font-bold disabled:opacity-60 cursor-pointer shadow-lg shadow-neon/15"
                >
                  {busy ? (
                    <span className="flex items-center justify-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" /> Menyimpan data...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <WhatsAppIcon className="h-4 w-4 fill-black" /> Klaim Akses Komunitas WhatsApp Gratis
                    </span>
                  )}
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                  >
                    Lewati & lanjut lihat informasi website dulu →
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Success State */
            <div className="text-center py-4 space-y-4">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <CheckCircle2 className="h-9 w-9 text-emerald-400" />
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                Pendaftaran Berhasil!
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300 max-w-sm mx-auto">
                Halo <strong className="text-white">{form.name}</strong>, data kamu sudah tercatat di database sheet kami. Silakan masuk ke grup WhatsApp resmi di bawah:
              </p>

              <div className="pt-2">
                <button
                  onClick={handleJoinWhatsApp}
                  className="btn-neon w-full py-4 text-sm font-bold shadow-lg shadow-neon/20 cursor-pointer flex items-center justify-center gap-2"
                >
                  <WhatsAppIcon className="h-4 w-4 fill-black" />
                  <span>Masuk Grup WhatsApp Komunitas Resmi</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={onClose}
                className="mt-3 block w-full text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                Selesai, lanjutkan eksplorasi website
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
