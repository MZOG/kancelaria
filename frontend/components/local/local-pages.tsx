import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { Cta } from "@/components/sections/cta";
import { steps } from "@/lib/content";
import {
  cities,
  cityPath,
  findCity,
  findProfession,
  professionPath,
  professions,
  type City,
  type Profession,
} from "@/lib/local-seo";
import { pageMetadata, siteName, siteUrl } from "@/lib/site";

const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

/* ---------- Metadata ---------- */

export function hubMetadata(professionSlug: string) {
  const profession = findProfession(professionSlug)!;
  return pageMetadata({
    title: profession.heading,
    description: `${profession.heading}: indywidualny projekt, treści zgodne z etyką zawodu i lokalne SEO. ${cities
      .slice(0, 3)
      .map((city) => city.name)
      .join(", ")} i cała Polska.`,
    path: professionPath(profession),
  });
}

export function cityParams() {
  return cities.map((city) => ({ miasto: city.slug }));
}

export async function cityMetadata(professionSlug: string, params: Promise<{ miasto: string }>) {
  const profession = findProfession(professionSlug)!;
  const city = findCity((await params).miasto);
  if (!city) return {};
  return pageMetadata({
    title: `${profession.heading} ${city.inCity}`,
    absoluteTitle: true,
    description: `${profession.heading} ${city.inCity}: projekt zgodny z etyką zawodu, lokalne SEO pod „${
      profession.queries(city)[0]
    }” i wizytówka Google.`,
    path: cityPath(profession, city),
  });
}

/* ---------- Structured data ---------- */

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: the data is our own, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}

/* ---------- Shared parts ---------- */

function Breadcrumbs({ items }: { items: { name: string; path?: string }[] }) {
  return (
    <nav aria-label="Okruszki" className="text-sm text-muted">
      <ol className="flex flex-wrap gap-x-2 gap-y-1">
        {items.map((item, index) => (
          <li key={item.name} className="flex gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.path ? (
              <Link href={item.path} className="text-link hover:text-foreground">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Features({ profession, title }: { profession: Profession; title: string }) {
  return (
    <section className="border-b border-line">
      <div className="container-page py-20 md:py-28">
        <Reveal>
          <h2 className="font-serif text-3xl leading-tight md:text-5xl">{title}</h2>
        </Reveal>
        <ul className="mt-10 grid border-l border-t border-line md:mt-14 md:grid-cols-2">
          {profession.features.map((item, index) => (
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

function CityLinks({ profession, current }: { profession: Profession; current?: City }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 md:grid-cols-3">
      {cities
        .filter((city) => city.slug !== current?.slug)
        .map((city) => (
          <li key={city.slug}>
            <Link href={cityPath(profession, city)} className="text-link hover:text-foreground">
              {profession.short} {city.inCity}
            </Link>
          </li>
        ))}
    </ul>
  );
}

/* ---------- Hub: /strona-dla-adwokata ---------- */

export function ProfessionHub({ professionSlug }: { professionSlug: string }) {
  const profession = findProfession(professionSlug)!;
  const path = professionPath(profession);

  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbs([
          { name: siteName, path: "/" },
          { name: profession.heading, path },
        ])}
      />
      <section className="border-b border-line">
        <div className="container-page py-16 md:py-24">
          <Breadcrumbs items={[{ name: "Strona główna", path: "/" }, { name: profession.group }]} />
          <h1 className="enter mt-8 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            {profession.heading}
          </h1>
          <p className="enter mt-6 max-w-2xl text-muted" style={stagger(1)}>
            {profession.lead}
          </p>
        </div>
      </section>

      <Features profession={profession} title={`Co powinna mieć strona ${profession.whom}`} />

      <section className="border-b border-line">
        <div className="container-page py-20 md:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">Wybierz miasto</h2>
            <p className="mt-6 max-w-2xl text-muted">
              Pracuję z kancelariami z całej Polski. Na stronach miast znajdą Państwo informacje o
              tym, jak przygotowuję stronę pod lokalne wyszukiwania w danej okolicy.
            </p>
          </Reveal>
          <CityLinks profession={profession} />
        </div>
      </section>

      <Cta />
    </PageTransition>
  );
}

/* ---------- City: /strona-dla-adwokata/katowice ---------- */

export async function CityPage({
  professionSlug,
  params,
}: {
  professionSlug: string;
  params: Promise<{ miasto: string }>;
}) {
  const profession = findProfession(professionSlug)!;
  const city = findCity((await params).miasto);
  if (!city) notFound();

  const path = cityPath(profession, city);
  const title = `${profession.heading} ${city.inCity}`;
  const otherProfessions = professions.filter((item) => item.slug !== profession.slug);

  return (
    <PageTransition>
      <JsonLd
        data={breadcrumbs([
          { name: siteName, path: "/" },
          { name: profession.heading, path: professionPath(profession) },
          { name: city.name, path },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: title,
          serviceType: "Projektowanie stron internetowych",
          url: `${siteUrl}${path}`,
          areaServed: {
            "@type": "City",
            name: city.name,
            containedInPlace: {
              "@type": "AdministrativeArea",
              name: `województwo ${city.region}`,
            },
          },
          provider: { "@id": `${siteUrl}/#organizacja` },
        }}
      />

      <section className="border-b border-line">
        <div className="container-page py-16 md:py-24">
          <Breadcrumbs
            items={[
              { name: "Strona główna", path: "/" },
              { name: profession.group, path: professionPath(profession) },
              { name: city.name },
            ]}
          />
          <h1 className="enter mt-8 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">
            {profession.heading} <em className="text-gold">{city.inCity}</em>
          </h1>
          <p className="enter mt-6 max-w-2xl text-muted" style={stagger(1)}>
            {profession.lead}
          </p>
          <div className="enter mt-10 flex flex-wrap gap-4" style={stagger(2)}>
            <Link href="/kontakt" className="button button-gold">
              Bezpłatna wycena
            </Link>
            <Link href="/wspolpraca" className="button button-outline">
              Jak wygląda współpraca
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Jak klienci {city.inCity} szukają {profession.whom}
            </h2>
            <p className="mt-6 text-muted">
              Większość osób wpisuje w Google nazwę miasta razem z rodzajem sprawy. Strona jest
              przygotowana tak, żeby pojawiać się na takie hasła, a wizytówka w Google pokazywała
              adres, godziny i telefon kancelarii.
            </p>
            <p className="mt-4 text-muted">
              Lokalne wyszukiwania obejmują też klientów z okolicy: {city.nearby.join(", ")} i
              innych miejscowości województwa {city.region}.
            </p>
          </Reveal>
          <Reveal delay={0.07}>
            <p className="label">Przykładowe wyszukiwania</p>
            <ul className="mt-6 border-t border-line">
              {profession.queries(city).map((query) => (
                <li key={query} className="border-b border-line py-4 font-serif text-xl">
                  „{query}”
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Features profession={profession} title={`Co dostaje ${profession.who} ${city.inCity}`} />

      <section className="border-b border-line">
        <div className="container-page grid gap-10 py-20 md:grid-cols-2 md:gap-16 md:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Zgodnie z zasadami etyki zawodowej
            </h2>
            <p className="mt-6 text-muted">{profession.ethics(city)}</p>
            <Link href="/etyka" className="text-link mt-6 inline-block hover:text-foreground">
              Więcej o etyce na stronie kancelarii
            </Link>
          </Reveal>
          <Reveal delay={0.07}>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">Jak pracujemy</h2>
            <ol className="mt-6 border-t border-line">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 border-b border-line py-4">
                  <span className="font-serif italic text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step.title}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-muted">
              Rozmowy z kancelariami {city.fromCity} prowadzę online lub telefonicznie. Strona jest gotowa zwykle w 2–3 tygodnie od rozmowy.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-page py-20 md:py-28">
          <Reveal>
            <h2 className="font-serif text-3xl leading-tight md:text-4xl">
              Inne strony {city.inCity}
            </h2>
            <ul className="mt-8 flex flex-col gap-3">
              {otherProfessions.map((item) => (
                <li key={item.slug}>
                  <Link href={cityPath(item, city)} className="text-link hover:text-foreground">
                    {item.heading} {city.inCity}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-16 font-serif text-3xl leading-tight md:text-4xl">
              {profession.short} w innych miastach
            </h2>
          </Reveal>
          <CityLinks profession={profession} current={city} />
        </div>
      </section>

      <Cta />
    </PageTransition>
  );
}
