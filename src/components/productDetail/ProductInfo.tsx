import { Product } from "@/lib/productData";
import Link from "next/link";
import Image from "next/image";
import BrochureDropdown from "./BrochureDropdown";
import { FileText, MapPin, Phone } from "lucide-react";

interface ProductInfoProps {
  product: Product;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const HatchingPattern = () => (
    <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-[0.08]">
      <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="4" stroke="#1F4E3D" strokeWidth="1.5" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#hatch)" />
    </svg>
  );

  // Extract hex color from a Tailwind arbitrary-value class like bg-[#2E5C8A] or text-[#fff]
  const extractHex = (cls: string): string => {
    const match = cls.match(/#([0-9A-Fa-f]{3,8})/);
    return match ? `#${match[1]}` : "#333333";
  };

  return (
    <section className="w-full mx-auto">
      <div className="border border-[#0A0A0A1A]">
        <div className="max-w-[1512px] mx-auto text-[14px] leading-6 font-normal py-2 px-6 md:px-24  text-[#0A0A0ACC]">
          <Link href="/home" className="hover:text-[#1F4E3D]">
            Home
          </Link>
          <span> / </span>
          <Link href="/product" className="hover:text-[#1F4E3D]">
            Products
          </Link>
          <span> / </span>
          <span className="text-[#0A0A0A]">{product.name}</span>
        </div>
      </div>
      <div className="py-8 md:py-16 lg:py-24 px-6 md:px-12 lg:px-24 max-w-[1512px] flex mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-[50px] items-start w-full">
          {/* Left - Product Image */}
          <div className="flex-shrink-0 w-full relative h-[400px] md:h-[500px] lg:h-[648px] lg:max-w-[648px] lg:sticky lg:top-40">
            <Image
              src={product.image}
              alt={`${product.name} - ${product.subtitle} - Vyoma Life Science`}
              fill
              loading="eager"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 648px"
              className="object-contain hover:scale-[1.02] transition-all duration-300"
            />
          </div>

          {/* Right - Product Info */}
          <div className="flex flex-col flex-1 w-full">
       

            {/* Product Title */}
            <div className="mb-6 ">
              <h1 className="text-[#0A0A0A] text-3xl md:text-4xl font-medium leading-tight">
                {product.name} 
               
              </h1>
            </div>

            {/* Gazette Info */}
            {product.gazetteNumber && (
              <div className="border border-[#0A0A0A26] rounded-xl p-5 flex gap-5 items-center mb-4 max-w-[650px] bg-[#FDFDFD] shadow-sm relative overflow-hidden">
                {/* <div className="w-14 h-14 flex items-center justify-center bg-[#1F4E3D0A] rounded-lg border border-[#1F4E3D1A] flex-shrink-0"> */}
                  <FileText className="w-7 h-7 text-[#1F4E3D]" />
                {/* </div> */}
                <div className="flex-1">
                  <p className="text-[#1F4E3D] text-lg font-bold ">
                    Gazette Notification Number :<span className="font-normal text-black"> {product.gazetteNumber}</span>
                  </p>
                  <div className="space-y-0.5">
                    <p className="text-[#0A0A0A] text-base md:text-lg">
                      <span className="font-semibold">Date :</span> {product.gazetteDate}
                    </p>
                  </div>
                </div>
              </div>
            )}

                  <div className="mb-6 ">
              <h1 className="text-[#0A0A0A] text-3xl md:text-4xl font-medium leading-tight">
                
                <span className="text-[#0A0A0A]/70 text-xl md:text-2xl font-normal align-middle">
                  {product.subtitle}
                </span>
              </h1>
            </div>

                 {/* Tags/Badges */}
            <div className="flex flex-wrap gap-[10px] mb-5 md:mb-[30px]">
               <p className="text-[#0A0A0A] text-base md:text-lg">
                      <span className="font-semibold">Category :</span>
                    </p>
              {product.tags.map((tag, index) => {
                const bgHex = extractHex(tag.bgColor);
                // textColor is either "text-white" or "text-[#hex]"
                const textHex =
                  tag.textColor === "text-white"
                    ? "#ffffff"
                    : extractHex(tag.textColor);
                return (
                  <div
                    key={index}
                    className="px-[15px] py-[8px] text-xs font-semibold"
                    style={{
                      backgroundColor: bgHex,
                      color: textHex,
                    }}
                  >
                    {tag.label}
                  </div>
                );
              })}
            </div>

            {/* Product Description */}
            {/* <p className="text-[#0A0A0A]/80 text-base md:text-lg leading-[150%] mb-[10px] max-w-full lg:max-w-[600px]">
              {product.description}
            </p> */}

            {/* Composition Table */}
            {product.composition && product.composition.length > 0 && (
              <div className="mb-10 max-w-full lg:max-w-[650px]">
                <h3 className="text-[#1F4E3D] text-2xl font-semibold mb-5 flex items-center gap-2">
                  Composition
                </h3>
                <div className="border border-[#0A0A0A26] rounded-xl overflow-hidden shadow-sm bg-white">
                  <div className="grid grid-cols-[1fr_180px] bg-[#F1F8F1] border-b border-[#0A0A0A1A] relative">
                    <HatchingPattern />
                    <div className="px-6 py-4 font-bold text-[#1F4E3D] relative z-10 uppercase tracking-wider text-xs md:text-sm flex items-center">Ingredient</div>
                    <div className="px-6 py-4 font-bold text-[#1F4E3D] border-l border-[#0A0A0A1A] relative z-10 text-center uppercase tracking-wider text-xs md:text-sm flex items-center justify-center">Percentage (w/v)</div>
                  </div>
                  {product.composition.map((item, idx) => {
                    const isTotal = item.ingredient.toLowerCase() === "total";
                    return (
                      <div key={idx} className={`grid grid-cols-[1fr_180px] border-b last:border-0 border-[#0A0A0A1A] ${isTotal ? 'bg-[#1F4E3D08]' : 'bg-white'}`}>
                        <div className={`px-6 py-4 text-[#0A0A0A] text-sm md:text-base flex items-center ${isTotal ? 'font-bold' : 'font-medium opacity-80'}`}>
                          {item.ingredient}
                        </div>
                        <div className={`px-6 py-4 text-[#0A0A0A] border-l border-[#0A0A0A1A] text-center flex items-center justify-center ${isTotal ? 'font-bold' : 'font-semibold opacity-90'}`}>
                          {item.percentage}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* Crop & Dose Info */}
            {product.crop && product.dose && (
              <div className="grid grid-cols-1 md:grid-cols-2 border border-[#0A0A0A1A] rounded-xl overflow-hidden mb-4 max-w-[650px] bg-white shadow-sm">
                <div className="p-5 flex gap-5 items-center border-b md:border-b-0 md:border-r border-[#0A0A0A1A]">
                  <div>
                    <p className="text-lg text-[#0A0A0A] font-bold  ">Crop</p>
                    <p className="text-base font-semibold text-[#0A0A0A] opacity-80">{product.crop}</p>
                  </div>
                </div>
                <div className="p-5 flex gap-5 items-center">
                  <div>
                    <p className="text-lg text-[#0A0A0A] font-bold ">Dose</p>
                    <p className="text-base font-semibold text-[#0A0A0A] opacity-80">{product.dose}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Parameters Table */}
            {/* {product.parameters && product.parameters.length > 0 && (
              <div className="mb-6 max-w-full lg:max-w-[650px]">
                <h3 className="text-[#1F4E3D] text-2xl font-semibold mb-5 flex items-center gap-2">
                  Parameters
                </h3>
                <div className="border border-[#0A0A0A26] rounded-xl overflow-hidden shadow-sm bg-white">
                  <div className="grid grid-cols-[1fr_180px] bg-[#F1F8F1] border-b border-[#0A0A0A1A] relative">
                    <HatchingPattern />
                    <div className="px-6 py-4 font-bold text-[#1F4E3D] relative z-10 uppercase tracking-wider text-xs md:text-sm flex items-center">Parameters</div>
                    <div className="px-6 py-4 font-bold text-[#1F4E3D] border-l border-[#0A0A0A1A] relative z-10 text-center uppercase tracking-wider text-xs md:text-sm flex items-center justify-center">Value</div>
                  </div>
                  {product.parameters.map((item, idx) => (
                    <div key={idx} className="grid grid-cols-[1fr_180px] border-b last:border-0 border-[#0A0A0A1A] bg-white">
                      <div className="px-6 py-4 text-[#0A0A0A] text-sm md:text-base flex items-center font-medium opacity-80">
                        {item.parameter}
                      </div>
                      <div className="px-6 py-4 text-[#0A0A0A] border-l border-[#0A0A0A1A] text-center flex items-center justify-center font-semibold opacity-90">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )} */}
            
            {/* Manufacturing & Marketing Info */}
            <div className="mb-6 max-w-[650px] bg-white shadow-sm">
              <h3 className="text-[#1F4E3D] text-lg font-bold mb-3 flex items-center gap-2">
                Manufactured and Marketed By
              </h3>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-[#1F4E3D] mt-1 shrink-0" />
                  <div>
                    <p className="text-[#0A0A0A] font-bold">Vyoma Bio Solutions Pvt Ltd</p>
                    <p className="text-[#0A0A0A]/80 text-sm md:text-base leading-relaxed">
                      # 4-B, 1st main, 1st cross, KIADB industrial area, KGF-Bangarpet Main road, Dasarahosahalli - 563115
                    </p>
                  </div>
                </div>
                <div className="flex gap-3 items-center">
                  <Phone className="w-5 h-5 text-[#1F4E3D] shrink-0" />
                  <p className="text-[#0A0A0A]/80 text-sm md:text-base">
                    <span className="font-bold text-[#0A0A0A]">Customer Care :</span> +91 8618520072
                  </p>
                </div>
              </div>
            </div>
            

            {/* Key Advantages */}
            {/* {product.keyAdvantages && product.keyAdvantages.length > 0 && (
              <div className="mb-8 max-w-full lg:max-w-[600px]">
                <h3 className="text-[#0A0A0A] text-base md:text-lg font-semibold mb-4">
                  Key Advantages
                </h3>
                <ul className="flex flex-col gap-3">
                  {product.keyAdvantages.map((adv, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5"
                        style={{ backgroundColor: "#1F4E3D" }}
                      >
                        {index + 1}
                      </span>
                      <p className="text-[#0A0A0A]/80 text-sm md:text-base leading-[160%]">
                        <span className="font-semibold text-[#0A0A0A]">
                          {adv.title}:{" "}
                        </span>
                        {adv.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

            {/* Active Compounds */}
            {/* {product.activeCompounds && product.activeCompounds.length > 0 && (
              <div className="mb-8 max-w-full lg:max-w-[600px]">
                <h3 className="text-[#0A0A0A] text-base md:text-lg font-semibold mb-4">
                  Active Compounds Driving These Benefits
                </h3>
                <ul className="flex flex-col gap-3">
                  {product.activeCompounds.map((compound, index) => (
                    <li key={index} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-[#1F4E3D] mt-0.5">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M7.75 12L10.58 14.83L16.25 9.17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <p className="text-[#0A0A0A]/80 text-sm md:text-base leading-[160%]">
                        <span className="font-semibold text-[#0A0A0A]">
                          {compound.name}:{" "}
                        </span>
                        {compound.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

            {/* How It Works */}
            {/* {product.howItWorks && product.howItWorks.length > 0 && (
              <div className="mb-8 max-w-full lg:max-w-[600px]">
                <h3 className="text-[#0A0A0A] text-base md:text-lg font-semibold mb-4">
                  How it Works
                </h3>
                <ul className="flex flex-col gap-3">
                  {product.howItWorks.map((item, index) => (
                    <li key={index} className="flex gap-3">
                      <span
                        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5"
                        style={{ backgroundColor: "#1F4E3D" }}
                      >
                        {index + 1}
                      </span>
                      <p className="text-[#0A0A0A]/80 text-sm md:text-base leading-[160%]">
                        <span className="font-semibold text-[#0A0A0A]">
                          {item.title}:{" "}
                        </span>
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )} */}

            {/* Application */}
            {/* {product.applications && product.applications.length > 0 && (
              <div className="mb-8 max-w-full lg:max-w-[600px]">
                <h3 className="text-[#0A0A0A] text-base md:text-lg font-semibold mb-4">
                  Application
                </h3>
                <div className="flex flex-col gap-3">
                  {product.applications.map((app, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 border border-[#0A0A0A1A] px-4 py-3"
                    >
                      <span
                        className="flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full text-white"
                        style={{ backgroundColor: "#1F4E3D" }}
                      >
                        {app.method}
                      </span>
                      <p className="text-[#0A0A0A]/80 text-sm md:text-base leading-[160%]">
                        {app.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )} */}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-[15px] w-full sm:w-auto">
              <button className="bg-[#1F4E3D] text-white font-semibold text-sm px-[35px] py-[15px] hover:bg-[#1a4234] transition-colors w-full sm:w-auto">
                Buy / Enquiry
              </button>
              {/* Brochure dropdown */}
              <BrochureDropdown />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductInfo;
