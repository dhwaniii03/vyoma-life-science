import HeroSection from "@/components/common/HeroSection";
import VideoPlayer from "@/components/productDetail/VideoPlayer";
import { allVideos } from "@/lib/videoData";
import QuoteSection from "@/components/common/QuoteSection";
import Content from "@/components/FAQs/Content";

const page = () => {
  return (
    <div>
      <HeroSection
        backgroundImage="/faq-hero.webp"
        title={<>Frequently Asked &nbsp;Questions</>}
        description="Find answers to the most common questions about our products, usage, dosage, safety, and support. If you still need help, our team is one click away."
        showExploreMore={true}
        scrollTargetId="faq-content"
      />
      <div id="faq-content">
        <Content />
      </div>

      <QuoteSection
        backgroundImage="/about-hero.webp"
        subtitle="Ready to Recover Your Crop Naturally?"
        heading="Get dosage guidance or consultation based on your crop and region."
        primaryButtonText="Call / Whatsapp"
        secondaryButtonText="Download Brochure"
      />
      {/* <LogosSection /> */}
      <VideoPlayer
        videos={allVideos}
        productName="Vyoma Bio Solutions Private Limited"
      />
    </div>
  );
};

export default page;
