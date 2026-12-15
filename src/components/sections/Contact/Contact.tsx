import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { ContactIcons } from "@/components/common/ContactIcons/ContactIcons";
import { contactFields, projectTypes } from "./types";

export const Contact = () => (
  <section id="contact" className="py-28 px-6 bg-surface-alt">
    <div className="mx-auto max-w-2xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">Get in touch</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Start a project
        </h2>
        <p className="text-muted text-sm leading-relaxed mt-4 max-w-md">
          Tell us about your project and we&apos;ll get back to you within one business day.
        </p>
        <ContactIcons className="mt-4" />
      </AnimateOnScroll>

      <AnimateOnScroll delay={150}>
        <form className="mt-10 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {contactFields.map((field) => (
              <div key={field.name}>
                <label htmlFor={field.name} className="block text-sm font-medium mb-2">
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                  className="w-full px-4 py-3 text-sm bg-surface border border-border rounded-lg transition-colors duration-200 focus:border-accent focus:outline-accent placeholder:text-muted/50"
                />
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="project-type" className="block text-sm font-medium mb-2">
              Project type
            </label>
            <select
              id="project-type"
              name="project-type"
              required
              className="w-full px-4 py-3 text-sm bg-surface border border-border rounded-lg transition-colors duration-200 focus:border-accent focus:outline-accent text-muted"
            >
              <option value="">Select a type</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Tell us about your project
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="What are you looking to build?"
              className="w-full px-4 py-3 text-sm bg-surface border border-border rounded-lg transition-colors duration-200 focus:border-accent focus:outline-accent placeholder:text-muted/50 resize-none"
            />
          </div>

          <button
            type="submit"
            className="bg-foreground text-background text-sm font-medium px-8 py-3.5 rounded-lg transition-all duration-300 hover:bg-accent hover:scale-[1.02] active:scale-[0.98]"
          >
            Send message
          </button>
        </form>
      </AnimateOnScroll>
    </div>
  </section>
);
