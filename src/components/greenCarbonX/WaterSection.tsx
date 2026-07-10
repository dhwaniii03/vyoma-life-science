import EsgMetricSection from "./EsgMetricSection";

const waterData = [
  { value: "10–25%", label: "Reduction in Nitrate Leaching" },
  { value: "15–30%", label: "Improvement in Nitrogen Use Efficiency" },
  { value: "15–25%", label: "Reduction in Soil Erosion" },
  { value: "15–25%", label: "Improvement in Water Holding Capacity" },
  { value: "10–20%", label: "Reduction in Irrigation Requirement" },
];

const envOutcomes = [
  "Lower agricultural runoff into rivers and lakes",
  "Reduced eutrophication risk (algae blooms)",
  "Improved groundwater quality",
  "Lower sediment flow into water bodies",
];

export default function WaterSection() {
  return (
    <EsgMetricSection
      id="water"
      sectionLabel="Water Body Protection & Watershed Impact"
      title="Protecting Watersheds & Clean Water"
      description="Excess fertilizers and poor soil health contribute to water pollution. Vyoma Green CarbonX supports watershed protection through improved nutrient retention and soil stability."
      metricsTitle="Water Protection Data"
      metrics={waterData}
      esgPanelTitle="Environmental Protection Outcomes"
      esgPoints={envOutcomes}
      esgNote="Enhanced root systems and soil microbial activity drive measurable carbon improvements across all crop types."
      layout="metrics-left"
    />
  );
}
