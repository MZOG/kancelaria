import Link from "next/link";
import type { CSSProperties } from "react";
import { contact } from "@/lib/site";

/** Order of the entrance animation; CSS only, so the hero shows before JS. */
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

export function Hero() {
  return (
    <section className="border-b border-line" data-track-area="Hero">
      <div className="container-page flex flex-col items-center py-20 text-center md:py-32">
        <p className="enter label flex items-center gap-4" style={stagger(0)}>
          <span className="hidden h-px w-12 bg-gold/60 sm:block" aria-hidden="true" />
          Strony internetowe dla kancelarii prawnych
          <span className="hidden h-px w-12 bg-gold/60 sm:block" aria-hidden="true" />
        </p>
        <h1
          className="enter mt-8 max-w-4xl font-serif text-[2.75rem] leading-[1.08] md:text-7xl"
          style={stagger(1)}
        >
          Strona kancelarii, która buduje zaufanie,{" "}
          <em className="text-gold">zanim klient zadzwoni</em>
        </h1>
        <p className="enter mt-8 max-w-2xl text-muted" style={stagger(2)}>
          Projektuję i wdrażam strony internetowe dla adwokatów, radców prawnych i kancelarii.
          Przejrzyste, szybkie i zgodne z zasadami etyki zawodowej, tak aby osoba szukająca pomocy
          prawnej od razu wiedziała, czym się Państwo zajmują i jak się z Państwem skontaktować.
        </p>
        <div
          className="enter mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          style={stagger(3)}
        >
          <Link href="/kontakt" className="button button-gold">
            Porozmawiajmy o Państwa stronie
          </Link>
          <Link href="/wspolpraca" className="button button-outline">
            Jak wygląda współpraca
          </Link>
        </div>
        <p className="enter mt-8 text-sm text-muted" style={stagger(4)}>
          Bezpłatna, niezobowiązująca rozmowa · Wycena indywidualna · Odpowiadam w ciągu{" "}
          {contact.responseTime}
        </p>
      </div>
    </section>
  );
}
