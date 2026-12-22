import { Reveal } from "@/components/reveal";
import { steps } from "@/lib/content";

export function Process({ titleAs: Title = "h2" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="border-b border-line">
      <div className="container-page grid gap-12 py-20 md:grid-cols-2 md:gap-16 md:py-28">
        <Reveal className="md:sticky md:top-32 md:self-start">
          <Title className="font-serif text-3xl leading-tight md:text-5xl">
            Jak wygląda współpraca
          </Title>
        </Reveal>

        <ol className="relative border-l border-line">
          {steps.map((step, index) => (
            <Reveal as="li" key={step.title} className="relative pb-10 pl-8 last:pb-0">
              <span
                className="absolute -left-[5px] top-1 size-[9px] rounded-full bg-gold"
                aria-hidden="true"
              />
              <p className="label">Etap {index + 1}</p>
              <h3 className="mt-2 font-serif text-2xl">{step.title}</h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
