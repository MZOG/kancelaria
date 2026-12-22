import { Reveal } from "@/components/reveal";
import { faq } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export function Faq({ titleAs: Title = "h2" }: { titleAs?: "h1" | "h2" }) {
  return (
    <section className="faq border-b border-line">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="container-page">
      <div className="mx-auto max-w-3xl py-20 md:py-28">
        <Reveal>
          <Title className="text-center font-serif text-3xl leading-tight md:text-5xl">
            Najczęstsze pytania
          </Title>
        </Reveal>
        <div className="mt-10 md:mt-14">
          {faq.map((item, index) => (
            <Reveal key={item.q} delay={index * 0.04}>
              <details className="border-b border-line" open={index === 0}>
                <summary className="flex items-center justify-between gap-6 py-5">
                  <h3 className="font-medium">{item.q}</h3>
                  <svg
                    className="faq-icon shrink-0 text-gold"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    aria-hidden="true"
                  >
                    <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="1.25" />
                  </svg>
                </summary>
                <p className="pb-6 text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
}
