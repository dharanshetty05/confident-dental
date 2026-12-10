import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navbar";
import Treatments from "@/components/Treatments";
import TrustBar from "@/components/TrustBar";

export default function Home() {
  return (
    <>
      {/* <Navigation /> */}

      <main className="w-full overflow-x-clip">
        <Hero />
        <TrustBar />
        <Treatments />
      </main>
    </>
  );
}
