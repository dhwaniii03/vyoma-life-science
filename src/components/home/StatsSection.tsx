"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { products } from "@/lib/productData";
import { useMemo } from "react";

interface StatItem {
  title: string;
  value: string;
  description: string;
  numericValue?: number;
  minValue?: number;
  suffix?: string;
}

const StatsSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const [counts, setCounts] = useState<
    Record<number, { min: number; max: number }>
  >({
    0: { min: 0, max: 0 },
    1: { min: 0, max: 0 },
    2: { min: 0, max: 0 },
  });
  const sectionRef = useRef<HTMLElement>(null);

  const stats: StatItem[] = useMemo(
    () => [
      {
        title: "Cost Reduction",
        value: "25-30%",
        description: "Lower input costs vs traditional methods",
        minValue: 25,
        numericValue: 30,
        suffix: "%",
      },
      {
        title: "Yield Improvement",
        value: "10-15%",
        description:
          "Better plant immunity and growth lead to higher overall yield.",
        minValue: 10,
        numericValue: 15,
        suffix: "%",
      },
      {
        title: "Product Range",
        value: products.length.toString().padStart(2, "0"),
        description: `${products.length} Botanical Extracts solutions for viruses, fungi, pests, growth.`,
        numericValue: products.length,
        suffix: "",
      },
      {
        title: "Crop Coverage",
        value: "All Crops",
        description:
          "All kinds of Vegetables, Fruits, Flowers, Grains, Paddy, Sugarcane Coffee and Tea and Others.",
      },
    ],
    [],
  );

  const animateCounters = useCallback(() => {
    stats.forEach((stat, index) => {
      if (stat.numericValue !== undefined) {
        const duration = 2000;
        const startTime = performance.now();
        const endValueMax = stat.numericValue;
        const endValueMin = stat.minValue || 0;

        const animate = (currentTime: number) => {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          const easeOutQuart = 1 - Math.pow(1 - progress, 4);

          const currentMax = Math.floor(endValueMax * easeOutQuart);
          const currentMin = Math.floor(endValueMin * easeOutQuart);

          setCounts(
            (prev) =>
              ({
                ...prev,
                [index]: { min: currentMin, max: currentMax },
              }) as Record<number, { min: number; max: number }>,
          );

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
      }
    });
  }, [stats]);

  useEffect(() => {
    const currentElement = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.2 },
    );

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [hasAnimated, animateCounters]);

  const formatStatValue = (stat: StatItem, index: number) => {
    if (stat.numericValue !== undefined) {
      const currentCount = counts[index] || { min: 0, max: 0 };

      if (stat.minValue !== undefined) {
        return `${currentCount.min}-${currentCount.max}${stat.suffix}`;
      }

      return currentCount.max.toString().padStart(2, "0") + stat.suffix;
    }
    return stat.value;
  };

  return (
    <section
      ref={sectionRef}
      className="bg-white pb-14 lg:pb-[110px] max-w-[1512px] mx-auto"
    >
      <div className="px-6 md:px-24 pt-[110px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} data-aos="fade-up">
              <p className="text-base font-normal text-[#0A0A0A] mb-[15px]">
                {stat.title}
              </p>
              <p className="text-5xl lg:text-[70px] font-medium text-[#0A0A0A] mb-[2px] leading-10 lg:leading-[80px] tracking-[-2px]">
                {formatStatValue(stat, index)}
              </p>
              <p className="text-base font-normal text-[#0A0A0A]/60">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
