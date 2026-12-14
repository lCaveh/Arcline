import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";

const animations = [
  {
    title: "Typewriter Animation",
    category: "Logo animation",
    src: "/animations/typewriter.html",
  },
  {
    title: "Robot Builder Animation",
    category: "Logo animation",
    src: "/animations/robot.html",
  },
];

export const LogoAnimations = () => (
  <section className="py-28 px-6 bg-background">
    <div className="mx-auto max-w-6xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">Sample work</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Logo animations
        </h2>
      </AnimateOnScroll>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {animations.map((anim, i) => (
          <AnimateOnScroll key={anim.title} delay={i * 100}>
            <div className="group block">
              <div className="relative rounded-2xl aspect-[4/3] overflow-hidden border border-border transition-all duration-500 ease-out-expo group-hover:scale-[1.02] group-hover:border-accent">
                <iframe
                  src={anim.src}
                  title={anim.title}
                  className="absolute inset-0 w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <h3 className="font-heading text-base font-medium mt-4">
                {anim.title}
              </h3>
              <p className="text-sm text-muted mt-1">{anim.category}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);
