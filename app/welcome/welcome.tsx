import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";
import Navbar from "~/Components/landing/Navbar";
import Hero from "~/Components/landing/Hero";
import SectionOne from "~/Components/landing/SectionOne";
import SectionTwo from "~/Components/landing/SectionTwo";
import PersonalitySection from "~/Components/landing/PersonalitySection";
import Explore from "~/Components/landing/Explore";
import Start from "~/Components/landing/Start";
import Footer from "~/Components/landing/Footer";
import MobileAppPromo from "~/Components/landing/Follow";

export function Welcome() {
  return (
    <div>
      <Navbar />
      <Hero />
      <SectionOne />
      <SectionTwo />
      <PersonalitySection />
      <Explore />
      <MobileAppPromo />
      <Footer />
    </div>
  );
}


