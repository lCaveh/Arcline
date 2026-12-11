import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { steps } from "./types";

export const Process = () => (
  <section id="process" className="py-28 px-6 bg-surface-alt">
    <div className="mx-auto max-w-6xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">How it works</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Four steps to launch
        </h2>
      </AnimateOnScroll>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-4 gap-8">
        {steps.map((step, i) => (
          <AnimateOnScroll key={step.title} delay={i * 120}>
            <div className="relative">
              <div className="font-heading text-5xl font-bold text-border/80">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-heading text-lg font-medium mt-3">
                {step.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mt-2">
                {step.description}
              </p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);
