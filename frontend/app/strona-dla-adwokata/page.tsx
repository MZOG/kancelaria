import { hubMetadata, ProfessionHub } from "@/components/local/local-pages";

const slug = "strona-dla-adwokata";

export const metadata = hubMetadata(slug);

export default function Page() {
  return <ProfessionHub professionSlug={slug} />;
}
