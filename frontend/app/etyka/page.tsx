import { PageTransition } from "@/components/page-transition";
import { Cta } from "@/components/sections/cta";
import { Ethics } from "@/components/sections/ethics";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Strona zgodna z zasadami etyki zawodowej",
  description:
    "Strony dla adwokatów i radców prawnych, które rzetelnie informują o praktyce: bez reklamy porównawczej i bez obietnic wyniku sprawy.",
  path: "/etyka",
});

export default function Page() {
  return (
    <PageTransition>
      <Ethics titleAs="h1" tone="dark" />
      <Cta />
    </PageTransition>
  );
}
