import Link from "next/link";
import { cities, cityPath, professionPath, professions } from "@/lib/local-seo";
import { siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <nav aria-label="Strony w miastach" data-track-area="Stopka – miasta" className="container-page border-b border-line py-14">
        <div className="grid gap-10 sm:grid-cols-3">
          {professions.map((profession) => (
            <div key={profession.slug}>
              <p className="font-serif text-xl">
                <Link href={professionPath(profession)} className="hover:text-gold">
                  {profession.group}
                </Link>
              </p>
              <ul className="mt-5 flex flex-col gap-2 text-sm text-muted">
                {cities.map((city, index) => (
                  // On phones only the first three cities; the rest are on the hub page.
                  <li key={city.slug} className={index >= 3 ? "hidden sm:list-item" : undefined}>
                    <Link href={cityPath(profession, city)} className="hover:text-foreground">
                      {profession.short} {city.name}
                    </Link>
                  </li>
                ))}
                <li className="sm:hidden">
                  <Link href={professionPath(profession)} className="text-link hover:text-foreground">
                    Wszystkie miasta
                  </Link>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </nav>
      <div className="container-page flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {siteName}</p>
        <Link href="/polityka-prywatnosci" className="text-link hover:text-foreground">
          Polityka prywatności
        </Link>
      </div>
    </footer>
  );
}
