"use client";

import Image from "next/image";
import React, { useState } from "react";

interface ResultData {
  id: number;
  beforeImage: string;
  afterImage: string;
  title: string;
  description: string;
  beforeText?: string;
  afterText?: string;
}

// BeforeAfterSlider Component
const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeText,
  afterText,
}: {
  beforeImage: string;
  afterImage: string;
  beforeText?: string;
  afterText?: string;
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = (x / rect.width) * 100;

    // Clamp between 0 and 100
    const clampedPercentage = Math.min(Math.max(percentage, 0), 100);
    setSliderPosition(clampedPercentage);
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  React.useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        handleMove(e.clientX);
      }
    };

    if (isDragging) {
      document.addEventListener("mouseup", handleGlobalMouseUp);
      document.addEventListener("mousemove", handleGlobalMouseMove);
    }

    return () => {
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden border-2 border-[#EABE0D]"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleMouseUp}
    >
      {/* Before Image (Left side - base layer) */}
      <div className="absolute inset-0">
        <div className="bg-gradient-to-b from-transparent to-black from-50% to-100% absolute inset-0 z-10"></div>
        <Image
          src={beforeImage}
          alt="Crop condition before applying Vyoma Life Science treatment"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          draggable={false}
          className="object-cover"
        />
        <div className="absolute bg-[#AF2B24] top-5 left-5 w-[68px] px-[10px] py-[9px] text-white text-center text-[12px] leading-3 z-20">
          BEFORE
        </div>
        {beforeText && (
          <div className="w-full flex items-center justify-center absolute bottom-5 text-xs md:text-base leading-[150%] text-white z-20 px-4 text-center">
            {beforeText}
          </div>
        )}
      </div>

      {/* After Image (Right side - clipped overlay) */}
      <div
        className="absolute inset-0 overflow-hidden z-20"
        style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
      >
        <div className="bg-gradient-to-b from-transparent to-black from-50% to-100% absolute inset-0 z-10"></div>
        <Image
          src={afterImage}
          alt="Healthy crop condition after applying Vyoma Life Science treatment"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          draggable={false}
          className="object-cover"
        />
        <div className="absolute bg-[#115526] top-5 right-5 w-[68px] px-[10px] py-[9px] text-white text-center text-[12px] leading-3 z-20">
          AFTER
        </div>
        {afterText && (
          <div className="w-full flex items-center justify-center absolute bottom-5 text-xs md:text-base leading-[150%] text-white text-center z-20 px-4">
            {afterText}
          </div>
        )}
      </div>

      {/* Slider Handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-[#EABE0D] cursor-ew-resize z-30"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={() => setIsDragging(true)}
      >
        {/* Slider Circle/Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#EABE0D] rounded-full shadow-lg flex items-center justify-center cursor-ew-resize">
          {/* Left Arrow */}
          <svg
            className="w-4 h-4 text-gray-600 -ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          {/* Right Arrow */}
          <svg
            className="w-4 h-4 text-gray-600 -mr-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

const RealResult = () => {
  const resultsData: ResultData[] = [
    {
      id: 1,
      beforeImage: "/coming-soon.jpeg",
      afterImage: "/coming-soon.jpeg",
      title: "Coming Soon: Farm Application Guide",
      description:
        "A detailed walkthrough of our products being used in the field is coming soon.",
      beforeText: "",
      afterText: "",
    },
    {
      id: 2,
      beforeImage: "/before.webp",
      afterImage: "/after.webp",
      title: "Tomato — Leaf Curl Recovery & Growth",
      description:
        "Reduced curling, improved leaf health, stronger plant structure",
      beforeText: "Virus-infected leaves with curling, yellowing, and mosaic patterns.",
      afterText: "New leaves emerged green and healthy within 10–15 days after MITRA application.",
    },
    {
      id: 3,
      beforeImage: "/before.webp",
      afterImage: "/after.webp",
      title: "Chilli — Mosaic Control & Vigor Boost",
      description:
        "Minimized mosaic patterns, enhanced green color, better yields",
      beforeText: "Virus-infected leaves with curling, yellowing, and mosaic patterns.",
      afterText: "New leaves emerged green and healthy within 10–15 days after MITRA application.",
    },
    {
      id: 4,
      beforeImage: "/before.webp",
      afterImage: "/after.webp",
      title: "Cotton — Stunting Reversal & Health",
      description: "Improved height, uniform growth, reduced viral symptoms",
      beforeText: "Virus-infected leaves with curling, yellowing, and mosaic patterns.",
      afterText: "New leaves emerged green and healthy within 10–15 days after MITRA application.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? resultsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === resultsData.length - 1 ? 0 : prev + 1));
  };

  const currentResult = resultsData[currentIndex];

  return (
    <div className="flex flex-col max-w-[1140px] mx-auto items-center py-12 md:py-16 lg:py-[110px] px-6 md:px-12">
      <p className="text-[#0A0A0AB2] font-semibold text-sm">Real Results</p>
      <div className="text-[#0A0A0A] text-3xl md:text-4xl lg:text-[56px] font-normal lg:leading-[65px] text-center mb-8 md:mb-10 lg:mb-12">
        Real Results You Can See
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-[60px] items-center text-base font-normal w-full">
        {/* Previous Button - Desktop Only */}
        <button
          onClick={handlePrevious}
          className="hidden md:flex min-w-[60px] h-[60px] bg-[#EABE0D] items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#d4af0c] transition-colors"
          aria-label="Previous result"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M15 6l-6 6l6 6" />
          </svg>
        </button>

        {/* Main Content */}
        <div className="flex flex-col w-full">
          <div className="relative w-full max-w-[900px] mx-auto h-[250px] sm:h-[300px] md:h-[350px] lg:h-[450px] select-none">
            {/* Before/After Image Comparison Slider */}
            <BeforeAfterSlider
              beforeImage={currentResult.beforeImage}
              afterImage={currentResult.afterImage}
              beforeText={currentResult.beforeText}
              afterText={currentResult.afterText}
            />
          </div>

          <div className="flex flex-col text-center justify-center gap-[5px] mt-4 md:mt-5 px-4">
            <div className="text-[#0A0A0A] text-lg md:text-xl lg:text-2xl leading-tight md:leading-[30px] font-medium">
              {currentResult.title}
            </div>
            <div className="text-[#0A0A0A]/60 text-xs font-normal leading-[150%]">
              {currentResult.description}
            </div>
          </div>

          {/* Mobile Navigation Buttons */}
          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button
              onClick={handlePrevious}
              className="min-w-[50px] h-[50px] bg-[#EABE0D] flex items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#d4af0c] transition-colors"
              aria-label="Previous result"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M15 6l-6 6l6 6" />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="min-w-[50px] h-[50px] bg-[#EABE0D] flex items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#d4af0c] transition-colors"
              aria-label="Next result"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M9 6l6 6l-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Next Button - Desktop Only */}
        <button
          onClick={handleNext}
          className="hidden md:flex min-w-[60px] h-[60px] bg-[#EABE0D] items-center justify-center rounded-full text-[#0A0A0A] hover:bg-[#d4af0c] transition-colors"
          aria-label="Next result"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M9 6l6 6l-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default RealResult;
