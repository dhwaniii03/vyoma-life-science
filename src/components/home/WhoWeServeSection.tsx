import Image from "next/image";

const WhoWeServeSection = () => {
  return (
    <section className="bg-[#F6F7F1] relative overflow-hidden">
      <div className="flex flex-col lg:flex-row max-w-[1512px] mx-auto px-6 md:px-12 lg:px-24 py-12 md:py-16 lg:py-[110px] gap-8 md:gap-10 lg:gap-[50px]">
        {/* Background Image - Hidden on mobile */}
        <div className="absolute inset-0 max-w-[450px]">
          <div className="w-full h-[600px] absolute bottom-0">
            <Image
              src="/wheat.png"
              alt="Healthy wheat crop representation for Vyoma Life Science"
              fill
              sizes="450px"
              className="object-contain w-auto h-auto absolute bottom-0 left-0 hidden md:block"
            />
          </div>
        </div>

        {/* Header Section */}
        <div className="flex flex-col min-w-fit">
          <div className="font-semibold text-sm">
            Where Can Use Our Products?
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-[56px] leading-tight md:leading-snug lg:leading-[65px] text-[#0A0A0A]">
            Where Can We Serve
          </h2>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-x-[31px] lg:gap-y-0 w-full">
          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image src="/leaf.png" alt="Vyoma Life Science solutions for Vegetables" width={40} height={40} />
            </div>
            <div className="font-semibold text-base mb-[5px]">Vegetables</div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Tomato, chilli, brinjal, okra, cabbage, cauliflower, Potato,
              Carrot, Onions and many other vegetables supported.
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit lg:mt-20"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image src="/apple.png" alt="Vyoma Life Science solutions for Fruits" width={40} height={40} />
            </div>
            <div className="font-semibold text-base mb-[5px]">Fruits</div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Grapes, mango, banana, pomegranate, citrus, watermelon, and
              multiple seasonal fruit crops.
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image src="/grains.png" alt="Vyoma Life Science solutions for Grains and Paddy" width={40} height={40} />
            </div>
            <div className="font-semibold text-base mb-[5px]">
              Grains & Paddy
            </div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Wheat, rice, millets, and maize cultivated under diverse regional
              farming conditions.
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image src="/leaf.png" alt="Vyoma Life Science solutions for Sugarcane" width={40} height={40} />
            </div>
            <div className="font-semibold text-base mb-[5px]">Sugarcane</div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Improves sugarcane growth, strength, disease resistance, and
              overall field productivity consistently.
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit lg:mt-20"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image
                src="/Flower.png"
                alt="Vyoma Life Science solutions for Horticulture & Floriculture"
                width={40}
                height={40}
              />
            </div>
            <div className="font-semibold text-base mb-[5px]">
              Horticulture & Floriculture
            </div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Rose, marigold, chrysanthemum, orchid, and flowering crops receive
              excellent protection naturally.
            </div>
          </div>

          <div
            data-aos="fade-up"
            className="flex flex-col bg-white p-6 md:p-[30px] h-fit"
          >
            <div className="bg-[#1F4E3D] p-[15px] w-fit mb-5 md:mb-[29px]">
              <Image src="/leaf.png" alt="Vyoma Life Science solutions for Plantation Crops" width={40} height={40} />
            </div>
            <div className="font-semibold text-base mb-[5px]">
              Plantation Crops
            </div>
            <div className="text-sm text-[#0A0A0A] font-normal">
              Tea, Coffee, Black pepper, Cardamom, Cloves, and Cinnamon
              plantations stay healthy with continuous immunity support.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeServeSection;
