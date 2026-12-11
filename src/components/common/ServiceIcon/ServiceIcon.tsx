"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface IconPath {
  d: string;
  delay: number;
}

interface ServiceIconProps {
  paths: IconPath[];
  className?: string;
}

export const ServiceIcon = ({ paths, className = "" }: ServiceIconProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    pathRefs.current.forEach((path) => {
      if (!path) return;
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
    });
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    pathRefs.current.forEach((path, i) => {
      if (!path) return;
      const t = setTimeout(() => {
        path.style.transition =
          "stroke-dashoffset 0.7s cubic-bezier(0.65, 0, 0.35, 1)";
        path.style.strokeDashoffset = "0";
      }, paths[i]?.delay ?? 0);
      timeouts.push(t);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [visible, paths]);

  const setRef = useCallback(
    (i: number) => (el: SVGPathElement | null) => {
      pathRefs.current[i] = el;
    },
    [],
  );

  return (
    <div ref={containerRef} className={className}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        className="w-full h-full"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((p, i) => (
          <path key={i} ref={setRef(i)} d={p.d} />
        ))}
      </svg>
    </div>
  );
};
