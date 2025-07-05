import Header from "@/components/ui/header";
import Hero from "@/components/sections/hero";
import ProblemAgitation from "@/components/sections/problem-agitation";
import SolutionPositioning from "@/components/sections/solution-positioning";
import HowItWorks from "@/components/sections/how-it-works";
import Features from "@/components/sections/features";
import Benefits from "@/components/sections/benefits";
import SocialProof from "@/components/sections/social-proof";
import ObjectionHandling from "@/components/sections/objection-handling";
import Pricing from "@/components/sections/pricing";
import FAQ from "@/components/sections/faq";
import FinalCTA from "@/components/sections/final-cta";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProblemAgitation />
        <SolutionPositioning />
        <HowItWorks />
        <Features />
        <Benefits />
        <SocialProof />
        <ObjectionHandling />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
