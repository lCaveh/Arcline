import Image from "next/image";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { projects } from "./types";

const basePath = "/Arcline";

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
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative rounded-2xl aspect-[4/3] overflow-hidden transition-transform duration-500 ease-out-expo group-hover:scale-[1.02]">
                <Image
                  src={`${basePath}${project.image}`}
                  alt={project.title}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h3 className="font-heading text-base font-medium mt-4">
                {project.title}
              </h3>
              <p className="text-sm text-muted mt-1">{project.category}</p>
            </a>
          </AnimateOnScroll>
        ))}
      </div>
    </div>
  </section>
);
