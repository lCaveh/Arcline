export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

export const footerGroups: FooterLinkGroup[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Strategy & Branding", href: "#services" },
      { label: "Design & UX", href: "#services" },
      { label: "Website Building", href: "#services" },
      { label: "SEO & AI Search", href: "#services" },
      { label: "Testing & Tracking", href: "#services" },
      { label: "Conversion", href: "#services" },
      { label: "Ongoing Support", href: "#services" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" },
    ],
  },
];
