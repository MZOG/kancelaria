import { CityPage, cityMetadata, cityParams } from "@/components/local/local-pages";

const slug = "strona-dla-radcy-prawnego";

// The whole page depends on the city, so there is no shared shell to prefetch.
// Every city is still prerendered as static HTML.
export const instant = false;

export const generateStaticParams = cityParams;

export function generateMetadata({ params }: PageProps<"/strona-dla-radcy-prawnego/[miasto]">) {
  return cityMetadata(slug, params);
}

export default function Page({ params }: PageProps<"/strona-dla-radcy-prawnego/[miasto]">) {
  return <CityPage professionSlug={slug} params={params} />;
}
