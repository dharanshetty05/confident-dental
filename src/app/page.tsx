import FAQs from "@/components/FAQs";
import FinalCTA from "@/components/FinalCTA";
import { Hero } from "@/components/Hero";
import Locations from "@/components/Locations";
import { Navigation } from "@/components/Navbar";
import { Testimonials } from "@/components/Testimonials";
import Treatments from "@/components/Treatments";
import TrustBar from "@/components/TrustBar";
import { WhyUs } from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      {/* <Navigation /> */}

      <main className="w-full overflow-x-clip">
        <Hero />
        <TrustBar />
        <Treatments />
        <WhyUs />
        <Testimonials />
        <Locations />
        <FAQs />
        <FinalCTA />
      </main>
    </>
  );
}
