import Image from "next/image";

const advantageItems = [
  {
    icon: "1",
    title: "Carbon Credit Aggregators",
    description:
      "Position Vyoma Green CarbonX as a verified carbon sequestration input, enabling farmers to participate in carbon credit programs through measurable CO₂ drawdown per hectare.",
  },
  {
    icon: "2",
    title: "CSR Watershed Projects",
    description:
      "Partner with corporate CSR initiatives targeting watershed restoration and clean water access, backed by field data on nitrate leaching and runoff reduction.",
  },
  {
    icon: "3",
    title: "Food Companies with ESG Commitments",
    description:
      "Support food and agri-commodity companies in meeting Scope 3 emission targets and regenerative sourcing commitments across their supply chains.",
  },
  {
    icon: "4",
    title: "Regenerative Agriculture Programs",
    description:
      "Integrate with certification bodies and regenerative farming programs that require measurable soil health, biodiversity, and carbon improvement metrics.",
  },
  {
    icon: "5",
    title: "Government Sustainability Schemes",
    description:
      "Align with national and state-level schemes promoting climate-smart agriculture, SDG compliance, and reduced chemical input farming.",
  },
];

export default function StrategicAdvantageSection() {
  return (
    <section className="bg-[#F9F8F4]">
      <div className="relative max-w-[1512px] mx-auto">
        {/* Decorative bg image */}
        <div className="absolute bottom-0 left-0 hidden lg:block w-[470px] h-[690px]">
          <Image
            src="/wheat-last.png"
            alt=""
            fill
            sizes="470px"
            className="object-contain"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 justify-between px-6 md:px-12 lg:px-24 py-12 md:py-16 lg:py-[110px] gap-10 lg:gap-0">
          {/* Left — title block */}
          <div className="max-w-full lg:max-w-[480px]">
            {/* <p className="text-[#1F4E3D] text-sm font-semibold tracking-widest uppercase leading-[150%] mb-4">
              Strategic Advantage for Vyoma
            </p> */}
            <div className="text-[#0A0A0A] text-[22px] md:text-4xl lg:text-[56px] font-normal leading-tight md:leading-snug lg:leading-[65px] lg:tracking-[-4px] mb-[10px]">
              Strategic Advantage for Vyoma
            </div>
            <div className="text-[#0A0A0A]/70 text-lg font-normal leading-[150%]">
              This integrated positioning allows you to approach:
            </div>
          </div>

          {/* Right — items list */}
          <div className="flex flex-col gap-6 md:gap-[30px] max-w-full lg:max-w-[650px] w-full">
            {advantageItems.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4"
                data-aos="fade-up"
              >
                {/* Numbered circle icon */}
                <div className="w-[60px] h-[60px] rounded-full bg-[#EABE0D] flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-lg">
                    {item.icon}
                  </span>
                </div>
                <div className="mt-[11px]">
                  <h3 className="text-lg md:text-xl lg:text-[23px] font-medium leading-6 md:leading-7 text-[#0A0A0A] mb-2 md:mb-[11px]">
                    {item.title}
                  </h3>
                  {/* <p className="text-base md:text-lg font-normal text-[#0A0A0A]/80 leading-[150%]">
                    {item.description}
                  </p> */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
