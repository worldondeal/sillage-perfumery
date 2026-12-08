"use client";

import { useState } from "react";

const COLUMNS = [
  {
    title: "Maison",
    links: [
      { label: "Our story", href: "/#story" },
      { label: "The perfumer", href: "/#craft" },
      { label: "Lot archive", href: "/#craft" },
      { label: "Sustainability", href: "/#craft" },
    ],
  },
  {
    title: "Collection",
    links: [
      { label: "Iris No. 7", href: "/#collection" },
      { label: "Bois Fumé", href: "/#collection" },
      { label: "Néroli Sauvage", href: "/#collection" },
      { label: "Discovery set", href: "/#collection" },
    ],
  },
  {
    title: "Service",
    links: [
      { label: "Private fittings", href: "/#visit" },
      { label: "Refills", href: "/#visit" },
      { label: "Shipping & returns", href: "/#visit" },
      { label: "Contact", href: "/#visit" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="border-t border-white/10 bg-ink pt-16 pb-10 text-white">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div>
            <p className="font-display text-2xl tracking-[0.3em]">SILLAGE</p>
            <p className="mt-4 max-w-[36ch] text-[13.5px] leading-relaxed text-white/50">
              Artisan perfumery, composed and bottled in Grasse since 2016.
              Eleven fragrances, three at a time.
            </p>

            <form
              className="mt-7"
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSent(true);
              }}
            >
              <label
                htmlFor="newsletter"
                className="block text-[11px] uppercase tracking-[0.16em] text-white/60"
              >
                Harvest notes — six letters a year
              </label>
              <div className="mt-3 flex gap-2">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-[14px] text-white placeholder:text-white/55 focus:border-gold/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-gold px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition duration-200 hover:bg-[#e0c05a]"
                >
                  {sent ? "Merci" : "Join"}
                </button>
              </div>
              <p
                aria-live="polite"
                className="mt-2 h-4 text-[11.5px] text-gold/90"
              >
                {sent ? "You’re on the list — see you at the next harvest." : ""}
              </p>
            </form>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-white/60">
                {col.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="cursor-pointer text-[14px] text-white/70 transition-colors duration-200 hover:text-gold"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11.5px] text-white/55 md:flex-row">
          <p>© 2026 Sillage Parfums SAS — Grasse, France</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer transition-colors hover:text-white/70"
            >
              Instagram
            </a>
            <a href="/privacy" className="cursor-pointer transition-colors hover:text-white/70">
              Privacy
            </a>
            <a href="/terms" className="cursor-pointer transition-colors hover:text-white/70">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
