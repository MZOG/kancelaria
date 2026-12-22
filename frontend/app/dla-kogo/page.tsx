import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { Audience } from "@/components/sections/audience";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Dla kogo projektuję strony",
  description:
    "Strony internetowe dla adwokatów, radców prawnych, kancelarii wieloosobowych i spółek, od jednoosobowej praktyki po zespół prawników.",
  path: "/dla-kogo",
});

export default function Page() {
  return (
    <PageTransition>
      <Audience titleAs="h1" />
      <Cta />
    </PageTransition>
  );
}
