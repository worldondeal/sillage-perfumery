import Reveal from "./Reveal";
import Bottle from "./Bottle";

const FRAGRANCES = [
  {
    name: "Iris No. 7",
    family: "Powdery floral",
    notes: "Iris pallida · violet leaf · suede",
    price: "€185",
    liquid: "#b9a7c9",
    blurb:
      "Cool, mineral, almost cold to the nose — then it warms for eight hours into something worn-in and human.",
  },
  {
    name: "Bois Fumé",
    family: "Smoked wood",
    notes: "Haitian vetiver · cedar · black tea",
    price: "€165",
    liquid: "#8a6a3b",
    blurb:
      "The smell of a fire the morning after, dosed with tobacco absolute so it never turns sweet.",
  },
  {
    name: "Néroli Sauvage",
    family: "Citrus amber",
    notes: "Tunisian neroli · petitgrain · white amber",
    price: "€175",
    liquid: "#d9c07a",
    blurb:
      "Bitter orange blossom picked in April, kept sharp so the dry-down reads as sunlight, not soap.",
  },
];

export default function Collection() {
  return (
    <section id="collection" className="relative bg-ink py-24 md:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />

      <div className="container-x">
        <Reveal className="flex flex-col items-end gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-gold">La Collection</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.25rem,5vw,4rem)] text-white">
              Three ways to be <span className="italic gold-text">remembered.</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-[14.5px] leading-relaxed text-white/55">
            Each composition is released in a numbered run of 300 bottles. When
            a batch ends, the formula rests until the next harvest of its
            key material.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {FRAGRANCES.map((f, i) => (
            <li key={f.name} className="h-full">
              <Reveal delay={i * 0.12} className="h-full">
                <article className="group glass-dark relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 transition-transform duration-300 hover:-translate-y-1.5">
                  {/* bottle */}
                  <div className="relative mx-auto flex h-[240px] items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="absolute h-40 w-40 rounded-full blur-3xl"
                      style={{ background: f.liquid, opacity: 0.28 }}
                    />
                    <Bottle
                      className="relative h-[230px] w-auto transition-transform duration-500 group-hover:-translate-y-2"
                      name={f.name}
                      liquid={f.liquid}
                    />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-3xl text-white">{f.name}</h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold">
                        {f.family}
                      </p>
                    </div>
                    <p className="font-display text-2xl text-white/85">{f.price}</p>
                  </div>

                  <p className="mt-4 text-[13.5px] leading-relaxed text-white/55">
                    {f.blurb}
                  </p>

                  <div className="my-5 h-px bg-white/10" />

                  <p className="text-[12px] tracking-[0.04em] text-white/60">
                    {f.notes}
                  </p>

                  <div className="mt-6 flex items-center justify-between gap-3">
                    <a
                      href="#visit"
                      className="cursor-pointer rounded-full border border-white/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 transition duration-200 hover:border-gold/70 hover:text-white"
                    >
                      Discover
                    </a>
                    <span className="text-[11px] uppercase tracking-[0.14em] text-white/55">
                      50 ml · EdP 18%
                    </span>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
