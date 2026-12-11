export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Arcline delivered exactly what we needed. The site is fast, looks great on every device, and our conversion rate improved within the first month.",
    name: "Sarah Chen",
    role: "Founder, Meridian Coffee",
  },
  {
    quote:
      "They rebuilt our site in three weeks. No scope creep, no surprise invoices. The kind of agency I wish I'd found years ago.",
    name: "Marcus Torres",
    role: "Director, Flux Fitness",
  },
  {
    quote:
      "What stood out was how well they understood our brand before writing a single line of code. The result feels like us.",
    name: "Anna Lindqvist",
    role: "Partner, Voss Architecture",
  },
];
