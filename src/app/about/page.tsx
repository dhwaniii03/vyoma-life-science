import HeroSection from "@/components/About/HeroSection";
import MakesUsDifferent from "@/components/About/MakesUsDifferent";
import QuoteSection from "@/components/About/QuoteSection";
import ResearchEvolution from "@/components/About/ResearchEvolution";
import VisionSection from "@/components/About/VisionSection";
import AboutSection from "@/components/common/AboutSection";
import ContactSection from "@/components/home/ContactSection";
import ProductsSection from "@/components/home/ProductsSection";
import AOSProvider from "@/components/common/AOSProvider";
import VideoPlayer from "@/components/productDetail/VideoPlayer";
import { allVideos } from "@/lib/videoData";
import ResearchInnovation from "@/components/About/ResearchInnovation";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Vyoma Bio Solutions — our philosophy, vision, and commitment to developing plant-extract-based alternatives for sustainable agriculture and healthcare.",
  openGraph: {
    title: "About Us | Vyoma Bio Solutions",
    description:
      "Learn about Vyoma Bio Solutions — our philosophy, vision, and commitment to developing plant-extract-based alternatives for sustainable agriculture and healthcare.",
    url: "https://vyoma-bio-solutions-private-limited.vercel.app/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Vyoma Bio Solutions",
    description:
      "Learn about Vyoma Bio Solutions — our philosophy, vision, and commitment to developing plant-extract-based alternatives for sustainable agriculture and healthcare.",
  },
};


export default function AboutPage() {
  return (
    <AOSProvider>
      <div>
        <HeroSection />
        <AboutSection
          id="about-section"
          tag="Who We Are"
          title={<>Our Vision & Philosophy</>}
          paragraphs={[
            "Vyoma Bio Solutions Private Limited was established on the fundamental belief that chemicals in direct contactwith humans, animals, and soil should not compromise biological immunity or degrade the environment. We are dedicated to developing plant-extract-based alternatives to conventional chemicals for use in agriculture, daily-use hygiene, and healthcare products.",
            // "Our approach puts farmers and soil at the center of innovation. We believe that agriculture should not compromise the health of the land or the people who nurture it. That is why our products are designed not only to protect crops but also to strengthen the plant's internal immunity, restore soil biology, reduce external input dependency, and ensure safe food production for consumers.",
          ]}
          buttonText="Learn About Our Journey"
          showButton={false}
        />
        {/* <LogosSection /> */}
        <VideoPlayer
          videos={allVideos}
          productName="Vyoma Bio Solutions Private Limited"
        />
        <VisionSection />
        <ResearchInnovation />
        <ResearchEvolution />
        <MakesUsDifferent />
        <ProductsSection />
        <QuoteSection />
        <ContactSection />
      </div>
    </AOSProvider>
  );
}
