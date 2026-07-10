import Image from "next/image";
import Link from "next/link";
import ScrollButton from "../common/ScrollButton";

const GreenCarbonXHero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/how-to-use.webp')",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen top-16">
        <div className="w-full max-w-[1512px] mx-auto px-6 md:px-12 lg:px-24 py-20">
          <div className="max-w-[821px]">
            {/* Main Heading */}
            <h1
              data-aos="fade-up"
              className="text-5xl lg:text-7xl lg:leading-[80px] font-normal text-white mb-6 lg:tracking-[-4px]"
            >
              Vyoma Green CarbonX
            </h1>

            {/* Description */}
            <p
              data-aos="fade-up"
              className="text-white/90 text-xl mb-5 max-w-[785px]"
            >
              Fully integrated ESG positioning — combining carbon sequestration,
              soil conditioning, water protection, and environmental impact.
            </p>
          </div>

          {/* ESG Pillars */}
          <div className="flex flex-wrap gap-[30px] mb-[30px]">
            {[
              "Carbon Sequestration",
              "Soil Conditioning",
              "Water Protection",
              "Environmental Impact",
            ].map((item) => (
              <div
                key={item}
                data-aos="fade-up"
                className="flex items-center gap-[5px]"
              >
                <div className="relative w-[18px] h-[18px]">
                  <Image
                    src="/correct.png"
                    alt="Green CarbonX ESG Pillar Supported"
                    fill
                    sizes="18px"
                    className="object-contain"
                  />
                </div>
                <p className="text-sm text-white leading-[140%] font-medium">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <div className="w-full flex flex-wrap gap-4 justify-between">
            <div data-aos="fade-up" className="flex gap-4">
              <Link href="/contact-us">
                <button className="px-6 py-3 bg-[#EABE0D] hover:bg-[#c9a412] text-white font-medium transition-all duration-300 hover:scale-[1.02]">
                  Talk to Our Expert
                </button>
              </Link>
            </div>

            <ScrollButton
              targetId="carbon"
              label="Explore More"
              imageAlt="Scroll to explore Vyoma Green CarbonX benefits"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GreenCarbonXHero;
