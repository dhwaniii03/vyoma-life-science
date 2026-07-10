import ImageContentSection from "@/components/common/ImageContentSection";

const combinedBenefits = [
  "Up to 1.5 tons CO₂ sequestered annually per hectare",
  "Up to 30% reduction in synthetic fertilizer dependency",
  "Up to 20% reduction in irrigation demand",
  "Significant improvement in soil organic carbon over 3–5 years",
];

export default function CombinedBenefitSection() {
  return (
    <ImageContentSection
      sectionLabel="Combined Environmental Benefit"
      title="Measurable Impact Per Hectare"
      subtitle="Every hectare treated with Vyoma Green CarbonX delivers compounding environmental returns across climate, soil, and water systems."
      image="/farming2.webp"
      imageAlt="Farmer demonstrating environmental impact"
      imagePosition="left"
      bgColor="bg-white"
      contentItems={combinedBenefits.map((b, i) => ({
        icon: String(i + 1),
        iconBgColor: "w-[60px] h-[60px] bg-[#EABE0D]",
        title: "",
        description: b,
      }))}
    />
  );
}
