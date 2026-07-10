import ImageContentSection from "../common/ImageContentSection";
import TestimonialSlider from "./TestimonialSlider";

const InnovationSection = () => {
  const contentItems = [
    {
      icon: "/research.png",
      title: "Continuous Research",
      description:
        "We constantly improve and refine formulations using updated agricultural research, extensive crop trials, and continuous farmer feedback from real field conditions.",
      iconBgColor: "bg-[#FDB714] p-[15px]",
    },
    {
      icon: "/bulb.png",
      title: "Innovation-Driven",
      description:
        "Our R&D team actively tracks new diseases, pests, and farm stress patterns, creating customized Botanical Extracts remedies for emerging agricultural challenges effectively.",
      iconBgColor: "bg-[#FDB714] p-[15px]",
    },
    {
      icon: "/tube.png",
      title: "Science-Backed Solutions",
      description:
        "Every product undergoes scientific validation, combining Ayurvedic knowledge with modern agricultural science to ensure reliable, consistent, and high-performance results across crops.",
      iconBgColor: "bg-[#FDB714] p-[15px]",
    },
    {
      icon: "/leaf2.png",
      title: "Standing Unique",
      description:
        "We specialize in custom, problem-specific Botanical Extracts solutions that support sustainable farming, reduce chemical dependency, and deliver long-term ecological safety benefits.",
      iconBgColor: "bg-[#FDB714] p-[15px]",
    },
  ];

  return (
    <section className="bg-white">
      <ImageContentSection
        sectionLabel="Botanical Extracts Innovation Lab"
        title="Innovation & Sustainability"
        subtitle="We combine Ayurvedic wisdom with modern research to create science-backed Botanical Extracts crop protection solutions that are safe, effective, and future-ready."
        image="/farmer3.webp"
        imageAlt="Farmer experiencing innovative crop protection from Vyoma Life Science"
        contentItems={contentItems}
        imagePosition="left"
        bgColor=""
        containerClasses="max-w-[1512px] mx-auto px-6 lg:px-24 py-14 lg:py-[110px] gap-[50px]"
        imageClasses="h-full lg:max-h-[922px] w-full lg:max-w-[621px] object-cover"
      />

      <TestimonialSlider />
    </section>
  );
};

export default InnovationSection;
