"use client";

import Image from "next/image";

interface ScrollButtonProps {
  targetId: string;
  label?: string;
  imageAlt?: string;
}

const ScrollButton = ({
  targetId,
  label = "Explore More",
  imageAlt = "Scroll down",
}: ScrollButtonProps) => {
  return (
    <button
      onClick={() => {
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }}
      className="flex gap-2 items-end text-white text-xl font-normal cursor-pointer hover:opacity-80 transition-opacity"
    >
      <div className="relative w-6 h-6">
        <Image
          src="/mouse.png"
          alt={imageAlt}
          fill
          sizes="24px"
          className="object-contain"
        />
      </div>
      <span>{label}</span>
    </button>
  );
};

export default ScrollButton;
