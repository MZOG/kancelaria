import { PageTransition } from "@/components/page-transition";
import { Audience } from "@/components/sections/audience";
import { Cta } from "@/components/sections/cta";
import { Ethics } from "@/components/sections/ethics";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Offer } from "@/components/sections/offer";
import { Problem } from "@/components/sections/problem";
import { Process } from "@/components/sections/process";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Problem />
      <Offer />
      <Audience />
      <Ethics />
      <Process />
      <Faq />
      <Cta withForm />
    </PageTransition>
  );
}
