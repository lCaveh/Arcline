import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { testimonials } from "./types";

export const Testimonials = () => (
  <section className="py-28 px-6">
    <div className="mx-auto max-w-6xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">What clients say</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Trusted by teams we admire
        </h2>
      </AnimateOnScroll>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <AnimateOnScroll key={t.name} delay={i * 100}>
            <blockquote className="p-8 rounded-2xl bg-surface border border-border/60 h-full flex flex-col">
              <p className="text-sm leading-relaxed text-foreground/80 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-6 border-t border-border/60">
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted mt-0.5">{t.role}</p>
              </footer>
            </blockquote>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);
