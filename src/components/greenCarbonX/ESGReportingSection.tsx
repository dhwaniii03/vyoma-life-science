import ImageContentSection from "@/components/common/ImageContentSection";

const corporateReporting = [
  "Scope 3 emission reductions",
  "Sustainable supply chain initiatives",
  "Regenerative sourcing commitments",
  "CSR-based watershed development programs",
];

export default function ESGReportingSection() {
  return (
    <ImageContentSection
      sectionLabel="ESG & Corporate Reporting"
      title="Vyoma Green CarbonX Supports"
      subtitle="Align your agricultural supply chain with global ESG frameworks and corporate sustainability commitments."
      image="/farming1.webp"
      imageAlt="Corporate ESG reporting in agriculture"
      imagePosition="right"
      bgColor="bg-[#F9F8F4]"
      contentItems={corporateReporting.map((r, i) => ({
        icon: String(i + 1),
        iconBgColor: "w-[60px] h-[60px] bg-[#EABE0D]",
        title: "",
        description: r,
      }))}
    />
  );
}
