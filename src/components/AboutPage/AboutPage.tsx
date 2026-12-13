import Link from "next/link";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { ContactIcons } from "@/components/common/ContactIcons/ContactIcons";
import { Footer } from "@/components/sections/Footer/Footer";

const basePath = "/Arcline";

const services = [
  {
    number: "01",
    title: "Business websites that bring in customers",
    description:
      "A fast, modern website that looks great on phones, shows up on Google and turns visitors into calls, bookings or sales. Your team can edit content without a developer, and built-in analytics show you what works.",
  },
  {
    number: "02",
    title: "Custom web applications",
    description:
      "Online tools built around how your business actually works: customer portals, booking systems, dashboards, internal tools and online stores with secure accounts and payment processing.",
  },
  {
    number: "03",
    title: "Mobile apps for iPhone and Android",
    description:
      "An app your customers can download to order, book, track or stay in touch with you. One app that works on both iPhone and Android, with push notifications and published to both app stores.",
  },
  {
    number: "04",
    title: "Cloud setup and modernization",
    description:
      "We move slow, outdated or on-premise systems to the cloud so they are faster, safer and cheaper to run. Automated backups, scaling for traffic spikes, and monitoring with alerts.",
  },
  {
    number: "05",
    title: "Integrations, automation and AI",
    description:
      "We connect the tools you already use and remove repetitive manual work. From linking your CRM to your website, to AI chat assistants and smart search.",
  },
];

const benefits = [
  {
    title: "More customers and sales",
    description:
      "A website and app that are easy to find, fast to load and simple to buy from.",
  },
  {
    title: "Less manual work",
    description:
      "Automating bookings, invoices, reports and data entry frees your team for work that matters.",
  },
  {
    title: "Lower running costs",
    description:
      "Well-built cloud systems cost less to host and break less often.",
  },
  {
    title: "Security you can trust",
    description:
      "We follow the same security practices used at large tech companies: encrypted data, secure logins and regular updates.",
  },
  {
    title: "Room to grow",
    description:
      "Systems built to handle 10 customers or 10,000, without starting over.",
  },
  {
    title: "Clear decisions",
    description:
      "Dashboards that show your sales, customers and operations in one place.",
  },
];

const process = [
  {
    step: "1",
    title: "Discovery call",
    description:
      "We learn about your business, goals and budget. Free, with no obligation.",
  },
  {
    step: "2",
    title: "Plan and proposal",
    description:
      "We recommend the right solution and give you a clear scope, timeline and price.",
  },
  {
    step: "3",
    title: "Design",
    description:
      "You see how your website or app will look and work before any code is written.",
  },
  {
    step: "4",
    title: "Build in short cycles",
    description:
      "We deliver working pieces every 1 to 2 weeks, so you can give feedback early and often.",
  },
  {
    step: "5",
    title: "Test and launch",
    description:
      "We test on real devices and browsers, then launch with zero or minimal downtime.",
  },
  {
    step: "6",
    title: "Support and growth",
    description:
      "After launch, we monitor, maintain and improve your system as your business grows.",
  },
];

const whyUs = [
  "Our engineers built and ran systems at Microsoft and Amazon, serving millions of users.",
  "10+ years of hands-on delivery across web, mobile and cloud projects.",
  "We speak business, not jargon. We explain options in plain language so you can make confident decisions.",
  "You own everything. Your code, your data and your accounts belong to you.",
  "A partner, not a vendor. We stay with you after launch and grow your systems as your business grows.",
];

export const AboutPage = () => (
  <>
  <div className="relative pt-24 overflow-hidden">
      <div
        className="pointer-events-none fixed inset-0 flex items-center justify-center z-0"
        aria-hidden="true"
      >
        <img
          src={`${basePath}/logo.svg`}
          alt=""
          className="w-[50%] max-w-2xl opacity-[0.04] dark:invert"
        />
      </div>

      <div className="relative z-10">
        {/* Hero */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <p className="text-sm text-muted font-medium">About us</p>
              <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
                Who we are
              </h1>
              <p className="text-muted text-base leading-relaxed mt-6">
                Arcline Build is a software development team made up of former
                Microsoft and Amazon engineers. Together we bring more than 10
                years of experience designing, building and running web and
                mobile applications used by millions of people.
              </p>
              <p className="text-muted text-base leading-relaxed mt-4">
                We spent years working on large, high-traffic systems where
                downtime, security gaps and slow pages were not an option. Now we
                bring that same level of engineering to small and mid-sized
                businesses, so you get big-tech quality without a big-tech
                budget.
              </p>
              <p className="text-foreground text-base leading-relaxed mt-4 font-medium">
                Our goal is simple: help you sell more, work faster and serve
                your customers better with software that is reliable, secure and
                built to grow with you.
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        {/* What we build */}
        <section className="py-20 px-6 bg-surface-alt">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight [&::first-letter]:text-accent">
                What we build
              </h2>
            </AnimateOnScroll>

            <div className="mt-12 space-y-10">
              {services.map((s, i) => (
                <AnimateOnScroll key={s.number} delay={i * 80}>
                  <div className="flex gap-5">
                    <span className="font-heading text-sm font-medium text-accent mt-1 shrink-0">
                      {s.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-medium">
                        {s.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mt-2">
                        {s.description}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* How we help */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight [&::first-letter]:text-accent">
                How we help your business
              </h2>
              <p className="text-muted text-sm leading-relaxed mt-4">
                Good software is not about code. It is about what it does for
                your business.
              </p>
            </AnimateOnScroll>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((b, i) => (
                <AnimateOnScroll key={b.title} delay={i * 80}>
                  <div className="border border-border rounded-xl p-5 transition-colors duration-200 hover:border-accent/40">
                    <h3 className="font-heading text-base font-medium">
                      {b.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mt-2">
                      {b.description}
                    </p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* How we work */}
        <section className="py-20 px-6 bg-surface-alt">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight [&::first-letter]:text-accent">
                How we work
              </h2>
              <p className="text-muted text-sm leading-relaxed mt-4">
                Every project follows a clear, step-by-step process, so you
                always know what is happening and what it costs.
              </p>
            </AnimateOnScroll>

            <div className="mt-10 space-y-6">
              {process.map((p, i) => (
                <AnimateOnScroll key={p.step} delay={i * 80}>
                  <div className="flex gap-5 items-start">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white text-sm font-medium shrink-0">
                      {p.step}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-medium">
                        {p.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mt-1">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            <AnimateOnScroll delay={500}>
              <p className="text-muted text-sm mt-8 border-l-2 border-accent pl-4">
                You get one point of contact, plain-language updates and no
                surprise bills.
              </p>
            </AnimateOnScroll>
          </div>
        </section>

        {/* Why Arcline Build */}
        <section className="py-20 px-6">
          <div className="mx-auto max-w-3xl">
            <AnimateOnScroll>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight [&::first-letter]:text-accent">
                Why Arcline Build
              </h2>
            </AnimateOnScroll>

            <ul className="mt-10 space-y-4">
              {whyUs.map((item, i) => (
                <AnimateOnScroll key={i} delay={i * 80}>
                  <li className="flex gap-3 items-start text-sm text-muted leading-relaxed">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                </AnimateOnScroll>
              ))}
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 bg-surface-alt">
          <div className="mx-auto max-w-3xl text-center">
            <AnimateOnScroll>
              <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight [&::first-letter]:text-accent">
                Let&apos;s build something together
              </h2>
              <p className="text-muted text-sm leading-relaxed mt-4 max-w-lg mx-auto">
                Whether you need a new website, a custom app, or help fixing a
                system that is holding you back, we would love to hear about it.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link
                  href="/#contact"
                  className="bg-foreground text-background text-sm font-medium px-8 py-3.5 rounded-lg transition-all duration-300 hover:bg-accent hover:scale-[1.02] active:scale-[0.98]"
                >
                  Book a free consultation
                </Link>
                <ContactIcons />
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      </div>
    </div>
    <Footer />
  </>
);
