"use client";

import { useAnimateOnScroll } from "@/hooks/useAnimateOnScroll";
import { AnimateOnScrollProps } from "./types";

export const AnimateOnScroll = ({
  children,
  className = "",
  delay = 0,
}: AnimateOnScrollProps) => {
  const ref = useAnimateOnScroll();

  return (
    <div
      ref={ref}
      className={`opacity-0 translate-y-6 transition-all duration-700 ease-out-expo [&.is-visible]:opacity-100 [&.is-visible]:translate-y-0 ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};
