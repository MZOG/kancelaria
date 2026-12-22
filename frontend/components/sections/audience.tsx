import { Reveal } from "@/components/reveal";
import { audiences } from "@/lib/content";

export function Audience({ titleAs: Title = "h2" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="border-b border-line">
      <div className="container-page py-20 md:py-28">
        <Reveal>
          <Title className="font-serif text-3xl leading-tight md:text-5xl">
            Dla kogo projektuję strony
          </Title>
        </Reveal>
        <ul className="mt-10 grid border-l border-t border-line md:grid-cols-3 md:mt-14">
          {audiences.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={index * 0.07}
              className="border-b border-r border-line p-6 md:p-8"
            >
              <h3 className="font-serif text-xl leading-snug">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
