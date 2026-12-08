import Bottle from "./Bottle";
import Reveal from "./Reveal";

const HOURS = [
  ["Tue – Fri", "11:00 – 19:00"],
  ["Saturday", "10:00 – 20:00"],
  ["Sun – Mon", "By appointment"],
];

export default function Visit() {
  return (
    <section id="visit" className="grain relative overflow-hidden bg-ink py-24 md:py-36">
      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #a16207, transparent 70%)" }}
      />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* ── Info ── */}
          <Reveal>
            <p className="eyebrow text-gold">La Boutique</p>
            <h2 className="display mt-5 max-w-[14ch] text-[clamp(2.25rem,5vw,4rem)] text-white">
              Come and be <span className="italic gold-text">misled</span> properly.
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-[1.85] text-white/60">
              Fittings run thirty minutes: three blotters, no mirror, and
              someone honest across the counter. Bring the scarf you always wear
              if you want a real answer.
            </p>

            <dl className="mt-9 space-y-4">
              <div className="flex gap-6 border-b border-white/10 pb-4">
                <dt className="w-32 shrink-0 text-[11px] uppercase tracking-[0.16em] text-white/60">
                  Address
                </dt>
                <dd className="text-[15px] text-white/85">
                  12 Rue Jean Ossola, 06130 Grasse, France
                </dd>
              </div>
              <div className="flex gap-6 border-b border-white/10 pb-4">
                <dt className="w-32 shrink-0 text-[11px] uppercase tracking-[0.16em] text-white/60">
                  Telephone
                </dt>
                <dd className="text-[15px] text-white/85">+33 4 93 36 08 21</dd>
              </div>
              {HOURS.map(([day, time]) => (
                <div key={day} className="flex gap-6 border-b border-white/10 pb-4">
                  <dt className="w-32 shrink-0 text-[11px] uppercase tracking-[0.16em] text-white/60">
                    {day}
                  </dt>
                  <dd className="text-[15px] text-white/85">{time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:atelier@sillage.fr?subject=Private%20fitting"
                className="cursor-pointer rounded-full bg-gold px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition duration-200 hover:bg-[#e0c05a]"
              >
                Book a private fitting
              </a>
              <a
                href="tel:+33493360821"
                className="cursor-pointer rounded-full border border-white/25 px-7 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-white/85 transition duration-200 hover:border-white/60 hover:text-white"
              >
                Call the atelier
              </a>
            </div>
          </Reveal>

          {/* ── Arched niche vignette ── */}
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-[460px]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[230px] border border-white/10 bg-[linear-gradient(175deg,#241d15_0%,#15110c_55%,#0d0b08_100%)] shadow-[0_40px_90px_rgba(0,0,0,0.55)]">
              {/* warm backlight */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-10 h-56 rounded-full opacity-50 blur-3xl"
                style={{ background: "radial-gradient(circle, rgba(201,162,39,0.55), transparent 70%)" }}
              />

              {/* shelf 1 */}
              <div className="absolute inset-x-0 top-[38%]">
                <div className="mx-8 flex items-end justify-center gap-4">
                  <Bottle className="h-24 w-auto" name="Iris" liquid="#b9a7c9" />
                  <Bottle className="h-32 w-auto" name="Bois" liquid="#8a6a3b" />
                  <Bottle className="h-24 w-auto" name="Néroli" liquid="#d9c07a" />
                </div>
                <div className="mx-6 mt-1 h-[6px] rounded-full bg-gradient-to-r from-transparent via-[#4a3a26] to-transparent" />
              </div>

              {/* shelf 2 */}
              <div className="absolute inset-x-0 top-[68%]">
                <div className="mx-8 flex items-end justify-center gap-6">
                  <Bottle className="h-20 w-auto opacity-90" name="Vetiver" liquid="#6f5a3a" />
                  <Bottle className="h-28 w-auto" name="No. 11" liquid="#c9a227" />
                  <Bottle className="h-20 w-auto opacity-90" name="Encens" liquid="#7a6a58" />
                </div>
                <div className="mx-6 mt-1 h-[6px] rounded-full bg-gradient-to-r from-transparent via-[#4a3a26] to-transparent" />
              </div>

              {/* stone floor */}
              <div className="absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0))]" />

              <div className="absolute bottom-6 inset-x-0 text-center">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/60">
                  Atelier & Boutique — Grasse
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
