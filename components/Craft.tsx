import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Harvest",
    copy: "Materials bought at the field, not the commodity market. Tonnes of petals become kilos of absolute — we buy the kilos.",
    meta: "Spring – Autumn",
  },
  {
    n: "02",
    title: "Extraction",
    copy: "Steam distillation and enfleurage done by two family houses we have worked with since the first batch.",
    meta: "Grasse & Cahors",
  },
  {
    n: "03",
    title: "Maceration",
    copy: "The blend rests six weeks in steel, in the dark, so the molecules finish arguing before they ever meet alcohol.",
    meta: "42 days",
  },
  {
    n: "04",
    title: "Bottling",
    copy: "Filled, stoppered, labelled and numbered by hand — batch, bottle, and the initials of whoever checked it.",
    meta: "300 bottles",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="relative bg-muted py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-accent">Le Métier</p>
          <div className="mt-5 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="display max-w-[15ch] text-[clamp(2.25rem,5vw,4rem)] text-ink">
              Twelve weeks from field to <span className="italic text-accent">flacon.</span>
            </h2>
            <p className="text-[15px] leading-[1.85] text-muted-foreground">
              No step is outsourced to a bottling line in another country. The
              whole journey happens within forty minutes of the workshop, which
              is the only way to keep a promise this small.
            </p>
          </div>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-border bg-border md:grid-cols-2 xl:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.n} className="bg-background">
              <Reveal delay={i * 0.09} className="h-full">
                <div className="group h-full bg-background p-7 transition-colors duration-300 hover:bg-card md:p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-5xl text-accent/85 transition-colors duration-300 group-hover:text-accent">
                      {s.n}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                      {s.meta}
                    </span>
                  </div>
                  <div className="gold-rule my-6" />
                  <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                    {s.copy}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Manifesto */}
        <Reveal className="mt-20">
          <figure className="relative overflow-hidden rounded-[32px] bg-primary px-8 py-14 text-center md:px-20 md:py-20">
            <div className="grain absolute inset-0" />
            <blockquote className="relative mx-auto max-w-[34ch]">
              <p className="font-display text-[clamp(1.75rem,3.6vw,2.75rem)] italic leading-[1.3] text-white">
                “If I can’t smell where it came from, it doesn’t go in the bottle.”
              </p>
              <figcaption className="mt-7 text-[11px] uppercase tracking-[0.24em] text-gold">
                Camille Roux — Founder & Perfumer
              </figcaption>
            </blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
