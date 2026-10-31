import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { WhatsAppIcon, VerifiedSealIcon } from "./BrandIcons";

const ACTIVITIES = [
  {
    type: "community",
    name: "Rian H.",
    city: "Surabaya",
    action: "bergabung ke Grup WhatsApp Komunitas",
    time: "2 menit yang lalu",
    icon: "whatsapp",
  },
  {
    type: "progress",
    name: "Fikri F.",
    city: "Bandung",
    action: "menyelesaikan Modul 03: Portofolio Tiruan",
    time: "4 menit yang lalu",
    icon: "verified",
  },
  {
    type: "community",
    name: "Dewi Lestari",
    city: "Jakarta Barat",
    action: "mengunduh Template Spreadsheet Kalkulator Tarif",
    time: "6 menit yang lalu",
    icon: "whatsapp",
  },
  {
    type: "proof",
    name: "Dimas P.",
    city: "Semarang",
    action: "closing klien landing page pertama Rp 2.500.000",
    time: "9 menit yang lalu",
    icon: "verified",
  },
  {
    type: "community",
    name: "Budi Santoso",
    city: "Tangerang",
    action: "bergabung ke Grup Diskusi Micell Academy",
    time: "12 menit yang lalu",
    icon: "whatsapp",
  },
];

export const LiveActivityToast = ({ onOpenCommunity }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Start showing after 3.5 seconds
    const initialTimer = setTimeout(() => {
      if (!dismissed) setVisible(true);
    }, 3500);

    // Cycle notifications every 10 seconds (show for 6s, hide for 4s)
    const interval = setInterval(() => {
      if (dismissed) return;
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % ACTIVITIES.length);
        setVisible(true);
      }, 4000);
    }, 11000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [dismissed]);

  if (dismissed) return null;

  const current = ACTIVITIES[currentIndex];

  return (
    <div className="fixed bottom-5 left-5 z-40 hidden sm:block pointer-events-auto">
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/90 p-3.5 pr-4 shadow-2xl backdrop-blur-xl text-left max-w-sm"
          >
            {/* Live Indicator Icon */}
            <div className="relative shrink-0">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                {current.icon === "whatsapp" ? (
                  <WhatsAppIcon className="h-5 w-5 fill-emerald-400" />
                ) : (
                  <VerifiedSealIcon className="h-5 w-5 text-neon" />
                )}
              </div>
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon" />
              </span>
            </div>

            {/* Content Text */}
            <div className="flex-1 min-w-0 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-white truncate">{current.name}</span>
                <span className="font-mono text-[10px] text-zinc-500">({current.city})</span>
              </div>
              <p className="text-zinc-300 truncate mt-0.5">{current.action}</p>
              <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/5">
                <span className="font-mono text-[10px] text-zinc-500">{current.time}</span>
                <button
                  onClick={onOpenCommunity}
                  className="font-mono text-[10px] text-neon hover:underline font-semibold cursor-pointer"
                >
                  Ikut Gabung →
                </button>
              </div>
            </div>

            {/* Dismiss Button */}
            <button
              onClick={() => setDismissed(true)}
              className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer self-start -mr-1"
              aria-label="Tutup notifikasi"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiveActivityToast;
