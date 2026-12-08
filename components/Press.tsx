import Reveal from "./Reveal";

const QUOTES = [
  {
    quote:
      "Bois Fumé is the rare niche release that behaves like a classic — worn, argued about, then bought again.",
    source: "Nez, The Literary Journal",
  },
  {
    quote:
      "Sillage publishes its lot numbers. In an industry built on mystification, that reads as radical.",
    source: "Monocle — Design Annual",
  },
  {
    quote:
      "Iris No. 7 stayed on my scarf for four days. I stopped counting after the second wash.",
    source: "Reader letter, no. 142",
  },
];

const PRESS = ["NEZ", "MONOCLE", "VOGUE PARIS", "IDEAT", "Wallpaper*"];

export default function Press() {
  return (
    <section className="relative bg-background py-24 md:py-32" aria-label="Press">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-wrap items-baseline justify-between gap-6">
            <p className="eyebrow text-accent">On the record</p>
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              Selected coverage, 2019 – 2025
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <li key={q.source}>
              <Reveal delay={i * 0.1} className="h-full">
                <figure className="glass flex h-full flex-col justify-between rounded-[26px] p-7">
                  <blockquote className="font-display text-[1.35rem] leading-[1.5] text-ink">
                    <span className="mr-1 text-accent">“</span>
                    {q.quote}
                  </blockquote>
                  <figcaption className="mt-7 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {q.source}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-16">
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 border-y border-border py-8">
            {PRESS.map((p) => (
              <li
                key={p}
                className="font-display text-xl tracking-[0.14em] text-ink/60 transition-colors duration-200 hover:text-ink/80 md:text-2xl"
              >
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
