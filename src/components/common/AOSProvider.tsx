"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

interface AOSProviderProps {
  children: React.ReactNode;
  duration?: number;
  once?: boolean;
  easing?:
    | "linear"
    | "ease"
    | "ease-in"
    | "ease-out"
    | "ease-in-out"
    | "ease-in-back"
    | "ease-out-back"
    | "ease-in-out-back"
    | "ease-in-sine"
    | "ease-out-sine"
    | "ease-in-out-sine"
    | "ease-in-quad"
    | "ease-out-quad"
    | "ease-in-out-quad"
    | "ease-in-cubic"
    | "ease-out-cubic"
    | "ease-in-out-cubic"
    | "ease-in-quart"
    | "ease-out-quart"
    | "ease-in-out-quart";
}

const AOSProvider = ({
  children,
  duration = 800,
  once = true,
  easing = "ease-in-out",
}: AOSProviderProps) => {
  useEffect(() => {
    AOS.init({
      duration,
      once,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      easing: easing as any,
    });
  }, [duration, once, easing]);

  return <>{children}</>;
};

export default AOSProvider;
