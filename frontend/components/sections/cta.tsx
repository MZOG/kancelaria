import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { contact } from "@/lib/site";

export function Cta({
  titleAs: Title = "h2",
  callNow = false,
}: {
  titleAs?: "h1" | "h2";
  /** On the contact page the button calls instead of linking to itself. */
  callNow?: boolean;
}) {
  return (
    <section className="bg-surface">
      <div className="container-page">
      <Reveal className="mx-auto flex max-w-3xl flex-col items-center py-20 text-center md:py-28">
        <Title className="font-serif text-4xl leading-tight md:text-6xl">
          Porozmawiajmy o stronie <em className="block text-gold">Państwa kancelarii</em>
        </Title>
        <p className="mt-6 text-muted">
          Każda kancelaria jest inna, dlatego nie mam jednego cennika. Proszę krótko opowiedzieć o
          swojej praktyce, a przygotuję wycenę dopasowaną do Państwa potrzeb. Rozmowa jest bezpłatna
          i do niczego nie zobowiązuje.
        </p>
        {callNow ? (
          <a href={contact.phoneHref} className="button button-gold mt-10">
            Zadzwoń: {contact.phone}
          </a>
        ) : (
          <Link href="/kontakt" className="button button-gold mt-10">
            Umówmy bezpłatną rozmowę
          </Link>
        )}
        <p className="mt-6 text-sm text-muted">
          E-mail:{" "}
          <a href={contact.emailHref} className="text-link hover:text-foreground">
            {contact.email}
          </a>{" "}
          · Telefon:{" "}
          <a href={contact.phoneHref} className="text-link hover:text-foreground">
            {contact.phone}
          </a>
        </p>
      </Reveal>
      </div>
    </section>
  );
}
