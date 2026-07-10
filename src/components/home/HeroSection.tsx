import Link from "next/link";
import ScrollButton from "../common/ScrollButton";

const HeroSection = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        {/* Background Video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="/heroVideo.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center min-h-screen top-16">
        <div className="w-full max-w-[1512px] mx-auto px-6 md:px-12 lg:px-24 py-20">
          <div className="max-w-[821px]">
            {/* Main Heading */}
            <h1
              className="text-5xl lg:text-7xl lg:leading-[80px] font-normal text-white mb-6 lg:tracking-[-4px]"
              data-aos="fade-up"
            >
              Botanical Extracts Crop Protection for
              <br />
              Sustainable Farming.
            </h1>

            {/* Description */}
            <p
              className="text-white/90 text-xl mb-8 max-w-[785px]"
              data-aos="fade-up"
            >
              Plant-extract based solutions that boost crop immunity, protect
              yields, and reduce dependency on harmful chemicals, safe for
              farmers, soil, and the environment.
            </p>
          </div>
          <div
            className="w-full flex flex-wrap gap-4 justify-between"
            data-aos="fade-up"
          >
            <div className="flex gap-4">
              <Link href="/product">
                <button className="px-6 py-3 bg-[#EABE0D] text-white font-medium transition-all duration-300 hover:bg-[#c9a412] hover:scale-[1.02]">
                  View Products
                </button>
              </Link>
              <Link href="/contact-us">
                <button className="px-6 py-3 bg-white text-black font-medium transition-all duration-300 hover:bg-gray-200 hover:scale-[1.02]">
                  Talk to Our Expert
                </button>
              </Link>
            </div>

            <ScrollButton
              targetId="about-section"
              label="Explore More"
              imageAlt="Scroll to explore Vyoma Life Science agricultural solutions"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
