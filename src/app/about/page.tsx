import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage/AboutPage";

export const metadata: Metadata = {
  title: "About",
  description:
    "Arcline Build is a software development team of former Microsoft and Amazon engineers. 10+ years building websites, apps, and cloud systems for businesses across Canada.",
  alternates: {
    canonical: "https://lcaveh.github.io/Arcline/about",
  },
};

export default function About() {
  return <AboutPage />;
}
