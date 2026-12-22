import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { Offer } from "@/components/sections/offer";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Co dostajesz – strona dla kancelarii",
  description:
    "Indywidualny projekt, treści zgodne z zasadami etyki, lokalne SEO, szybkość na telefonach, RODO i opieka po starcie. Strony dla adwokatów i radców prawnych.",
  path: "/co-dostajesz",
});

export default function Page() {
  return (
    <PageTransition>
      <div className="pb-20 md:pb-28">
        <Offer titleAs="h1" />
      </div>
      <Cta />
    </PageTransition>
  );
}
