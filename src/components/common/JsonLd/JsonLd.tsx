const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Arcline Build",
  url: "https://lcaveh.github.io/Arcline",
  logo: "https://lcaveh.github.io/Arcline/og-image.png",
  description:
    "Professional web design and development studio. Custom websites, e-commerce stores, SEO, branding, and ongoing support.",
  telephone: "+1-437-661-1916",
  email: "salemiafsh@gmail.com",
  priceRange: "$$",
  areaServed: {
    "@type": "Country",
    name: "Canada",
  },
  knowsAbout: [
    "Web Design",
    "Web Development",
    "E-Commerce",
    "SEO",
    "Branding",
    "Content Strategy",
    "UI/UX Design",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Design Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Starter Website",
          description:
            "Static website with up to 5 pages, custom design, mobile-friendly layout, contact form, and basic SEO.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Website",
          description:
            "Dynamic website with up to 10 pages, CMS, blog integration, quote request forms, and SEO optimization.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Premium Website",
          description:
            "Advanced website with up to 20 pages, online booking system, CRM integration, and advanced custom features.",
        },
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Arcline Build",
  url: "https://lcaveh.github.io/Arcline",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://lcaveh.github.io/Arcline/?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export const JsonLd = () => (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(websiteSchema),
      }}
    />
  </>
);
