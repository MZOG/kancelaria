import { Reveal } from "@/components/reveal";
import { principles } from "@/lib/content";

const tones = {
  // Light paper band: breaks up the dark home page.
  light: {
    section: "bg-paper text-ink",
    muted: "text-ink-muted",
    line: "border-ink/15",
    mark: "text-[#9a7b3f]",
  },
  // Dark, like every other subpage.
  dark: {
    section: "border-b border-line",
    muted: "text-muted",
    line: "border-line",
    mark: "text-gold",
  },
};

export function Ethics({
  titleAs: Title = "h2",
  tone = "light",
}: {
  titleAs?: "h1" | "h2";
  tone?: keyof typeof tones;
}) {
  const t = tones[tone];
  return (
    <section className={t.section}>
      <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <Reveal>
          <Title className="font-serif text-3xl leading-tight md:text-5xl">
            Strona zgodna z zasadami <em>etyki zawodowej</em>
          </Title>
          <p className={`mt-6 ${t.muted}`}>
            Znam zasady, które obowiązują adwokatów i radców prawnych w komunikacji z klientami.
            Dlatego projektuję strony, które rzetelnie informują o Państwa praktyce, a nie obiecują
            wyników ani nie porównują Państwa z innymi kancelariami.
          </p>
        </Reveal>

        <div>
          <ul>
            {principles.map((text, index) => (
              <Reveal
                as="li"
                key={text}
                delay={index * 0.06}
                className={`flex gap-4 border-b py-4 first:pt-0 ${t.line}`}
              >
                <span className={`font-serif italic ${t.mark}`} aria-hidden="true">
                  §
                </span>
                <span>{text}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={0.2}>
            <p className={`mt-6 text-sm ${t.muted}`}>
              Nie świadczę pomocy prawnej. Ostateczną zgodność treści z zasadami swojego samorządu
              zawodowego zatwierdzają Państwo, a ja przygotowuję stronę tak, żeby było to proste.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
