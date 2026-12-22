import Link from "next/link";
import { siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-3 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {siteName}</p>
        <Link href="/polityka-prywatnosci" className="text-link hover:text-foreground">
          Polityka prywatności
        </Link>
      </div>
    </footer>
  );
}
