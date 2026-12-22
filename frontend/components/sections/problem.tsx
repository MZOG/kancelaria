import { Reveal } from "@/components/reveal";
import { problems } from "@/lib/content";

export function Problem() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="container-page py-20 md:py-28">
        <div className="grid gap-6 md:grid-cols-2 md:items-center md:gap-16">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">
              Klient szuka prawnika w internecie. Co widzi, gdy trafi na Państwa kancelarię?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-muted">
              Zanim ktoś zadzwoni lub napisze, najpierw sprawdza stronę. W kilka sekund ocenia, czy
              kancelaria jest profesjonalna, czy zajmuje się jego sprawą i czy łatwo się z nią
              skontaktować.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-10">
          {problems.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 0.08}>
              <span className="font-serif text-5xl italic text-gold" aria-hidden="true">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
