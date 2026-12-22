// Data for the local landing pages: /strona-dla-adwokata/katowice etc.
// Every city here is the seat of both a bar council (izba adwokacka) and a
// regional chamber of legal advisers (OIRP), so the chamber names below are real.

export type City = {
  slug: string;
  name: string;
  /** Locative with preposition: "w Katowicach", "we Wrocławiu". */
  inCity: string;
  /** Genitive: "z Katowic". */
  fromCity: string;
  region: string;
  nearby: string[];
};

export const cities: City[] = [
  {
    slug: "katowice",
    name: "Katowice",
    inCity: "w Katowicach",
    fromCity: "z Katowic",
    region: "śląskie",
    nearby: ["Sosnowca", "Chorzowa", "Gliwic", "Tychów", "Mysłowic"],
  },
  {
    slug: "krakow",
    name: "Kraków",
    inCity: "w Krakowie",
    fromCity: "z Krakowa",
    region: "małopolskie",
    nearby: ["Wieliczki", "Skawiny", "Niepołomic", "Zabierzowa"],
  },
  {
    slug: "warszawa",
    name: "Warszawa",
    inCity: "w Warszawie",
    fromCity: "z Warszawy",
    region: "mazowieckie",
    nearby: ["Piaseczna", "Pruszkowa", "Legionowa", "Otwocka", "Marek"],
  },
  {
    slug: "wroclaw",
    name: "Wrocław",
    inCity: "we Wrocławiu",
    fromCity: "z Wrocławia",
    region: "dolnośląskie",
    nearby: ["Oleśnicy", "Oławy", "Siechnic", "Środy Śląskiej"],
  },
  {
    slug: "poznan",
    name: "Poznań",
    inCity: "w Poznaniu",
    fromCity: "z Poznania",
    region: "wielkopolskie",
    nearby: ["Swarzędza", "Lubonia", "Komornik", "Suchego Lasu"],
  },
  {
    slug: "gdansk",
    name: "Gdańsk",
    inCity: "w Gdańsku",
    fromCity: "z Gdańska",
    region: "pomorskie",
    nearby: ["Gdyni", "Sopotu", "Pruszcza Gdańskiego", "Rumi"],
  },
  {
    slug: "lodz",
    name: "Łódź",
    inCity: "w Łodzi",
    fromCity: "z Łodzi",
    region: "łódzkie",
    nearby: ["Pabianic", "Zgierza", "Aleksandrowa Łódzkiego", "Konstantynowa Łódzkiego"],
  },
  {
    slug: "szczecin",
    name: "Szczecin",
    inCity: "w Szczecinie",
    fromCity: "ze Szczecina",
    region: "zachodniopomorskie",
    nearby: ["Polic", "Stargardu", "Gryfina", "Goleniowa"],
  },
  {
    slug: "lublin",
    name: "Lublin",
    inCity: "w Lublinie",
    fromCity: "z Lublina",
    region: "lubelskie",
    nearby: ["Świdnika", "Lubartowa", "Łęcznej"],
  },
  {
    slug: "bydgoszcz",
    name: "Bydgoszcz",
    inCity: "w Bydgoszczy",
    fromCity: "z Bydgoszczy",
    region: "kujawsko-pomorskie",
    nearby: ["Solca Kujawskiego", "Białych Błot", "Nakła nad Notecią"],
  },
  {
    slug: "bialystok",
    name: "Białystok",
    inCity: "w Białymstoku",
    fromCity: "z Białegostoku",
    region: "podlaskie",
    nearby: ["Wasilkowa", "Supraśla", "Choroszczy", "Łap"],
  },
  {
    slug: "rzeszow",
    name: "Rzeszów",
    inCity: "w Rzeszowie",
    fromCity: "z Rzeszowa",
    region: "podkarpackie",
    nearby: ["Łańcuta", "Boguchwały", "Głogowa Małopolskiego", "Strzyżowa"],
  },
];

type Feature = { title: string; text: string };

export type Profession = {
  slug: string;
  /** Footer column heading. */
  group: string;
  /** "Strona internetowa dla adwokata" */
  heading: string;
  /** Short link text: "Strona dla adwokata". */
  short: string;
  /** "adwokata", used in sentences. */
  whom: string;
  /** Nominative: "adwokat". */
  who: string;
  lead: string;
  ethics: (city: City) => string;
  queries: (city: City) => string[];
  features: Feature[];
};

const lower = (city: City) => city.name.toLowerCase();

export const professions: Profession[] = [
  {
    slug: "strona-dla-adwokata",
    group: "Adwokaci",
    heading: "Strona internetowa dla adwokata",
    short: "Strona dla adwokata",
    whom: "adwokata",
    who: "adwokat",
    lead: "Projektuję strony dla adwokatów prowadzących praktykę indywidualną i dla niewielkich kancelarii adwokackich. Strona ma rzetelnie informować o tym, w jakich sprawach Pan lub Pani pomaga, i ułatwić klientowi pierwszy kontakt.",
    ethics: (city) =>
      `Treści przygotowuję z uwzględnieniem Zbioru Zasad Etyki Adwokackiej i Godności Zawodu: bez reklamy porównawczej, bez obietnic wyniku sprawy i bez nachalnej sprzedaży. Na stronie jasno podajemy dane kancelarii i przynależność do Izby Adwokackiej ${city.inCity}.`,
    queries: (city) => [
      `adwokat ${lower(city)}`,
      `adwokat rozwód ${lower(city)}`,
      `adwokat sprawy karne ${lower(city)}`,
      `obrońca ${lower(city)}`,
    ],
    features: [
      {
        title: "Opis specjalizacji",
        text: "Osobna podstrona dla każdej dziedziny, np. prawa rodzinnego, karnego czy spadkowego, napisana językiem klienta.",
      },
      {
        title: "Informacja o adwokacie",
        text: "Wykształcenie, wpis na listę adwokatów i doświadczenie przedstawione rzeczowo, bez superlatywów.",
      },
      {
        title: "Pierwszy kontakt",
        text: "Telefon klikalny na smartfonie, adres z mapą i godziny przyjęć widoczne bez przewijania.",
      },
      {
        title: "Dyskrecja",
        text: "Formularz, który zbiera tylko niezbędne informacje i nie zachęca do opisywania sprawy w szczegółach.",
      },
    ],
  },
  {
    slug: "strona-dla-kancelarii",
    group: "Kancelarie",
    heading: "Strona internetowa dla kancelarii prawnej",
    short: "Strona dla kancelarii",
    whom: "kancelarii",
    who: "kancelaria",
    lead: "Projektuję strony dla kancelarii adwokackich, radcowskich i spółek prawników. Przy kilku osobach w zespole strona musi pokazać zarówno kancelarię jako całość, jak i każdego prawnika z osobna.",
    ethics: (city) =>
      `W kancelarii często pracują razem adwokaci i radcy prawni, a każdy z nich podlega zasadom etyki swojego samorządu. Teksty przygotowuję z uwzględnieniem obu kodeksów, a przy każdym prawniku podajemy właściwą izbę, np. Izbę Adwokacką ${city.inCity} lub Okręgową Izbę Radców Prawnych ${city.inCity}.`,
    queries: (city) => [
      `kancelaria prawna ${lower(city)}`,
      `kancelaria adwokacka ${lower(city)}`,
      `kancelaria radcy prawnego ${lower(city)}`,
      `kancelaria odszkodowania ${lower(city)}`,
    ],
    features: [
      {
        title: "Profile prawników",
        text: "Osobna podstrona każdej osoby z zespołu, z zakresem praktyki i danymi kontaktowymi.",
      },
      {
        title: "Obszary praktyki",
        text: "Czytelny podział na dziedziny prawa i na klientów indywidualnych oraz firmy.",
      },
      {
        title: "Kilka lokalizacji",
        text: "Jeśli kancelaria ma więcej niż jedno biuro, każde dostaje własny adres, mapę i dane do wizytówki Google.",
      },
      {
        title: "Aktualności i publikacje",
        text: "Miejsce na komentarze do zmian w przepisach, które pokazują wiedzę zespołu bez reklamowania się.",
      },
    ],
  },
  {
    slug: "strona-dla-radcy-prawnego",
    group: "Radcy prawni",
    heading: "Strona internetowa dla radcy prawnego",
    short: "Strona dla radcy prawnego",
    whom: "radcy prawnego",
    who: "radca prawny",
    lead: "Projektuję strony dla radców prawnych i kancelarii radcowskich, które obsługują zarówno klientów indywidualnych, jak i firmy. Przedsiębiorca szuka konkretów: zakresu obsługi, sposobu współpracy i szybkiego kontaktu.",
    ethics: (city) =>
      `Treści przygotowuję z uwzględnieniem Kodeksu Etyki Radcy Prawnego: rzeczowo, bez porównywania się z innymi i bez zapewnień o wyniku. Na stronie podajemy dane kancelarii i przynależność do Okręgowej Izby Radców Prawnych ${city.inCity}.`,
    queries: (city) => [
      `radca prawny ${lower(city)}`,
      `obsługa prawna firm ${lower(city)}`,
      `radca prawny prawo pracy ${lower(city)}`,
      `radca prawny umowy ${lower(city)}`,
    ],
    features: [
      {
        title: "Oferta dla firm",
        text: "Jasny opis stałej obsługi prawnej, przygotowania umów i reprezentacji w sporach gospodarczych.",
      },
      {
        title: "Klienci indywidualni",
        text: "Oddzielna ścieżka dla osób prywatnych, żeby nikt nie musiał przedzierać się przez język korporacyjny.",
      },
      {
        title: "Sposób współpracy",
        text: "Informacja, jak wygląda pierwsze spotkanie, konsultacja online i jakie dokumenty warto przygotować.",
      },
      {
        title: "Wersja angielska",
        text: "Na życzenie druga wersja językowa dla klientów zagranicznych i firm z kapitałem obcym.",
      },
    ],
  },
];

export function findProfession(slug: string) {
  return professions.find((profession) => profession.slug === slug);
}

export function findCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

export const professionPath = (profession: Profession) => `/${profession.slug}`;
export const cityPath = (profession: Profession, city: City) =>
  `/${profession.slug}/${city.slug}`;
