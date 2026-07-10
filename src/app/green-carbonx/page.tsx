import GreenCarbonXHero from "@/components/greenCarbonX/Hero";
import CarbonSection from "@/components/greenCarbonX/CarbonSection";
import SoilSection from "@/components/greenCarbonX/SoilSection";
import WaterSection from "@/components/greenCarbonX/WaterSection";
import ImpactSection from "@/components/greenCarbonX/ImpactSection";
import CombinedBenefitSection from "@/components/greenCarbonX/CombinedBenefitSection";
import ESGReportingSection from "@/components/greenCarbonX/ESGReportingSection";
import SDGSection from "@/components/greenCarbonX/SDGSection";
import StrategicAdvantageSection from "@/components/greenCarbonX/StrategicAdvantageSection";
import CarbonXCTA from "@/components/greenCarbonX/CarbonXCTA";
import ContactSection from "@/components/home/ContactSection";
import AOSProvider from "@/components/common/AOSProvider";
import AboutSection from "@/components/common/AboutSection";

export const metadata = {
  title: "Vyoma Green CarbonX | ESG · Carbon · Soil · Water",
  description:
    "Vyoma Green CarbonX is a regenerative agricultural ESG solution combining carbon sequestration, soil conditioning, and water protection.",
};

export default function GreenCarbonXPage() {
  return (
    <AOSProvider>
      <div>
        <GreenCarbonXHero />
        <AboutSection
          id="about-section"
          tag="Integrated Carbon, Soil & Water ESG Solution"
          title={<>Vyoma Green CarbonX </>}
          paragraphs={[
            "Vyoma Green CarbonX is a regenerative agricultural solution designed to improve soil health, enhance carbon sequestration, and protect water ecosystems — aligning farms with modern ESG and climate goals.",
            // "Our approach puts farmers and soil at the center of innovation. We believe that agriculture should not compromise the health of the land or the people who nurture it. That is why our products are designed not only to protect crops but also to strengthen the plant's internal immunity, restore soil biology, reduce external input dependency, and ensure safe food production for consumers.",
          ]}
          buttonText="Learn About Our Journey"
          showButton={false}
        />
        <CarbonSection />
        <SoilSection />
        <WaterSection />
        <ImpactSection />
        <CombinedBenefitSection />
        <ESGReportingSection />
        <SDGSection />
        <CarbonXCTA />
        <StrategicAdvantageSection />
        <ContactSection />
      </div>
    </AOSProvider>
  );
}
