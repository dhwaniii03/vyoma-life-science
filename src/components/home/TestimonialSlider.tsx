"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const testimonials = [
  {
    title: "Yield Boost",
    quote:
      '"VYOMA JIVA improved flowering and fruit holding dramatically. Flower drop reduced, fruit size increased, and yield was noticeably higher in our tomato farm compared to last season."',
    image: "/Muni-Ragava-Raju.png",
    name: "Muni Ragava Raju",
    location: "Tomato Farmer",
  },
  {
    title: "Pest Control Success",
    quote:
      '"After using VYOMA RUDRA, we saw a dramatic reduction in pest attacks. The organic formula protected our crops without harming beneficial insects. Highly recommend for sustainable farming."',
    image: "/Krishna-raju.png",
    name: "Krishna Raju",
    location: "Brinjal Farmer",
  },
  {
    title: "Disease Prevention",
    quote:
      '"VYOMA RAKSHA has been a game-changer for our crops. The fungal infections that plagued us for years are now under control. Our harvest quality has improved significantly."',
    image: "/Pramod-Kumar.png",
    name: "Pramod Kumar",
    location: "Beans Farmer",
  },
  {
    title: "Healthy Growth",
    quote:
      '"Using VYOMA STIRA showed amazing results in our vegetable farm. Plants grew stronger, greener, and more resistant to climate stress. The difference was visible within weeks."',
    image: "/Vishwanath.png",
    name: "Vishwanath",
    location: "Capsicum Farmer",
  },
];

const TestimonialSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slider every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col justify-center items-center max-w-[850px] px-3 mx-auto lg:mb-[110px] mb-[50px]">
      <div className="text-3xl md:text-[47px] md:leading-[50px] text-[#0A0A0A]">
        {testimonials[currentSlide].title}
      </div>
      <div className="text-center text-md md:text-[23px] font-normal mt-5 text-[#0A0A0ACC]">
        {testimonials[currentSlide].quote}
      </div>

      <div className="flex flex-col items-center mb-[5px] mt-[45px]">
        <div className="relative w-16 h-16 rounded-full overflow-hidden">
          <Image
            src={testimonials[currentSlide].image}
            alt={testimonials[currentSlide].name}
            fill
            sizes="64px"
            className="object-cover"
          />
        </div>
        <div className="text-sm font-semibold text-[#0A0A0A]">
          {testimonials[currentSlide].name}
        </div>
        <div className="text-xs font-normal text-[#0A0A0A] opacity-65">
          {testimonials[currentSlide].location}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex gap-2 mt-6">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-[#0A0A0A]"
                : "bg-[#0A0A0A]/30 hover:bg-[#0A0A0A]/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSlider;
