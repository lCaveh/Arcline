import Link from "next/link";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll/AnimateOnScroll";
import { tiers, supportPlans } from "./types";

export const Pricing = () => (
  <section id="pricing" className="py-28 px-6">
    <div className="mx-auto max-w-6xl">
      <AnimateOnScroll>
        <p className="text-sm text-muted font-medium">Pricing</p>
        <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight mt-2 [&::first-letter]:text-accent">
          Transparent pricing, no surprises
        </h2>
        <p className="text-muted text-sm leading-relaxed mt-3 max-w-lg">
          Build your website. Grow your business.
        </p>
      </AnimateOnScroll>

      {/* Pricing tiers */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        {tiers.map((tier, i) => (
          <AnimateOnScroll key={tier.name} delay={i * 100} className="h-full">
            <div className="group relative flex flex-col p-8 rounded-2xl bg-surface border border-border transition-all duration-300 hover:border-accent hover:shadow-[0_4px_24px_rgba(242,101,34,0.08)] hover:-translate-y-1 h-full">
              <p className="font-heading text-sm font-semibold uppercase tracking-wide">
                {tier.name}
              </p>
              <p className="text-sm text-muted mt-0.5">{tier.subtitle}</p>

              <p className="text-accent font-semibold text-sm mt-5">
                {tier.discount}
              </p>
              <p className="font-heading text-4xl font-semibold mt-1 tracking-tight">
                {tier.price}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-muted/60 line-through">
                  {tier.originalPrice}
                </span>
              </div>
              <p className="text-accent text-xs font-medium mt-0.5">
                {tier.savings}
              </p>

              <ul className="mt-6 space-y-3 flex-1">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-muted"
                  >
                    <svg
                      className="w-4 h-4 mt-0.5 shrink-0 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="mt-8 block text-center text-sm font-medium px-6 py-3 rounded-lg bg-foreground text-background transition-all duration-300 hover:bg-accent active:scale-[0.98]"
              >
                {tier.cta}
              </Link>
            </div>
          </AnimateOnScroll>
        ))}
      </div>

      {/* Monthly support plans */}
      <AnimateOnScroll>
        <div className="mt-16 max-w-2xl">
          <h3 className="font-heading text-lg font-semibold uppercase tracking-wide">
            Monthly support plans
          </h3>
          <div className="mt-4 divide-y divide-border">
            {supportPlans.map((plan) => (
              <div
                key={plan.name}
                className="flex items-center justify-between py-4"
              >
                <span className="text-sm">{plan.name}</span>
                <span className="font-heading text-sm font-semibold">
                  {plan.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </AnimateOnScroll>

      {/* Offer banner */}
      <AnimateOnScroll>
        <div className="mt-14 rounded-2xl bg-surface-alt border border-border p-8 text-center">
          <p className="font-heading text-lg font-semibold uppercase tracking-wide text-accent">
            Limited-time Boxing Day offer
          </p>
          <p className="text-sm text-muted mt-2">
            Offer valid through December 31, 2026.
          </p>
          <p className="text-sm font-semibold mt-2">
            50% deposit | 50% before final delivery
          </p>
          <p className="text-xs text-muted mt-4 max-w-xl mx-auto">
            All prices in CAD. Applicable taxes, domain registration and
            third-party fees are extra. Discount applies to website design only.
          </p>
        </div>
      </AnimateOnScroll>
    </div>
  </section>
);
