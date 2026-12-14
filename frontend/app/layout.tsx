import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
