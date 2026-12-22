import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { Process } from "@/components/sections/process";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Jak wygląda współpraca",
  description:
    "Od bezpłatnej rozmowy, przez wycenę i projekt, po wdrożenie i opiekę po starcie. Zobacz, jak powstaje strona internetowa kancelarii.",
  path: "/wspolpraca",
});

export default function Page() {
  return (
    <PageTransition>
      <Process titleAs="h1" />
      <Cta />
    </PageTransition>
  );
}
