import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Sale — Sillage",
  description:
    "Terms and conditions for orders, shipping and returns at Sillage Parfums.",
};

const SECTIONS = [
  {
    h: "Orders",
    p: "Each batch is produced in a run of 300 numbered bottles. An order is confirmed when payment is received; you will receive the bottle number by email. If a batch has sold out, we will offer the next release or a full refund.",
  },
  {
    h: "Prices & payment",
    p: "Prices are listed in euros and include French VAT. Payment is taken through our payment provider at the moment of order; we never see or store your card details.",
  },
  {
    h: "Shipping",
    p: "Orders within France are dispatched within two business days and normally arrive within three to five. EU delivery takes five to ten business days; the rest of the world, up to fifteen. Shipping costs are shown before you confirm.",
  },
  {
    h: "Returns",
    p: "Unopened bottles may be returned within fourteen days of receipt for a full refund, excluding return shipping. For hygiene reasons, opened bottles cannot be returned — but if a fragrance disagrees with you, write to us within fourteen days and we will send a sample set to help you find the right one.",
  },
  {
    h: "Intellectual property",
    p: "Fragrance formulas, brand name, artwork and site content are the property of Sillage Parfums SAS and may not be reproduced without written permission.",
  },
  {
    h: "Governing law",
    p: "These terms are governed by French law. Any dispute falls under the jurisdiction of the courts of Grasse.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main className="grain relative min-h-dvh bg-ink pt-36 pb-24">
        <div className="container-x max-w-[780px]">
          <p className="eyebrow text-gold">Legal</p>
          <h1 className="display mt-5 text-[clamp(2.25rem,5vw,3.5rem)] text-white">
            Terms of sale
          </h1>
          <div className="gold-rule my-8" />
          <p className="text-[13px] uppercase tracking-[0.14em] text-white/55">
            Last updated 8 December 2026
          </p>

          <div className="mt-10 space-y-9">
            {SECTIONS.map((s) => (
              <section key={s.h}>
                <h2 className="font-display text-2xl text-white">{s.h}</h2>
                <p className="mt-3 text-[15px] leading-[1.85] text-white/70">
                  {s.p}
                </p>
              </section>
            ))}
          </div>

          <a
            href="/"
            className="mt-14 inline-block cursor-pointer rounded-full border border-white/25 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/85 transition duration-200 hover:border-gold/70 hover:text-white"
          >
            ← Back to the atelier
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
