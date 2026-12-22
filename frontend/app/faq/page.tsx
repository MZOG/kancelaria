import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { Faq } from "@/components/sections/faq";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Najczęstsze pytania",
  description:
    "Ile kosztuje i ile trwa przygotowanie strony kancelarii, kto pisze teksty, czy można przebudować obecną stronę i co z domeną oraz hostingiem.",
  path: "/faq",
});

export default function Page() {
  return (
    <PageTransition>
      <Faq titleAs="h1" />
      <Cta />
    </PageTransition>
  );
}
