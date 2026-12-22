import { hubMetadata, ProfessionHub } from "@/components/local/local-pages";

const slug = "strona-dla-kancelarii";

export const metadata = hubMetadata(slug);

export default function Page() {
  return <ProfessionHub professionSlug={slug} />;
}
