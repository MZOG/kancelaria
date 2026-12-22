import { hubMetadata, ProfessionHub } from "@/components/local/local-pages";

const slug = "strona-dla-radcy-prawnego";

export const metadata = hubMetadata(slug);

export default function Page() {
  return <ProfessionHub professionSlug={slug} />;
}
