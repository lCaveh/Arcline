import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { projects } from "./types";

export const Portfolio = () => (
  <section id="work" className="py-28 px-6 bg-surface-alt">
    <div className="mx-auto max-w-6xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">Selected work</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Recent projects
        </h2>
      </AnimateOnScroll>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <AnimateOnScroll key={project.title} delay={i * 100}>
            <div className="group cursor-pointer">
              <div
                className={`${project.color} rounded-2xl aspect-[4/3] flex items-center justify-center overflow-hidden transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]`}
              >
                <span className="font-heading text-2xl font-medium text-foreground/20">
                  {project.title}
                </span>
              </div>
              <h3 className="font-heading text-base font-medium mt-4">
                {project.title}
              </h3>
              <p className="text-sm text-muted mt-1">{project.category}</p>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);
