import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { contact, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

// latin-ext carries the Polish letters (ą, ę, ł, ś, ż…).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | Kancelaria Web",
    default: "Kancelaria Web - strony internetowe dla kancelarii prawnych",
  },
  description:
    "Projektuję strony internetowe dla kancelarii, adwokatów i radców prawnych: szybkie, zgodne z zasadami etyki zawodowej i przygotowane pod lokalne SEO.",
  keywords: [
    "strony internetowe dla kancelarii",
    "strony internetowe dla adwokatów",
    "strony internetowe dla radców prawnych",
    "strony internetowe dla prawników",
    "strony internetowe dla kancelarii prawnych",
    "strony internetowe dla kancelarii adwokackich",
    "strony internetowe dla kancelarii radcowskich",
    "strony internetowe dla kancelarii notarialnych",
    "strony internetowe dla kancelarii podatkowych",
    "strony internetowe dla kancelarii windykacyjnych",
    "strony internetowe dla kancelarii odszkodowawczych",
    "strony internetowe dla kancelarii rodzinnych",
    "strony internetowe dla kancelarii spadkowych",
    "strony internetowe dla kancelarii cywilnych",
    "strony internetowe dla kancelarii karnej",
    "strony internetowe dla kancelarii administracyjnej",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: "Kancelaria Web",
    title: "Strony internetowe dla kancelarii prawnych",
    description:
      "Profesjonalna strona, która buduje zaufanie i jest zgodna z zasadami etyki zawodowej. Zamów bezpłatną wycenę.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strony internetowe dla kancelarii prawnych",
    description:
      "Profesjonalna strona, która buduje zaufanie i jest zgodna z zasadami etyki zawodowej. Zamów bezpłatną wycenę.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteUrl}/#organizacja`,
  name: siteName,
  url: siteUrl,
  email: contact.email,
  telephone: contact.phone,
  description: "Projektowanie stron internetowych dla adwokatów, radców prawnych i kancelarii.",
  areaServed: { "@type": "Country", name: "Polska" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Ułańska 66",
    postalCode: "43-143",
    addressLocality: "Lędziny",
    addressCountry: "PL",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <head>
        {/* Without JavaScript, scroll-reveal content must still be visible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#tresc"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-4 focus:py-2 focus:text-background"
        >
          Przejdź do treści
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <MotionProvider>
          <SiteHeader />
          <main id="tresc" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
