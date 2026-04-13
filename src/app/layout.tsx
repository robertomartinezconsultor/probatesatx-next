import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import "./globals.css";

// Google: max 2 families, max 4 weights total
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "600", "700"], // Airbnb: regular + semibold + bold only
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "600"], // Airbnb: 90% regular, 10% semibold. No 300/500/700
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://probatesatx.com"),
  title: {
    default: "ProbatesATX | Affordable Probate Attorney in San Antonio, TX",
    template: "%s | ProbatesATX",
  },
  description:
    "San Antonio's trusted probate attorney. Flat-fee uncontested probate from $2,500. Muniment of title, independent administration, small estate affidavits, and estate planning. Bilingual service. Free consultation.",
  keywords: [
    "probate attorney San Antonio",
    "probate lawyer Texas",
    "uncontested probate",
    "muniment of title",
    "independent administration",
    "small estate affidavit",
    "estate planning San Antonio",
    "affordable probate",
    "Bexar County probate court",
  ],
  authors: [{ name: "ProbatesATX" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_US",
    siteName: "ProbatesATX",
    images: [{ url: "/img/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    languages: {
      en: "/",
      es: "/es",
    },
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-text antialiased">
        <SchemaMarkup
          type="organization"
          data={{
            name: "ProbatesATX",
            url: "https://probatesatx.com",
            telephone: "+1-210-555-0123",
            email: "info@probatesatx.com",
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingContact />
      </body>
      {/* Replace with your GA4 measurement ID */}
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </html>
  );
}
