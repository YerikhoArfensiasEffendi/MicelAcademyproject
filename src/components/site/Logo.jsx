export const LogoMark = ({ className = "h-8 w-8" }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect width="32" height="32" rx="7" fill="#050505" stroke="#27272a" />
    <path d="M7 23V10l6 7 5-5.5" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="square" />
    <path d="M17 12.5 25 6M20 6h5v5" stroke="#00FF66" strokeWidth="2.6" fill="none" strokeLinecap="square" />
    <path d="M5 26.5h22" stroke="#00FF66" strokeWidth="1.4" opacity=".55" />
  </svg>
);

export const Logo = () => (
  <a href="#top" data-testid="nav-logo" className="flex items-center gap-2.5">
    <LogoMark />
    <span className="font-display text-[13px] tracking-[0.18em] text-white">
      MICELL<span className="text-neon">/</span>ACADEMY
    </span>
  </a>
);
