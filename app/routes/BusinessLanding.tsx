import BusinessSearchMap from "~/Components/business-landing/BusinessSearch";
import Navbar from "~/Components/landing/Navbar";
import Footer from "~/Components/landing/Footer";
import GetStarted from "~/Components/business-landing/GetStarted";
import WhyLocalNotes from "~/Components/business-landing/WhyLocalNotes";
import FAQ from "~/Components/business-landing/FAQ";


export default function BusinessLanding() {
  return (
    <div>
      <Navbar />
      <BusinessSearchMap />
      <GetStarted />
      <WhyLocalNotes />
      <FAQ />
      <Footer />
    </div>
  );
}


