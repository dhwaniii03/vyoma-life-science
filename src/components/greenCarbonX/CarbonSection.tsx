import EsgMetricSection from "./EsgMetricSection";

const metrics = [
  { value: "10–25%", label: "Increase in Plant Biomass" },
  { value: "15–35%", label: "Increase in Root Development" },
  { value: "0.3–1.5T", label: "CO₂ Sequestered / Hectare / Year" },
  { value: "0.2–0.5%", label: "Increase in Soil Organic Carbon" },
  { value: "Up to 20%", label: "Reduction in Farm Carbon Footprint" },
];

const esgPoints = [
  "Supports Scope 3 emission reduction",
  "Enables regenerative agriculture certification",
  "Supports carbon credit program participation",
];

export default function CarbonSection() {
  return (
    <EsgMetricSection
      id="carbon"
      sectionLabel="Carbon Sequestration Impact"
      title="Turning Farms Into Carbon Sinks"
      description="Agriculture has the potential to become a carbon sink. Vyoma Green CarbonX strengthens natural carbon cycling through enhanced root systems and soil microbial activity."
      metricsTitle="Measurable Carbon Benefits"
      metrics={metrics}
      esgPanelTitle="ESG Alignment"
      esgPoints={esgPoints}
      esgNote="Enhanced root systems and soil microbial activity drive measurable carbon improvements across all crop types."
      layout="metrics-left"
    />
  );
}
