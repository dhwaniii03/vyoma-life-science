import Navbar from "@/components/Navbar";
import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import { Instrument_Sans } from "next/font/google";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Vyoma Life Science",
    default: "Vyoma Life Science",
  },
  description:
    "Leading the way in bio sciences with strategic advantage, global impact, and sustainable solutions.",
  openGraph: {
    title: {
      template: "%s | Vyoma Bio Solutions",
      default: "Vyoma Life Science",
    },
    description:
      "Leading the way in bio sciences with strategic advantage, global impact, and sustainable solutions.",
    type: "website",
    siteName: "Vyoma Bio Solutions",
  },
  twitter: {
    card: "summary_large_image",
    title: {
      template: "%s | Vyoma Bio Solutions",
      default: "Vyoma Bio Solutions",
    },
    description:
      "Leading the way in bio sciences with strategic advantage, global impact, and sustainable solutions.",
  },
  verification: {
    google: "4Zbbh_dq1A44h80Fr1DhHjuhQj0G2i-7hbmzBhlWOf8",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Vyoma Bio Solutions Private Limited",
              url: "https://vyoma-bio-solutions-private-limited.vercel.app/",
              logo: "https://vyoma-bio-solutions-private-limited.vercel.app/logo.png",
            }),
          }}
        />
      </head>
      <body className={instrumentSans.className} suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
