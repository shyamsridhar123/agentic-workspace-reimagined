import { Header } from "@/components/fabric/header";
import { HeroSection } from "@/components/fabric/hero-section";
import { ShiftComparison } from "@/components/fabric/shift-comparison";
import { KnowledgeGraph } from "@/components/fabric/knowledge-graph";
import { AgentCards } from "@/components/fabric/agent-cards";
import { CapabilitiesSection } from "@/components/fabric/capabilities-section";
import { OrchestrationDemo } from "@/components/fabric/orchestration-demo";
import { ImplementationPath } from "@/components/fabric/implementation-path";
import { CTASection } from "@/components/fabric/cta-section";
import { Footer } from "@/components/fabric/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ShiftComparison />
      <KnowledgeGraph />
      <AgentCards />
      <CapabilitiesSection />
      <OrchestrationDemo />
      <ImplementationPath />
      <CTASection />
      <Footer />
    </main>
  );
}
