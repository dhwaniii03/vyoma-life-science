import Image from "next/image";
import ScrollButton from "../common/ScrollButton";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/contact-hero.webp')",
        }}
      >
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen top-16">
        <div className="w-full max-w-[1512px] mx-auto px-6 md:px-12 lg:px-24 py-20">
          <div data-aos="fade-up" className="max-w-[821px]">
            {/* Main Heading */}
            <h1 className="text-4xl lg:text-7xl lg:leading-[80px] font-normal text-white mb-6 lg:tracking-[-4px]">
              Get in Touch with
              <br />
              Vyoma Bio Solutions Private Limited
            </h1>

            {/* Description */}
            <p
              data-aos="fade-up"
              className="text-white/90 text-xl mb-5 max-w-[785px]"
            >
              We&apos;re here to guide you with crop solutions, product support,
              and sustainable farming practices.
            </p>
          </div>
          <div
            data-aos="fade-up"
            className="flex flex-wrap  gap-4 justify-between"
          >
            <div className="flex flex-wrap gap-[30px]">
              <div className="flex items-center gap-[5px]">
                <Image
                  src="/correct.png"
                  alt="correct"
                  width={18}
                  height={18}
                />
                <p className="text-sm text-white leading-[140%] font-medium">
                  Farmer speaking on phone in field
                </p>
              </div>

              <div className="flex items-center gap-[5px]">
                <Image
                  src="/correct.png"
                  alt="correct"
                  width={18}
                  height={18}
                />
                <p className="text-sm text-white leading-[140%] font-medium">
                  Nature + green blended background
                </p>
              </div>

              <div className="flex items-center gap-[5px]">
                <Image
                  src="/correct.png"
                  alt="correct"
                  width={18}
                  height={18}
                />
                <p className="text-sm text-white leading-[140%] font-medium">
                  Product bottles subtly overlayed
                </p>
              </div>
            </div>

            <div>
              <ScrollButton
                targetId="about-section"
                label="Explore More"
                imageAlt="explore more"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
