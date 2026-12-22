import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Kontakt – bezpłatna rozmowa o stronie kancelarii",
  description:
    "Proszę krótko opowiedzieć o swojej praktyce, a przygotuję wycenę strony dopasowaną do potrzeb kancelarii. Rozmowa jest bezpłatna i niezobowiązująca.",
  path: "/kontakt",
});

export default function ContactPage() {
  return (
    <PageTransition>
      <Cta titleAs="h1" withForm />
    </PageTransition>
  );
}
