import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { contact } from "@/lib/site";

export function Cta({
  titleAs: Title = "h2",
  callNow = false,
  withForm = false,
}: {
  titleAs?: "h1" | "h2";
  /** On the contact page the button calls instead of linking to itself. */
  callNow?: boolean;
  /** Show the contact form instead of the button. */
  withForm?: boolean;
}) {
  return (
    <section className="bg-surface" data-track-area="Sekcja kontaktowa">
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
        {withForm ? (
          <div id="formularz" className="mt-12 w-full scroll-mt-24">
            <ContactForm />
          </div>
        ) : callNow ? (
          <a href={contact.phoneHref} className="button button-gold mt-10">
            Zadzwoń: {contact.phone}
          </a>
        ) : (
          <Link href="/kontakt" className="button button-gold mt-10">
            Umówmy bezpłatną rozmowę
          </Link>
        )}
        <p className={`${withForm ? "mt-10" : "mt-6"} text-sm text-muted`}>
          {withForm && "Wolą Państwo inaczej? "}E-mail:{" "}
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
