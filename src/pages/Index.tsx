import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { ArchitectureSection } from "@/components/ArchitectureSection";
import { DataFlowSection } from "@/components/DataFlowSection";
import { RiskHeatmap } from "@/components/RiskHeatmap";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { ImpactSection } from "@/components/ImpactSection";
import { FutureWorkSection } from "@/components/FutureWorkSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <ProblemSection />
        <ArchitectureSection />
        <DataFlowSection />
        <RiskHeatmap />
        <HowItWorksSection />
        <ImpactSection />
        <FutureWorkSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
