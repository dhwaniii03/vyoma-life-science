"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import AOS from "aos";

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
  sectionTitle?: string;
  subtitle?: string;
  backgroundColor?: string;
  showDecorations?: boolean;
}

const FAQAccordion = ({
  faqs,
  sectionTitle,
  subtitle,
  backgroundColor = "bg-[#F6F7F1]",
  showDecorations = true,
}: FAQAccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    // Wait for the CSS transition (duration-500) to complete before recalculating
    const timeoutId = setTimeout(() => {
      AOS.refresh();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [openIndex]);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`${backgroundColor} relative overflow-hidden`}>
      {/* Decorative wheat illustrations */}
      {showDecorations && (
        <>
          <div className="hidden lg:block absolute inset-0">
            <div className="relative w-full h-[845px] max-w-[200px]">
              <Image
                src="/wheat2.png"
                alt=""
                fill
                sizes="200px"
                className="absolute top-20 left-0 h-auto w-auto w-auto object-contain"
              />
            </div>
            <Image
              className="absolute bottom-[-50px] right-0 h-auto w-auto"
              src="/wheat3.png"
              alt=""
              width={200}
              height={400}
            />
          </div>
        </>
      )}

      <div className="max-w-[1096px] mx-auto px-6 py-14 lg:py-[110px] relative z-10">
        {/* Section Title - Optional */}
        {(subtitle || sectionTitle) && (
          <>
            {subtitle && (
              <div className="text-semibold text-sm text-[#0A0A0A]/70">
                {subtitle}
              </div>
            )}
            {sectionTitle && (
              <h2 className="text-3xl lg:text-[56px] leading-[65px] font-normal text-[#0A0A0A] pb-[50px] border-b border-[#0A0A0A]">
                {sectionTitle}
              </h2>
            )}
          </>
        )}

        {/* FAQ Items */}
        <div className="space-y-0 border-gray-300">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                data-aos="fade-up"
                key={faq.id}
                className={`${
                  index !== faqs.length - 1 ? "border-b border-gray-300" : ""
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex justify-between items-center pt-10 pb-[10px] cursor-pointer w-full text-left"
                >
                  <div className="flex gap-5 lg:gap-[75px] items-center">
                    <span className="text-[#0A0A0A] font-medium opacity-[64%] text-[25px] leading-10">
                      {faq.id}
                    </span>
                    <span className="text-[#0A0A0A] font-normal text-xl lg:text- lg:leading-[40px] max-w-[800px]">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-[46px] h-[46px] rounded-full flex border border-[#0A0A0A4D] items-center justify-center flex-shrink-0 transition-all duration-300 ${
                      isOpen ? "bg-black" : "bg-transparent"
                    }`}
                  >
                    <span
                      className={`text-2xl font-light transition-all duration-300 ${
                        isOpen ? "text-white rotate-180" : "text-black"
                      }`}
                    >
                      {isOpen ? "-" : "+"}
                    </span>
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pb-6 pl-10 lg:pl-[105px] pr-10 max-w-[800px]">
                    <p className="text-[#0A0A0A] text-sm leading-relaxed opacity-70">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
