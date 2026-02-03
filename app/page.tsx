import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ShiftComparison } from "@/components/shift-comparison";
import { KnowledgeGraph } from "@/components/knowledge-graph";
import { AgentCards } from "@/components/agent-cards";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { OrchestrationDemo } from "@/components/orchestration-demo";
import { ImplementationPath } from "@/components/implementation-path";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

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
