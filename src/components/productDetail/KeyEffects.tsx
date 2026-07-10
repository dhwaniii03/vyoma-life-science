import Image from "next/image";
import { KeyEffect } from "@/lib/productData";

interface KeyEffectsProps {
  keyEffects: KeyEffect[];
}

const fieldObservations = [
  "Greener, healthier crops",
  "Stronger and deeper root systems",
  "Better flowering and fruit retention",
  "Increased yield and improved crop quality",
];

const KeyEffects = ({ keyEffects }: KeyEffectsProps) => {
  return (
    <section className="flex flex-col max-w-[1512px] mx-auto items-center px-6 md:px-12 lg:px-24 py-12 md:py-16 lg:py-[110px]">
      <div className="text-center mb-10 md:mb-12 lg:mb-[60px]">
        <p className="text-[#0A0A0AB2] text-base font-semibold leading-[150%]">
          {/* Key Effects */}
        </p>
        <div className="text-[#0A0A0A] font-normal text-3xl md:text-4xl lg:text-[56px] md:leading-snug lg:leading-[65px] mb-[10px]">
          Key Effects of Biostimulants after Spraying
        </div>
        <p className="text-[#0A0A0A]/80 text-base font-normal leading-[150%] max-w-2xl mx-auto">
          Scientifically validated effects — from root health to harvest
          quality, all without chemical residue or risk to farmers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 lg:gap-9 w-full">
        {keyEffects.map((effect, index) => (
          <div
            data-aos="fade-up"
            key={index}
            className="bg-[#1F4E3D] p-6 md:p-[30px]"
          >
            <div className="bg-[#EABE0D] h-[50px] w-[50px] p-[13px] mb-4 md:mb-5 flex items-center justify-center">
              <Image
                src={effect.icon}
                alt={effect.title}
                width={24}
                height={24}
              />
            </div>
            <p className="text-white text-lg font-semibold leading-[140%] mb-[5px]">
              {effect.title}
            </p>
            <div className="text-white/80 text-base leading-[150%]">
              {effect.description}
            </div>
          </div>
        ))}
      </div>

      {/* What Farmers Observe */}
      <div className="mt-14 md:mt-16 lg:mt-20 w-full">
        <p className="text-[#0A0A0AB2] text-base font-semibold leading-[150%] text-center mb-4">
          What Farmers Observe in the Field
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-7 lg:gap-9">
          {fieldObservations.map((obs, index) => (
            <div
              data-aos="fade-up"
              key={index}
              className="flex items-center gap-3 bg-[#F5F5F0] px-6 py-5"
            >
              <div className="bg-[#1F4E3D] h-[36px] w-[36px] flex-shrink-0 flex items-center justify-center">
                <Image
                  src="/check.png"
                  alt="Verified agronomic benefit observed by farmers"
                  width={16}
                  height={16}
                />
              </div>
              <p className="text-[#0A0A0A] text-base font-medium leading-[150%]">
                {obs}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyEffects;
