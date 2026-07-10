import QuoteSection from "@/components/common/QuoteSection";

export default function CarbonXCTA() {
  return (
    <>
      {/* Positioning Statement — reuses common QuoteSection with bg image */}
      <QuoteSection
        backgroundImage="/farmer2.webp"
        subtitle="Ready to Make Your Farm Climate Positive?"
        heading="Vyoma Green CarbonX transforms farms into climate-positive, water-smart, soil-regenerative ecosystems."
        primaryButtonText="Talk to Our Expert"
        secondaryButtonText="View All Products"
        primaryButtonLink="/contact-us"
        secondaryButtonLink="/product"
      />

      {/* Compliance + CTA */}
      <section className="py-16 md:py-24 bg-[#F9F8F4] px-6 md:px-12 lg:px-24">
        <div className="max-w-[1512px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white p-8 md:p-10">
              <h3 className="text-2xl md:text-3xl font-bold text-[#0A0A0A] mt-3 mb-4">
                Positioning Statement for Website
              </h3>
              <div className="">
                <p className="text-[#0A0A0A]/70 leading-relaxed">
                  Vyoma Green CarbonX transforms farms into climate-positive,
                  water-smart, soil-regenerative ecosystems. By integrating
                  carbon sequestration, soil conditioning, and water
                  conservation, we enable agriculture to become a solution to
                  climate change rather than a contributor.
                </p>
              </div>
            </div>
            <div className="bg-[#1F4E3D] p-8 md:p-10 text-white">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Compliance Note
              </h3>
              <p className="text-white/80 mb-8">
                Environmental performance may vary based on crop type, soil
                conditions, climate, and agronomic practices. Data ranges are
                based on aggregated field studies and global biostimulant
                research.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
