import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Stay updated with the latest news, innovations, and insights from Vyoma Bio Solutions — shaping the future of sustainable agriculture.",
  openGraph: {
    title: "Blog | Vyoma Bio Solutions",
    description:
      "Stay updated with the latest news, innovations, and insights from Vyoma Bio Solutions — shaping the future of sustainable agriculture.",
    url: "https://vyoma-bio-solutions-private-limited.vercel.app/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Vyoma Bio Solutions",
    description:
      "Stay updated with the latest news, innovations, and insights from Vyoma Bio Solutions — shaping the future of sustainable agriculture.",
  },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
