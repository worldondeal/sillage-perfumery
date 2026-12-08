import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — Sillage",
  description:
    "How Sillage Parfums collects, uses and protects your personal data.",
};

const SECTIONS = [
  {
    h: "Who we are",
    p: "Sillage Parfums SAS, 12 Rue Jean Ossola, 06130 Grasse, France, is the data controller for personal data collected through this website. You can reach us at atelier@sillage.fr.",
  },
  {
    h: "What we collect",
    p: "Newsletter subscriptions store only your email address. Fitting bookings store the name, contact details and preferences you choose to share. We do not collect payment data on this website — payments are taken in the boutique or through our payment provider.",
  },
  {
    h: "Cookies",
    p: "This site sets no advertising or tracking cookies. Anonymous, aggregate visit statistics may be recorded to understand which pages are useful.",
  },
  {
    h: "How long we keep it",
    p: "Newsletter data is kept until you unsubscribe. Booking records are retained for the legal accounting period required in France, then deleted.",
  },
  {
    h: "Your rights",
    p: "Under the GDPR you may request access, correction, deletion, or portability of your data, and you may object to its use. Write to atelier@sillage.fr and we will respond within thirty days. You may also complain to the CNIL.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="grain relative min-h-dvh bg-ink pt-36 pb-24">
        <div className="container-x max-w-[780px]">
          <p className="eyebrow text-gold">Legal</p>
          <h1 className="display mt-5 text-[clamp(2.25rem,5vw,3.5rem)] text-white">
            Privacy policy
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
