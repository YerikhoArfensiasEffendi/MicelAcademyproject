import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { waLink } from "./content";
import { WhatsAppIcon } from "./BrandIcons";

const API = import.meta.env.VITE_BACKEND_URL
  ? `${import.meta.env.VITE_BACKEND_URL}/api`
  : "/api";

const PACKAGES = [
  {
    id: "bundle",
    name: "Full Digital Workshop + VIP Community",
    price: "Rp 189.000",
    badge: "Paling Banyak Dipilih",
  },
  {
    id: "community",
    name: "Inner Circle Community",
    price: "Rp 50.000",
    badge: "Komunitas Saja",
  },
];

export const RegisterForm = ({ defaultPackage = "bundle" }) => {
  const [selectedPackage, setSelectedPackage] = useState(defaultPackage);
  const [form, setForm] = useState({ name: "", whatsapp: "", email: "" });
  const [busy, setBusy] = useState(false);

  const currentPkg = PACKAGES.find((p) => p.id === selectedPackage) || PACKAGES[0];

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);

    const payload = {
      name: form.name.trim(),
      whatsapp: form.whatsapp.trim(),
      email: form.email.trim() || null,
      package: currentPkg.name,
      price: currentPkg.price,
      created_at: new Date().toISOString(),
    };

    // 1. Simpan di localStorage agar data pendaftar tidak hilang
    try {
      const existing = JSON.parse(localStorage.getItem("micell_registrations") || "[]");
      existing.unshift(payload);
      localStorage.setItem("micell_registrations", JSON.stringify(existing));
    } catch (_) {}

    // 2. Kirim ke API secara non-blocking
    try {
      await axios.post(`${API}/registrations`, payload, { timeout: 3500 });
    } catch (err) {
      console.warn("Backend sync offline, data tersimpan di local store:", err?.message);
    }

    toast.success("Pendaftaran tersimpan! Mengarahkan ke WhatsApp...");

    const waMsg = `Halo admin Micell Academy, saya ingin mengonfirmasi pendaftaran paket: ${payload.package} (${payload.price}). Nama: ${payload.name} (WA: ${payload.whatsapp}${
      payload.email ? `, Email: ${payload.email}` : ""
    }). Mohon instruksi nomor rekening pembayarannya.`;

    const targetUrl = waLink(waMsg);

    // 3. Buka WhatsApp di tab baru
    setTimeout(() => {
      const win = window.open(targetUrl, "_blank");
      if (!win) {
        window.location.href = targetUrl;
      }
      setBusy(false);
    }, 450);
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6 md:p-8" data-testid="register-form">
      <p className="label">Form Pendaftaran Resmi</p>
      <h3 className="mt-3 font-display text-2xl font-bold text-white">Amankan Kursimu Sekarang</h3>
      <p className="mt-2 text-sm text-zinc-400">
        Pilih paket yang kamu butuhkan, isi data, lalu konfirmasi pembayaran langsung via WhatsApp.
      </p>

      {/* Package Selection Radio Chips */}
      <div className="mt-6 space-y-2.5">
        <label className="font-mono text-xs uppercase tracking-wider text-zinc-400 block">
          Pilihan Paket Akses:
        </label>
        <div className="grid gap-2 sm:grid-cols-2">
          {PACKAGES.map((pkg) => {
            const isSelected = selectedPackage === pkg.id;
            return (
              <button
                type="button"
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg.id)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? "border-neon bg-neon/10 shadow-md shadow-neon/10"
                    : "border-white/10 bg-black/50 hover:border-white/20"
                }`}
              >
                <div>
                  <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${isSelected ? "text-neon" : "text-zinc-500"}`}>
                    {pkg.badge}
                  </span>
                  <p className="font-display text-xs font-bold text-white mt-0.5 leading-snug">
                    {pkg.name}
                  </p>
                </div>
                <p className="font-display text-base font-extrabold text-neon mt-2 tabular-nums">
                  {pkg.price}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">Nama Lengkap *</span>
          <input
            type="text"
            required
            placeholder="Contoh: Rian Hidayat"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            data-testid="register-name-input"
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">Nomor WhatsApp Aktif *</span>
          <input
            type="tel"
            required
            placeholder="Contoh: 081234567890"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            data-testid="register-whatsapp-input"
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
          />
        </label>

        <label className="block">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">Email (Opsional)</span>
          <input
            type="email"
            placeholder="kamu@email.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            data-testid="register-email-input"
            className="mt-1.5 w-full rounded-xl border border-white/10 bg-black px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-neon"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={busy}
        data-testid="register-submit-btn"
        className="btn-neon mt-6 w-full py-4 text-xs font-mono font-bold disabled:opacity-60 cursor-pointer shadow-lg shadow-neon/15 flex items-center justify-center gap-2"
      >
        {busy ? (
          <span className="flex items-center gap-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Memproses Data...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <WhatsAppIcon className="h-4 w-4 fill-black" />
            <span>Daftar {currentPkg.name} ({currentPkg.price})</span>
          </span>
        )}
      </button>

      <p className="mt-3 text-center font-mono text-[11px] text-zinc-500">
        Pembayaran aman via Transfer Bank (BCA / Mandiri / QRIS)
      </p>
    </form>
  );
};

export default RegisterForm;
