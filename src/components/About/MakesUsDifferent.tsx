import ImageContentSection from "../common/ImageContentSection";

const MakesUsDifferent = () => {
  const contentItems = [
    {
      icon: "/research.png",
      title: "Field Testing",
      description:
        "Formulations are evaluated through multi-location field trials across diverse agro-climatic zones.",
    },
    {
      icon: "/Frame.png",
      title: "Continuous Re-validation",
      description:
        "We perform ongoing assessments to ensure consistent performance and prevent the development of pest resistance.",
    },
    {
      icon: "/recycle.png",
      title: "Optimized Outcomes",
      description:
        "Our designs focus on enhancing plant physiological health and improving crop yields while minimizing environmental impact and chemical residue loads.",
    },
  ];
  return (
    <ImageContentSection
      sectionLabel="Consistent Efficacy and Safety for All Vyoma Products"
      title="Validation and Performance Standards"
      image="/makesUsDifferent.webp"
      imageAlt="Makes us different"
      contentItems={contentItems}
      imagePosition="right"
      imageClasses="h-full min-h-[922px] w-full object-cover"
    />
  );
};

export default MakesUsDifferent;
