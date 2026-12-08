"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll } from "motion/react";

const LINKS = [
  { href: "/#story", label: "Story" },
  { href: "/#collection", label: "Collection" },
  { href: "/#notes", label: "Notes" },
  { href: "/#craft", label: "Craft" },
  { href: "/#visit", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="container-x">
        <div
          className={`flex items-center justify-between gap-6 px-4 py-3 transition-all duration-300 md:px-6 ${
            scrolled
              ? "rounded-full mt-3 border border-white/15 bg-ink/88 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
              : "mt-0 bg-transparent border border-transparent"
          }`}
        >
          {/* Wordmark */}
          <a
            href="/"
            className="group flex items-baseline gap-2"
            aria-label="Sillage — home"
          >
            <span className="font-display text-2xl font-semibold tracking-[0.3em] text-white">
              SILLAGE
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.25em] text-white/50 sm:inline">
              Grasse
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="cursor-pointer text-[12px] font-medium uppercase tracking-[0.18em] text-white/70 transition-colors duration-200 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="/#visit"
              className="hidden cursor-pointer rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md transition duration-200 hover:border-gold/60 hover:bg-gold/20 sm:inline-block md:px-5"
            >
              Book a fitting
            </a>

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="cursor-pointer rounded-full border border-white/25 p-2 text-white md:hidden"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                ) : (
                  <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* reading progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-accent via-gold to-[#f0d98c]"
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-dark absolute inset-x-0 top-0 -z-10 flex min-h-dvh flex-col justify-center gap-2 px-8 pt-24 md:hidden"
          >
            {LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i + 0.1, duration: 0.4 }}
                className="cursor-pointer border-b border-white/10 py-4 font-display text-4xl text-white"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
