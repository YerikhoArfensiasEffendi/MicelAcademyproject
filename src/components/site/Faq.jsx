import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Reveal } from "./motion";
import { FAQS } from "./content";

export const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className="mx-auto max-w-5xl px-5 py-24 md:px-10 md:py-32" data-testid="faq-section">
      <Reveal>
        <p className="label flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-neon" /> Tanya Jawab · FAQ
        </p>
        <h2 className="mt-4 font-display text-3xl text-white md:text-5xl">
          Kerap ditanyakan sebelum daftar.
        </h2>
        <p className="mt-3 text-sm text-zinc-400">
          Semua keraguan dan keresahanmu, dijawab langsung secara transparan & realistis.
        </p>
      </Reveal>

      <div className="mt-12 space-y-4">
        {FAQS.map(([question, answer], i) => {
          const isOpen = openIndex === i;
          return (
            <Reveal key={i} delay={(i % 5) * 0.04}>
              <div
                className={`card-glow overflow-hidden rounded-2xl border transition-colors duration-300 ${
                  isOpen
                    ? "border-neon/50 bg-[#0d0d0d]"
                    : "border-white/10 bg-[#0d0d0d] hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base text-white md:text-lg">
                    {question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-neon transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/5 px-6 pb-6 pt-2 text-sm leading-relaxed text-zinc-300 md:text-base">
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};
