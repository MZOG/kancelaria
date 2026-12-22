import type { Metadata } from "next";

export const siteName = "Kancelaria Web";
export const siteUrl = "https://kancelariaweb.pl";

export const navigation = [
  { href: "/co-dostajesz", label: "Co dostajesz" },
  { href: "/dla-kogo", label: "Dla kogo" },
  { href: "/etyka", label: "Etyka" },
  { href: "/wspolpraca", label: "Współpraca" },
  { href: "/faq", label: "FAQ" },
] as const;

export const contact = {
  email: "biuro@kancelariaweb.pl",
  emailHref: "mailto:biuro@kancelariaweb.pl",
  phone: "+48 739 907 919",
  phoneHref: "tel:+48739907919",
  responseTime: "1 dnia roboczego",
};

// The generated app/opengraph-image.tsx. A page that sets its own openGraph
// object does not inherit the root image file, so every page names it.
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Kancelaria Web – strony internetowe dla kancelarii prawnych",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Skip the "| Kancelaria Web" suffix when the title is already long. */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName,
      url: path,
      title,
      description,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
