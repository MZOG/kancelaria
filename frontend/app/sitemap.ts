import type { MetadataRoute } from "next";
import { cities, cityPath, professionPath, professions } from "@/lib/local-seo";
import { navigation, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...navigation.map((item) => item.href),
    "/kontakt",
    ...professions.map(professionPath),
    ...professions.flatMap((profession) => cities.map((city) => cityPath(profession, city))),
    "/polityka-prywatnosci",
  ];
  return paths.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` }));
}
