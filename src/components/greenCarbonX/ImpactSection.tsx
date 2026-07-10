import Image from "next/image";

const esgPillars = [
  {
    icon: "/world.png",
    pillar: "Climate",
    impact:
      "Increased carbon sequestration and reduced farm-level greenhouse gas emissions through enhanced root biomass and soil organic matter.",
  },
  {
    icon: "/leaf2.png",
    pillar: "Soil",
    impact:
      "Regeneration of degraded soils through improved microbial activity, soil aggregation, and nutrient retention over multiple seasons.",
  },
  {
    icon: "/drop.png",
    pillar: "Water",
    impact:
      "Reduced runoff and improved water retention — lowering nitrate leaching and agricultural chemical flow into water bodies.",
  },
  {
    icon: "/leaf.png",
    pillar: "Biodiversity",
    impact:
      "Enhanced soil microbial diversity and healthier root ecosystems supporting long-term land productivity and resilience.",
  },
  {
    icon: "/recycle.png",
    pillar: "Resource Efficiency",
    impact:
      "Reduced fertilizer and water use through improved nutrient use efficiency and soil water holding capacity.",
  },
];

export default function ImpactSection() {
  return (
    <section className="bg-[#F6F7F1] relative overflow-hidden">
      <div className="flex flex-col xl:flex-row max-w-[1512px] mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-16 lg:py-[110px] gap-8 md:gap-10 lg:gap-[50px]">
        {/* Background wheat image */}
        <div className="absolute inset-0">
          <Image
            src="/wheat.png"
            alt="Representation of sustainable agriculture for Green CarbonX"
            width={450}
            height={450}
            className="object-contain hidden lg:block absolute bottom-0 left-0 w-auto max-h-[600px]"
          />
        </div>

        {/* Left — header */}
        <div className="flex flex-col min-w-[350px]">
          <div className="font-semibold text-sm text-[#0A0A0AB2]">
            Integrated Environmental Impact
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[56px] leading-tight md:leading-snug lg:leading-[65px] text-[#0A0A0A]">
            Measurable Value Across{" "}
            <span className="text-[#1F4E3D]">ESG Pillars</span>
          </h2>
        </div>

        {/* Right — 3-col card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-x-[31px] lg:gap-y-0 w-full">
          {esgPillars.map((item, index) => (
            <div
              key={item.pillar}
              data-aos="fade-up"
              className={`flex flex-col bg-white p-6 md:p-[30px]  h-fit${
                index % 3 === 1 ? " lg:mt-20" : ""
              }`}
            >
              <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
                <div className="relative w-10 h-10">
                  <Image
                    src={item.icon}
                    alt={`Vyoma Green CarbonX ${item.pillar} impact icon`}
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="font-semibold text-base mb-[5px]">
                {item.pillar}
              </div>
              <div className="text-sm text-[#0A0A0A] font-normal">
                {item.impact}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
