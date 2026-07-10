import ContactSection from "@/components/home/ContactSection";
import StatsSection from "@/components/home/StatsSection";
import ProductHeroSection from "@/components/products/ProductHeroSection";
import ProductsDisplay from "@/components/products/ProductsDisplay";
import ProductsDistributorSection from "@/components/products/ProductsDistributorSection";
import AOSProvider from "@/components/common/AOSProvider";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Vyoma Bio Solutions' range of plant-extract-based bio-pesticides, fungicides, and growth promoters for sustainable, residue-free crop production.",
  openGraph: {
    title: "Products | Vyoma Bio Solutions",
    description:
      "Explore Vyoma Bio Solutions' range of plant-extract-based bio-pesticides, fungicides, and growth promoters for sustainable, residue-free crop production.",
    url: "https://vyoma-bio-solutions-private-limited.vercel.app/product",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Products | Vyoma Bio Solutions",
    description:
      "Explore Vyoma Bio Solutions' range of plant-extract-based bio-pesticides, fungicides, and growth promoters for sustainable, residue-free crop production.",
  },
};


const Products = () => {
  return (
    <AOSProvider>
      <div className="relative">
        <ProductHeroSection />

        {/* Content container */}
        <div className="relative">
          {/* Sticky distributor section */}
          <div className="md:absolute mx-auto w-full md:top-0 md:-translate-y-1/2 z-20 md:px-24 px-6 max-md:py-6">
            <ProductsDistributorSection />
          </div>

          {/* Rest of the content */}
          <div className="relative z-10">
            <ProductsDisplay />
            <StatsSection />
            <ContactSection />
          </div>
        </div>
      </div>
    </AOSProvider>
  );
};

export default Products;
