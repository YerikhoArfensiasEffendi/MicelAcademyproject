import { useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./BrandIcons";

export const Nav = ({ onOpenCommunity }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();

  const isHome = location.pathname === "/";
  const { scrollY } = useScroll();

  // Smart Auto-Hide Header:
  // - Hides smoothly when scrolling down
  // - Re-appears immediately when scrolling up
  // - Always visible at the top (< 60px) or when mobile menu is open
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    const diff = latest - previous;

    if (latest <= 60) {
      setHidden(false);
      setScrolled(false);
    } else {
      setScrolled(true);
      if (diff > 8 && latest > 120 && !mobileOpen) {
        // Scrolling down past threshold -> hide
        setHidden(true);
      } else if (diff < -8) {
        // Scrolling up -> show
        setHidden(false);
      }
    }

    lastScrollY.current = latest;
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050505]/90 backdrop-blur-xl shadow-xl shadow-black/40"
          : "border-b border-white/5 bg-[#050505]/60 backdrop-blur-md"
      }`}
      data-testid="site-nav"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:px-10">
        {/* Brand Logo */}
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop Navigation Links - Clean, Compact & Modern English Combination */}
        <nav className="hidden items-center gap-6 xl:gap-8 text-xs font-mono uppercase tracking-wider text-zinc-300 lg:flex">
          <Link
            to="/"
            className={`transition-colors hover:text-neon py-1 ${isHome ? "text-neon font-semibold" : ""}`}
          >
            Overview
          </Link>
          <Link
            to="/materi"
            className={`transition-colors hover:text-neon py-1 ${location.pathname === "/materi" ? "text-neon font-semibold" : ""}`}
          >
            Classroom
          </Link>
          <Link
            to="/blog"
            className={`transition-colors hover:text-neon py-1 ${location.pathname === "/blog" ? "text-neon font-semibold" : ""}`}
          >
            Insights
          </Link>
          <a
            href={isHome ? "#modul" : "/#modul"}
            className="transition-colors hover:text-neon py-1"
          >
            Curriculum
          </a>
          <a
            href={isHome ? "#bukti" : "/#bukti"}
            className="transition-colors hover:text-neon py-1"
          >
            Results
          </a>
          <a
            href={isHome ? "#faq" : "/#faq"}
            className="transition-colors hover:text-neon py-1"
          >
            FAQ
          </a>
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden items-center gap-3 sm:flex shrink-0">
          {/* Free Community Lead Magnet Trigger with Official WhatsApp Icon */}
          <button
            type="button"
            onClick={onOpenCommunity}
            className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-400 transition-all hover:bg-emerald-500/20 hover:border-emerald-400 cursor-pointer shadow-sm shadow-emerald-500/10"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 fill-emerald-400" />
            <span>Community</span>
            <span className="relative flex h-2 w-2 ml-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
          </button>

          {/* Main Action Button */}
          <a
            href={isHome ? "#pricing" : "/#pricing"}
            data-testid="nav-cta-btn"
            className="btn-neon px-4 py-2 text-xs font-mono"
          >
            Get Access
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white lg:hidden cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-black/95 px-6 py-6 lg:hidden backdrop-blur-2xl space-y-4">
          <nav className="flex flex-col space-y-3 font-mono text-sm uppercase tracking-wider text-zinc-300">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              Overview
            </Link>
            <Link
              to="/materi"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              Classroom & Player
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              Insights & Articles
            </Link>
            <a
              href={isHome ? "#modul" : "/#modul"}
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              Curriculum
            </a>
            <a
              href={isHome ? "#bukti" : "/#bukti"}
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              Results & Stories
            </a>
            <a
              href={isHome ? "#faq" : "/#faq"}
              onClick={() => setMobileOpen(false)}
              className="py-1 hover:text-neon transition-colors"
            >
              FAQ
            </a>
          </nav>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenCommunity();
              }}
              className="flex items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 py-3 text-xs font-mono font-semibold text-emerald-400"
            >
              <WhatsAppIcon className="h-4 w-4 fill-emerald-400" />
              <span>Free WhatsApp Community</span>
            </button>
            <a
              href={isHome ? "#pricing" : "/#pricing"}
              onClick={() => setMobileOpen(false)}
              className="btn-neon text-center py-3 text-xs"
            >
              Get Masterclass · IDR 189.000
            </a>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Nav;
