import type { ReactNode } from "react";
import { PageTransition } from "@/components/page-transition";
import { contact, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Polityka prywatności",
  description:
    "Kto administruje danymi osobowymi w serwisie Kancelaria Web, w jakim celu je przetwarza, jak długo i jakie prawa Państwu przysługują.",
  path: "/polityka-prywatnosci",
});

const admin = {
  name: "Marcin Zogrodnik",
  address: "ul. Ułańska 66, 43-143 Lędziny",
  taxId: "6462985329",
};

const updated = "22 grudnia 2026 r.";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8">
      <h2 className="font-serif text-2xl md:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-muted [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

const Email = () => (
  <a href={contact.emailHref} className="text-link text-foreground">
    {contact.email}
  </a>
);

export default function PrivacyPage() {
  return (
    <PageTransition>
      <div className="container-page">
        <article className="mx-auto max-w-3xl py-20 md:py-28">
          <h1 className="font-serif text-4xl md:text-6xl">Polityka prywatności</h1>
          <p className="mt-6 text-muted">
            Ta polityka wyjaśnia, jak przetwarzam dane osobowe osób, które odwiedzają serwis
            kancelariaweb.pl lub kontaktują się ze mną w sprawie strony internetowej. Stosuję
            przepisy RODO (rozporządzenie Parlamentu Europejskiego i Rady (UE) 2016/679) oraz
            polskiej ustawy o ochronie danych osobowych.
          </p>

          <div className="mt-14 space-y-12">
            <Section title="1. Administrator danych">
              <p>
                Administratorem danych osobowych jest {admin.name}, {admin.address}, NIP{" "}
                {admin.taxId}, prowadzący serwis Kancelaria Web.
              </p>
              <p>
                W sprawach dotyczących danych osobowych można się kontaktować e-mailowo: <Email />{" "}
                lub telefonicznie:{" "}
                <a href={contact.phoneHref} className="text-link text-foreground">
                  {contact.phone}
                </a>
                .
              </p>
            </Section>

            <Section title="2. Jakie dane przetwarzam i skąd je mam">
              <ul>
                <li>
                  <strong>Dane z kontaktu</strong>: imię i nazwisko, adres e-mail, numer telefonu,
                  nazwa kancelarii oraz informacje, które przekażą Państwo w wiadomości lub
                  rozmowie. Otrzymuję je bezpośrednio od Państwa.
                </li>
                <li>
                  <strong>Dane techniczne</strong>: adres IP, data i godzina wizyty, typ
                  przeglądarki i adres odwiedzonej podstrony. Zapisuje je automatycznie serwer
                  hostingowy w dziennikach systemowych.
                </li>
              </ul>
              <p>
                Podanie danych jest dobrowolne, ale bez danych kontaktowych nie mogę odpowiedzieć
                na zapytanie ani przygotować wyceny.
              </p>
            </Section>

            <Section title="3. Cele i podstawy prawne">
              <ul>
                <li>
                  <strong>Odpowiedź na zapytanie i przygotowanie wyceny</strong>: działania przed
                  zawarciem umowy, podejmowane na Państwa żądanie (art. 6 ust. 1 lit. b RODO).
                </li>
                <li>
                  <strong>Wykonanie umowy</strong> o zaprojektowanie i wdrożenie strony (art. 6 ust.
                  1 lit. b RODO).
                </li>
                <li>
                  <strong>Obowiązki księgowe i podatkowe</strong> po zawarciu umowy (art. 6 ust. 1
                  lit. c RODO).
                </li>
                <li>
                  <strong>Bezpieczeństwo serwisu</strong> oraz ustalenie, dochodzenie lub obrona
                  roszczeń: mój prawnie uzasadniony interes (art. 6 ust. 1 lit. f RODO).
                </li>
              </ul>
            </Section>

            <Section title="4. Jak długo przechowuję dane">
              <ul>
                <li>
                  Korespondencję w sprawie zapytania, które nie zakończyło się umową: do 12
                  miesięcy od ostatniego kontaktu.
                </li>
                <li>
                  Dane związane z umową: przez czas jej wykonywania, a następnie do upływu terminu
                  przedawnienia roszczeń.
                </li>
                <li>Dokumenty księgowe: przez okres wymagany przepisami podatkowymi.</li>
                <li>Dzienniki serwera: zgodnie z ustawieniami dostawcy hostingu.</li>
              </ul>
            </Section>

            <Section title="5. Komu przekazuję dane">
              <p>Dane mogą otrzymać wyłącznie podmioty, które pomagają mi prowadzić działalność:</p>
              <ul>
                <li>dostawca hostingu serwisu: Vercel Inc. (USA),</li>
                <li>dostawca narzędzia do statystyk odwiedzin: Umami Software, Inc. (Umami Cloud),</li>
                <li>
                  dostawca usługi wysyłki wiadomości z formularza kontaktowego: Plus Five Five, Inc.
                  (usługa Resend, USA),
                </li>
                <li>dostawca poczty elektronicznej,</li>
                <li>biuro rachunkowe, jeśli zawrzemy umowę.</li>
              </ul>
              <p>
                Podmioty te przetwarzają dane na moje zlecenie, na podstawie umów powierzenia. Nie
                sprzedaję danych i nie udostępniam ich w celach marketingowych.
              </p>
              <p>
                Ponieważ Vercel Inc. i Plus Five Five, Inc. mają siedzibę w Stanach Zjednoczonych,
                dane techniczne oraz treść wiadomości z formularza mogą być przekazywane poza Europejski Obszar Gospodarczy. Odbywa się to na podstawie decyzji
                Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony (EU-US Data Privacy
                Framework) lub standardowych klauzul umownych zatwierdzonych przez Komisję
                Europejską. Kopię zabezpieczeń można otrzymać, pisząc na adres <Email />.
              </p>
            </Section>

            <Section title="6. Pliki cookies i narzędzia analityczne">
              <p>
                Serwis nie używa plików cookies. Do statystyk odwiedzin korzystam z narzędzia
                Umami (usługa Umami Cloud), które nie zapisuje cookies na Państwa urządzeniu i nie
                rozpoznaje tej samej osoby między różnymi stronami internetowymi.
              </p>
              <p>
                Umami zbiera zanonimizowane informacje: odwiedzone podstrony, kliknięte linki,
                stronę, z której nastąpiło wejście, typ urządzenia i przeglądarki oraz przybliżoną
                lokalizację (kraj, region). Nie zapisuje pełnego adresu IP. Dane służą mi wyłącznie
                do ulepszania serwisu, co jest moim prawnie uzasadnionym interesem (art. 6 ust. 1
                lit. f RODO).
              </p>
              <p>
                Czcionki są wczytywane z tego samego serwera co strona, bez łączenia się z
                serwerami zewnętrznymi.
              </p>
            </Section>

            <Section title="7. Państwa prawa">
              <p>W związku z przetwarzaniem danych mają Państwo prawo do:</p>
              <ul>
                <li>dostępu do swoich danych i otrzymania ich kopii,</li>
                <li>sprostowania danych,</li>
                <li>usunięcia danych,</li>
                <li>ograniczenia przetwarzania,</li>
                <li>przenoszenia danych,</li>
                <li>
                  sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie.
                </li>
              </ul>
              <p>
                Aby skorzystać z tych praw, wystarczy napisać na adres <Email />. Odpowiem
                najpóźniej w ciągu miesiąca.
              </p>
              <p>
                Przysługuje Państwu również prawo wniesienia skargi do Prezesa Urzędu Ochrony
                Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).
              </p>
            </Section>

            <Section title="8. Zautomatyzowane decyzje">
              <p>
                Nie podejmuję decyzji w sposób zautomatyzowany i nie stosuję profilowania.
              </p>
            </Section>

            <Section title="9. Zmiany polityki">
              <p>
                Politykę mogę aktualizować, np. po zmianie dostawców usług lub funkcji serwisu.
                Aktualna wersja jest zawsze dostępna na tej stronie.
              </p>
              <p>Ostatnia aktualizacja: {updated}</p>
            </Section>
          </div>
        </article>
      </div>
    </PageTransition>
  );
}
