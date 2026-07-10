import FAQAccordion from "@/components/common/FAQAccordion";

const FAQSection = () => {
  const faqs = [
    {
      id: "01",
      question: "How often should these products be applied?",
      answer:
        "Most products can be applied every 10–12 days depending on crop stage and infection intensity. Preventive cycles give best results.",
    },
    {
      id: "02",
      question: "Can the products be used for all crops?",
      answer:
        "Yes, our products are formulated to be compatible with a wide range of crops including vegetables, fruits, grains, and plantation crops. Refer to the product label for specific crop recommendations and dosage.",
    },
    {
      id: "03",
      question: "How long before results are visible?",
      answer:
        "Dosage varies by product, crop type, and application method. Always follow the instructions on the product label. You can also consult our technical support team for personalized guidance based on your specific farming conditions.",
    },
    {
      id: "04",
      question: "Can I use it for preventive farming or only when damaged?",
      answer:
        "Absolutely. Our products work both as preventive and curative solutions. For best results, use them preventively before disease onset and continue applications as directed during active infections.",
    },
  ];

  return (
    <FAQAccordion
      faqs={faqs}
      sectionTitle="Frequently Asked Questions"
      subtitle="Soil faqs and answers"
      backgroundColor="bg-[#F6F7F1]"
      showDecorations={true}
    />
  );
};

export default FAQSection;
