import { Hero } from "@/components/sections/Hero/Hero";
import { Services } from "@/components/sections/Services/Services";
import { Process } from "@/components/sections/Process/Process";
import { Pricing } from "@/components/sections/Pricing/Pricing";
import { Portfolio } from "@/components/sections/Portfolio/Portfolio";
import { LogoAnimations } from "@/components/sections/LogoAnimations/LogoAnimations";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { Contact } from "@/components/sections/Contact/Contact";
import { Footer } from "@/components/sections/Footer/Footer";

export const HomePage = () => (
  <>
    <Hero />
    <Services />
    <Process />
    <Pricing />
    <Portfolio />
    <LogoAnimations />
    <Testimonials />
    <Contact />
    <Footer />
  </>
);
