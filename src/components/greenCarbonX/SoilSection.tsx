import Image from "next/image";
import EsgMetricSection from "./EsgMetricSection";

const soilMetrics = [
  { value: "20–30%", label: "Improvement in Soil Aggregation" },
  { value: "15–40%", label: "Increase in Beneficial Microbial Biomass" },
  { value: "10–20%", label: "Improvement in Nutrient Use Efficiency" },
  { value: "15–25%", label: "Improvement in Soil Water Retention" },
  { value: "15–30%", label: "Reduction in Fertilizer Requirement" },
];

const longTermBenefits = [
  "Improved crop resilience",
  "Reduced soil degradation",
  "Enhanced nutrient cycling",
  "Increased long-term soil productivity",
];

export default function SoilSection() {
  return (
    <div className="relative w-full ">
      <div className="absolute inset-0">
        <Image
          className="object-contain hidden lg:block absolute bottom-0 left-0 w-auto max-h-[600px]"
          src="/wheat.png"
          alt="Healthy soil and wheat crop representation"
          width={450}
          height={450}
        />
        <Image
          className="object-contain hidden lg:block absolute bottom-0 right-0 w-auto h-auto"
          src="/wheat-flip.png"
          alt="Healthy soil and wheat crop representation right"
          width={450}
          height={450}
        />
      </div>

      <EsgMetricSection
        id="soil"
        sectionLabel="Soil Conditioning & Regeneration"
        title="Soil Conditioning & Regeneration"
        description="Healthy soil is the foundation of sustainable agriculture. Vyoma Green CarbonX improves soil physical, chemical, and biological properties."
        metricsTitle="Soil Health Improvements"
        metrics={soilMetrics}
        esgPanelTitle="Long-Term Benefits"
        esgPoints={longTermBenefits}
        esgNote="Results compound over 3–5 seasons of consistent application, delivering progressively greater soil health improvements."
        layout="metrics-right"
        bgColor="bg-[#F6F7F1]"
      />
    </div>
  );
}
