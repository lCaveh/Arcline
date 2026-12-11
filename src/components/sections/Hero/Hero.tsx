import Link from "next/link";
import { AnimatedLogo } from "@/components/common/AnimatedLogo/AnimatedLogo";
import { heroContent } from "./types";

export const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
    <div className="mx-auto max-w-3xl text-center">
      <AnimatedLogo className="max-w-[240px] sm:max-w-xs md:max-w-sm mx-auto mb-8 sm:mb-10" />
      <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight sm:whitespace-nowrap animate-fade-in-up [animation-delay:1.8s] opacity-0 [&::first-letter]:text-accent">
        {heroContent.tagline}
      </h1>
      <p className="mt-6 text-lg sm:text-xl text-muted max-w-xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:2.0s] opacity-0">
        {heroContent.description}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:2.2s] opacity-0">
        <Link
          href="#contact"
          className="bg-foreground text-background px-8 py-3.5 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-accent hover:scale-[1.02] active:scale-[0.98]"
        >
          {heroContent.cta}
        </Link>
        <Link
          href="#work"
          className="text-sm font-medium text-muted px-8 py-3.5 rounded-lg border border-border transition-all duration-300 hover:border-foreground hover:text-foreground"
        >
          {heroContent.ctaSecondary}
        </Link>
      </div>
    </div>
    <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-fade-in [animation-delay:2.8s] opacity-0">
      <div className="w-px h-12 bg-gradient-to-b from-border to-transparent" />
    </div>
  </section>
);
