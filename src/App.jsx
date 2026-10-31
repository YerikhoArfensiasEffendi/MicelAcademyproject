import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Nav } from "@/components/site/Nav";
import { LogoMark } from "@/components/site/Logo";
import { CommunityModal } from "@/components/site/CommunityModal";
import { LiveActivityToast } from "@/components/site/LiveActivityToast";
import { HomePage } from "@/pages/HomePage";
import { MateriPlayerPage } from "@/pages/MateriPlayerPage";
import { MateriDetailPage } from "@/pages/MateriDetailPage";
import { BlogPage } from "@/pages/BlogPage";
import { BlogDetailPage } from "@/pages/BlogDetailPage";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);
  return null;
};

const Footer = () => (
  <footer className="border-t border-white/10 px-5 pb-16 pt-12 md:px-10 bg-black/60" data-testid="footer">
    <div className="mx-auto flex max-w-7xl flex-col gap-6 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-2">
        <span className="flex items-center gap-2 text-white font-semibold">
          <LogoMark className="h-6 w-6" /> Micell Academy · Michael Natanael Wijaya
        </span>
        <p className="text-xs text-zinc-500 max-w-md">
          Platform pembelajaran praktikal dan blueprint karir realistis bagi pekerja Indonesia untuk melipatgandakan penghasilan secara halal dan terukur.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs font-mono text-zinc-400">
        <span className="text-neon font-semibold">Realistis. 100% Praktikal. Bukan janji manis.</span>
        <span className="hidden sm:inline text-zinc-700">|</span>
        <span>© 2026 Micell Academy</span>
      </div>
    </div>
  </footer>
);

function AppContent() {
  const [communityOpen, setCommunityOpen] = useState(false);

  useEffect(() => {
    // Lenis smooth scroll
    const lenis = new Lenis({ lerp: 0.085, anchors: true });
    let id;
    const raf = (t) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);

    // Auto popup lead magnet on initial visit if not yet submitted in this session
    const hasSubmitted = localStorage.getItem("micell_community_submitted");
    const hasDismissed = sessionStorage.getItem("micell_community_dismissed");

    if (!hasSubmitted && !hasDismissed) {
      const timer = setTimeout(() => {
        setCommunityOpen(true);
      }, 1500);
      return () => {
        clearTimeout(timer);
        cancelAnimationFrame(id);
        lenis.destroy();
      };
    }

    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);

  const handleCloseCommunity = () => {
    setCommunityOpen(false);
    sessionStorage.setItem("micell_community_dismissed", "true");
  };

  return (
    <div className="site noise min-h-screen bg-[#050505] text-white flex flex-col justify-between">
      <ScrollToTop />
      <Nav onOpenCommunity={() => setCommunityOpen(true)} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onOpenCommunity={() => setCommunityOpen(true)} />} />
          <Route path="/materi" element={<MateriPlayerPage onOpenCommunity={() => setCommunityOpen(true)} />} />
          <Route path="/materi/:id" element={<MateriDetailPage onOpenCommunity={() => setCommunityOpen(true)} />} />
          <Route path="/blog" element={<BlogPage onOpenCommunity={() => setCommunityOpen(true)} />} />
          <Route path="/blog/:id" element={<BlogDetailPage onOpenCommunity={() => setCommunityOpen(true)} />} />
          {/* Fallback route */}
          <Route path="*" element={<HomePage onOpenCommunity={() => setCommunityOpen(true)} />} />
        </Routes>
      </main>
      <Footer />

      {/* Real-time Community Live Activity Ticker (bottom-left) */}
      <LiveActivityToast onOpenCommunity={() => setCommunityOpen(true)} />

      {/* Database Sheet Lead Magnet Modal */}
      <CommunityModal
        isOpen={communityOpen}
        onClose={handleCloseCommunity}
      />

      <Toaster theme="dark" position="top-center" />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
