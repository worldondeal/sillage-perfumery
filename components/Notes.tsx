"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Reveal from "./Reveal";

const TIERS = [
  {
    id: "top",
    label: "Tête",
    title: "Top notes",
    timing: "First 15 minutes",
    copy: "The handshake. Volatile molecules that flare, introduce the idea, and get out of the way before the heart opens.",
    notes: ["Bergamot zest", "Pink pepper", "Mandarin leaf", "Elemi resin"],
  },
  {
    id: "heart",
    label: "Cœur",
    title: "Heart notes",
    timing: "15 min – 4 hours",
    copy: "The character of the perfume — where it stops performing and starts being worn. This is what people actually smell on you.",
    notes: ["Iris pallida", "Jasmine sambac", "Rose de mai", "Orris butter"],
  },
  {
    id: "base",
    label: "Fond",
    title: "Base notes",
    timing: "4 – 12 hours",
    copy: "Fixatives that anchor everything above them: roots, woods and resins that stay on skin and on cloth long after the citrus has gone.",
    notes: ["Haitian vetiver", "Sandalwood", "Labdanum", "White amber"],
  },
];

export default function Notes() {
  const [active, setActive] = useState("heart");
  const reduce = useReducedMotion();
  const tier = TIERS.find((t) => t.id === active) ?? TIERS[0];

  return (
    <section id="notes" className="relative bg-background py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-accent">L’Architecture</p>
          <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] text-ink">
            A fragrance is a <span className="italic text-accent">building.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ── Pyramid visual ── */}
          <Reveal>
            <div className="space-y-3">
              {TIERS.map((t, i) => {
                const isActive = t.id === active;
                const width = 74 + i * 13;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActive(t.id)}
                    aria-pressed={isActive}
                    className="glass group block w-full cursor-pointer rounded-2xl px-6 py-5 text-left transition-all duration-300"
                    style={{
                      width: `${width}%`,
                      marginLeft: `${(100 - width) / 2}%`,
                      boxShadow: isActive
                        ? "0 14px 40px rgba(161,98,7,0.22), inset 0 1px 0 rgba(255,255,255,0.8)"
                        : undefined,
                      borderColor: isActive ? "rgba(161,98,7,0.5)" : undefined,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-display text-2xl transition-colors duration-200 ${
                          isActive ? "text-accent" : "text-ink/70"
                        }`}
                      >
                        {t.title}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                        {t.timing}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* ── Detail panel ── */}
          <div className="relative min-h-[340px] rounded-[28px] bg-primary p-8 text-white md:p-10">
            <div className="grain absolute inset-0 rounded-[28px]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={tier.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="flex items-center gap-4">
                  <span className="font-display text-5xl text-gold">
                    {tier.label}
                  </span>
                  <span className="h-px flex-1 bg-white/20" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-white/50">
                    {tier.timing}
                  </span>
                </div>

                <p className="mt-7 max-w-[46ch] text-[15.5px] leading-[1.85] text-white/75">
                  {tier.copy}
                </p>

                <ul className="mt-8 flex flex-wrap gap-3">
                  {tier.notes.map((n, i) => (
                    <motion.li
                      key={n}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.07, duration: 0.35 }}
                      className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-[12.5px] tracking-[0.03em] text-white/85 backdrop-blur-sm"
                    >
                      {n}
                    </motion.li>
                  ))}
                </ul>

                <p className="mt-9 text-[12px] leading-relaxed text-white/60">
                  Concentration: eau de parfum, 18% — tested at 12 hours on
                  blotter, 8 on skin.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
