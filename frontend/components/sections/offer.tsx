import { Reveal } from "@/components/reveal";
import { offer } from "@/lib/content";

export function Offer({ titleAs: Title = "h2" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section>
      <div className="container-page grid gap-10 pt-20 md:grid-cols-2 md:gap-16 md:pt-28">
        <Reveal className="md:sticky md:top-32 md:self-start">
          <Title className="font-serif text-3xl leading-tight md:text-5xl">
            Strona zaprojektowana z myślą o kancelarii
          </Title>
          <p className="mt-6 text-muted">
            Nie korzystam z gotowych szablonów dla „każdej branży”. Każdą stronę projektuję pod
            specyfikę pracy prawnika i jego klientów.
          </p>
        </Reveal>

        <ol>
          {offer.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={0.05}
              className="grid grid-cols-[2.5rem_1fr] border-b border-line py-6 first:pt-0"
            >
              <span className="pt-1 text-xs tabular-nums text-gold">0{index + 1}</span>
              <div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
