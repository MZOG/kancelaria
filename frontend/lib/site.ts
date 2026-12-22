import type { Metadata } from "next";

export const siteName = "Kancelaria Web";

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

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pl_PL",
      siteName,
      url: path,
      title,
      description,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: siteName }],
    },
  };
}
