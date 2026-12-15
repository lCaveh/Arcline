"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { categories } from "./types";

type Phase = "idle" | "height" | "full" | "shrink-width" | "shrink-height";

export const Services = () => {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [startRect, setStartRect] = useState<DOMRect | null>(null);
  const cardRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const open = useCallback((n: number) => {
    const el = cardRefs.current.get(n);
    if (!el) return;
    setStartRect(el.getBoundingClientRect());
    setExpanded(n);
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase("height");
        setTimeout(() => setPhase("full"), 300);
      });
    });
  }, []);

  const close = useCallback(() => {
    setPhase("shrink-width");
    setTimeout(() => {
      setPhase("shrink-height");
      setTimeout(() => {
        setPhase("idle");
        setExpanded(null);
        setStartRect(null);
        document.body.style.overflow = "";
      }, 300);
    }, 300);
  }, []);

  useEffect(() => {
    if (expanded === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded, close]);

  const expandedCat =
    expanded !== null ? categories.find((c) => c.number === expanded) : null;

  const getStyle = () => {
    if (!startRect) return {};

    const fullH = phase === "height" || phase === "full" || phase === "shrink-width";
    const fullW = phase === "full";

    return {
      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
      borderRadius: fullW ? 12 : 16,
      top: fullH ? 16 : startRect.top,
      left: fullW ? 16 : startRect.left,
      width: fullW ? "calc(100vw - 32px)" : startRect.width,
      height: fullH ? "calc(100vh - 32px)" : startRect.height,
      overflowY: phase === "full" ? ("auto" as const) : ("hidden" as const),
    };
  };

  return (
    <section id="services" className="py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <AnimateOnScroll>
          <p className="text-sm text-muted font-medium">What we do</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
            Services
          </h2>
        </AnimateOnScroll>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat, i) => (
            <AnimateOnScroll key={cat.number} delay={i * 80} className="h-full">
              <div
                ref={(el) => {
                  if (el) cardRefs.current.set(cat.number, el);
                }}
                role="button"
                tabIndex={0}
                onClick={() => open(cat.number)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open(cat.number);
                  }
                }}
                aria-label={`View ${cat.title} details`}
                className="group cursor-pointer p-6 rounded-2xl bg-surface border border-border transition-all duration-300 hover:border-accent hover:shadow-[0_4px_24px_rgba(242,101,34,0.08)] h-full"
              >
                <div className="flex items-center gap-4">
                  <span className="shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-accent/10 text-accent font-heading text-sm font-semibold transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    {cat.number}
                  </span>
                  <h3 className="font-heading text-base font-medium">
                    {cat.title}
                  </h3>
                </div>
                <ul className="mt-3 pl-[52px] space-y-1">
                  {cat.services.map((s) => (
                    <li key={s.title} className="text-sm text-muted">
                      {s.title}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>

      {expanded !== null && expandedCat && startRect && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedCat.title}
          className="fixed z-50 bg-surface border border-border"
          style={getStyle()}
        >
          <div className="max-w-3xl mx-auto px-6 sm:px-12 py-10 sm:py-14">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-accent text-white font-heading text-sm font-semibold">
                  {expandedCat.number}
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-semibold">
                  {expandedCat.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={close}
                className="shrink-0 w-9 h-9 flex items-center justify-center rounded-lg text-muted transition-colors hover:text-foreground hover:bg-surface-alt cursor-pointer"
                aria-label="Close"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-y-6">
              {expandedCat.services.map((service) => (
                <div key={service.title}>
                  <p className="text-sm font-medium">{service.title}</p>
                  <p className="text-muted text-sm leading-relaxed mt-1">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
