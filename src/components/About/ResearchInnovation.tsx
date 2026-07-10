import ImageContentSection from "../common/ImageContentSection";

const ResearchInnovation = () => {
  const contentItems = [
    {
      icon: "/research.png",
      title: "Synergistic Development",
      description:
        "We bridge traditional indigenous knowledge systems with modern extraction and delivery technologies to create sustainable agri-input solutions.",
    },
    {
      icon: "/Frame.png",
      title: "Precision Manufacturing",
      description:
        "Our products are manufactured under hygienic, controlled conditions using standardized, high-quality herbal extracts and advanced processing techniques.",
    },
    {
      icon: "/recycle.png",
      title: "Adaptive Solutions",
      description:
        "By utilizing modern extraction technology, we develop unique alternatives that address emerging pests and diseases as they evolve in the field.",
    },
  ];
  return (
    <ImageContentSection
      sectionLabel="Cutting-Edge Research & Scientifically Validated Innovation"
      title="Research, Innovation & Manufacturing"
      image="/farmer2.webp"
      imageAlt="Research Innovation and Manufacturing"
      contentItems={contentItems}
      imagePosition="right"
      imageClasses="h-full min-h-[922px] w-full object-cover"
    />
  );
};

export default ResearchInnovation;
