import Reveal from "./Reveal";

const SOURCING = [
  {
    place: "Grasse",
    detail: "Jasmine sambac picked before dawn, distilled the same morning.",
    season: "May – Aug",
  },
  {
    place: "Chiusure, Tuscany",
    detail: "Iris pallida rhizomes dried three years before pressing.",
    season: "Harvested Oct",
  },
  {
    place: "Les Cayes, Haiti",
    detail: "Vetiver roots pulled by hand, washed in spring water.",
    season: "Nov – Feb",
  },
];

export default function Story() {
  return (
    <section id="story" className="relative bg-background py-24 md:py-36">
      <div className="container-x">
        {/* Chapter 01 — the problem */}
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[140px_1fr]">
            <p className="eyebrow text-accent md:pt-3">Chapitre 01</p>
            <div>
              <h2 className="display max-w-[18ch] text-[clamp(2.25rem,5vw,4rem)] text-ink">
                Most perfume is composed by <span className="italic text-accent">committee.</span>
              </h2>
              <div className="mt-8 grid max-w-4xl gap-6 text-[15px] leading-[1.85] text-muted-foreground md:grid-cols-2">
                <p>
                  Brief from marketing, cost ceiling from finance, a formula
                  adjusted until it survives the focus group. What arrives on the
                  shelf is competent, symmetrical, and impossible to remember —
                  the olfactory equivalent of stock photography.
                </p>
                <p>
                  Sillage began the other way round. Our perfumer buys raw
                  material at harvest, in quantities small enough to keep
                  because she already knows what she wants to say with it. The
                  formula follows the material, never the other way around.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="gold-rule my-16 md:my-24" />

        {/* Chapter 02 — the journey */}
        <Reveal>
          <div className="grid gap-10 md:grid-cols-[140px_1fr]">
            <p className="eyebrow text-accent md:pt-3">Chapitre 02</p>
            <div>
              <h2 className="display max-w-[20ch] text-[clamp(2.25rem,5vw,4rem)] text-ink">
                Three fields, one <span className="italic text-accent">bench.</span>
              </h2>
              <p className="mt-8 max-w-[62ch] text-[15px] leading-[1.85] text-muted-foreground">
                Every raw material arrives with the name of the grower and the
                week it was picked. We publish the lot numbers because a
                fragrance is only as honest as its weakest ingredient.
              </p>

              <ul className="mt-12 grid gap-5 md:grid-cols-3">
                {SOURCING.map((s, i) => (
                  <li key={s.place} className="h-full">
                    <Reveal delay={i * 0.1} className="h-full">
                      <article className="glass group h-full rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(12,10,9,0.12)]">
                        <div className="flex items-center justify-between">
                          <span className="font-display text-2xl text-ink">
                            {s.place.split(",")[0]}
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.16em] text-accent">
                            {s.season}
                          </span>
                        </div>
                        <div className="gold-rule my-4" />
                        <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                          {s.detail}
                        </p>
                        {s.place.includes(",") && (
                          <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                            {s.place}
                          </p>
                        )}
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
