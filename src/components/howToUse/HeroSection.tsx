"use client";

import Image from "next/image";

const HeroSection = () => {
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
              How to Use Our Products
            </h1>

            {/* Description */}
            <p
              data-aos="fade-up"
              className="text-white/90 text-xl mb-5 max-w-[785px]"
            >
              Simple instructions for farmers, field teams, and agronomists to
              use Vyoma products correctly for maximum results.
            </p>
          </div>
          <div className="flex flex-wrap gap-[30px] mb-[30px]">
            <div data-aos="fade-up" className="flex items-center gap-[5px]">
              <Image
                src="/correct.png"
                alt="Supported application method"
                width={18}
                height={18}
              />
              <p className="text-sm text-white leading-[140%] font-medium">
                Foliar Spray
              </p>
            </div>

            <div data-aos="fade-up" className="flex items-center gap-[5px]">
              <Image
                src="/correct.png"
                alt="Supported application method"
                width={18}
                height={18}
              />
              <p className="text-sm text-white leading-[140%] font-medium">
                Drenching
              </p>
            </div>

            <div data-aos="fade-up" className="flex items-center gap-[5px]">
              <Image
                src="/correct.png"
                alt="Supported application method"
                width={18}
                height={18}
              />
              <p className="text-sm text-white leading-[140%] font-medium">
                Drip Irrigation
              </p>
            </div>
          </div>
          <div className="w-full flex flex-wrap gap-4 justify-between">
            <div data-aos="fade-up" className="flex gap-4">
              <a href="#video-player">
                <button className="px-6 py-3 bg-[#EABE0D] hover:bg-[#c9a412] text-white font-medium transition-all duration-300 hover:scale-[1.02]">
                  Watch Demo Video
                </button>
              </a>
            </div>

            <button
              data-aos="fade-up"
              onClick={() => {
                const aboutSection = document.getElementById("about-section");
                if (aboutSection) {
                  aboutSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="flex gap-2 items-end text-white text-xl font-normal cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src="/mouse.png"
                alt="Scroll to explore how to use Vyoma Life Science products"
                width={24}
                height={24}
              />
              <span>Explore More</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
