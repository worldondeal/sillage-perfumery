"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Bottle from "./Bottle";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bottleY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative isolate flex min-h-dvh items-center overflow-hidden bg-ink pt-28 pb-16 md:pt-32"
    >
      {/* ambient light fields */}
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[560px] w-[560px] -translate-x-[70%] rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, #a16207 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-10%] right-[-10%] h-[520px] w-[520px] rounded-full opacity-30 blur-[130px]"
        style={{ background: "radial-gradient(circle, #c9a227 0%, transparent 70%)" }}
      />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
          {/* ── Copy ── */}
          <motion.div style={{ y: textY, opacity: fade }}>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="eyebrow text-gold"
            >
              Grasse, France — Est. 2016
            </motion.p>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
              className="display mt-6 text-[clamp(3rem,9vw,6.5rem)] text-white"
            >
              The scent
              <br />
              you leave
              <br />
              <span className="gold-text italic">behind.</span>
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38, ease }}
              className="mt-7 max-w-[46ch] text-[15px] leading-relaxed text-white/65 md:text-base"
            >
              Eleven fragrances. No licensing deals, no focus groups — raw
              botanicals bought at harvest, macerated six weeks, and bottled by
              two pairs of hands in a former tannery above old-town Grasse.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#collection"
                className="cursor-pointer rounded-full bg-gold px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition duration-200 hover:bg-[#e0c05a]"
              >
                Explore the collection
              </a>
              <a
                href="#story"
                className="cursor-pointer rounded-full border border-white/25 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-white/85 transition duration-200 hover:border-white/60 hover:text-white"
              >
                Our story
              </a>
            </motion.div>

            <motion.dl
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="mt-12 flex gap-10 border-t border-white/10 pt-6"
            >
              {[
                ["11", "Compositions"],
                ["6 wks", "Maceration"],
                ["300", "Bottles / batch"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-2xl text-white md:text-3xl">
                    {value}
                  </dt>
                  <dd className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                    {label}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ── Bottle ── */}
          <motion.div
            style={{ y: bottleY }}
            className="relative mx-auto flex w-full max-w-[340px] justify-center md:max-w-none"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.3, ease }}
              className="relative"
            >
              {/* halo */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[70px]"
                style={{
                  background:
                    "radial-gradient(circle, rgba(201,162,39,0.4) 0%, rgba(161,98,7,0.12) 45%, transparent 70%)",
                }}
              />
              <motion.div
                animate={reduce ? {} : { y: [0, -14, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <Bottle
                  className="h-[440px] w-auto drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)] md:h-[560px]"
                  name="No. 01"
                  label="Eau de Parfum"
                  liquid="#d9b64c"
                />
              </motion.div>

              {/* floating glass chips */}
              <motion.div
                animate={reduce ? {} : { y: [0, -10, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="glass-dark absolute -left-6 top-16 hidden rounded-2xl px-4 py-3 md:block"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Top note
                </p>
                <p className="font-display text-lg text-white">Bergamot</p>
              </motion.div>

              <motion.div
                animate={reduce ? {} : { y: [0, 10, 0] }}
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                className="glass-dark absolute -right-4 bottom-24 hidden rounded-2xl px-4 py-3 md:block"
              >
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Base note
                </p>
                <p className="font-display text-lg text-white">Vetiver</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#story"
        aria-label="Scroll to our story"
        style={{ opacity: fade }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/60">
          Scroll
        </span>
        <motion.span
          animate={reduce ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-9 w-px bg-gradient-to-b from-gold/80 to-transparent"
        />
      </motion.a>
    </section>
  );
}
