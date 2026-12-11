import type { Metadata } from "next";

export interface RootLayoutProps {
  children: React.ReactNode;
}

export const siteMetadata: Metadata = {
  metadataBase: new URL("https://lcaveh.github.io/Arcline"),
  title: {
    default: "Arcline Build | Professional Web Design & Development Studio",
    template: "%s | Arcline Build",
  },
  description:
    "Arcline Build is a professional web design and development studio. Custom websites, e-commerce stores, SEO, branding, and ongoing support. Based in Canada, serving businesses worldwide.",
  keywords: [
    "web design",
    "web development",
    "custom website",
    "e-commerce",
    "SEO",
    "branding",
    "landing page",
    "website redesign",
    "web development studio",
    "professional website",
    "small business website",
    "Canada web design",
  ],
  authors: [{ name: "Arcline Build" }],
  creator: "Arcline Build",
  publisher: "Arcline Build",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://lcaveh.github.io/Arcline",
    siteName: "Arcline Build",
    title: "Arcline Build | Professional Web Design & Development Studio",
    description:
      "Custom websites, e-commerce stores, SEO, branding, and ongoing support. Build your website. Grow your business.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Arcline Build — Web Development Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arcline Build | Professional Web Design & Development Studio",
    description:
      "Custom websites, e-commerce stores, SEO, branding, and ongoing support. Build your website. Grow your business.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://lcaveh.github.io/Arcline",
  },
};
