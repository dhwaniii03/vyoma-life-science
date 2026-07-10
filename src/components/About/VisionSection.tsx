import ImageContentSection from "../common/ImageContentSection";

const VisionSection = () => {
  const contentItems = [
    {
      icon: "/recycle.png",
      title: "Soil Depletion:",
      description:
        " India loses approximately 5.334 million tonnes of soil annually due to erosion",
    },
    {
      icon: (
        <svg
          className="w-[30px] h-[30px] text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
      title: "Chemical Impact:",
      description:
        "This degradation is largely attributed to years of excessive and indiscriminate use of chemical fertilizers and pesticides.",
    },
    {
      icon: "/plant.png",
      title: "Systemic Risk:",
      description:
        "Beyond soil degradation, this crisis negatively impacts water quality, land fertility, and the broader agricultural ecosystem.",
    },
    // {
    //   icon: "/heart.png",
    //   title: "Standing Unique",
    //   description:
    //     "Farmers, peers, animals, and people deserve safety: our products are designed to sustain life, not to disrupt it.",
    // },
  ];

  return (
    <ImageContentSection
      sectionLabel="Our Vision"
      title="The Environmental Mandate"
      subtitle="The urgency of our mission is underscored by the current state of Indian agriculture:"
      image="/farming-lady.webp"
      imageAlt="Farmer in field"
      contentItems={contentItems}
      imagePosition="left"
      containerClasses="max-w-[1512px] mx-auto px-6 md:px-24 py-[60px] md:py-[110px]"
    />
  );
};

export default VisionSection;
