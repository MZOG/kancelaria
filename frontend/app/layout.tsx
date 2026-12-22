import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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
  metadataBase: new URL("https://kancelariaweb.pl"),
  title: {
    template: "%s | Kancelaria Web",
    default: "Kancelaria Web - strony internetowe dla kancelarii prawnych",
  },
  description:
    "Projektuję nowoczesne strony internetowe dla kancelarii, adwokatów i radców prawnych. Szybkie, zgodne z zasadami etyki zawodowej i zaoptymalizowane pod SEO lokalne. Zamów bezpłatną wycenę.",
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
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kancelaria Web - strony internetowe dla kancelarii prawnych, adwokatów i radców prawnych",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Strony internetowe dla kancelarii prawnych",
    description:
      "Profesjonalna strona, która buduje zaufanie i jest zgodna z zasadami etyki zawodowej. Zamów bezpłatną wycenę.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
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
        <MotionProvider>
          <SiteHeader />
          <main id="tresc" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
