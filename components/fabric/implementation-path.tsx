"use client";

import { Database, Bot, Shield, Repeat, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const phases = [
  {
    number: "01",
    icon: Database,
    title: "Graph-First Migration",
    status: "complete",
    timeline: "Q3 2024",
    description:
      "Extracted 186,000 entities from SharePoint, Salesforce, and legacy systems into unified knowledge graph using LLM-based entity extraction and human validation.",
    results: [
      "3.2M documents indexed",
      "15 years of engagement history linked",
      "847 methodology components structured",
    ],
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    number: "02",
    icon: Bot,
    title: "Agentic Sandboxes",
    status: "complete",
    timeline: "Q4 2024",
    description:
      "Deployed pilot agents with narrow scopes across M&A and Strategy practices—full auditability, partner oversight, gradual autonomy expansion.",
    results: [
      "4 specialized agents deployed",
      "Research Synthesizer: 98% accuracy",
      "12,000+ tasks completed in pilot",
    ],
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
  },
  {
    number: "03",
    icon: Shield,
    title: "Identity & Governance",
    status: "active",
    timeline: "Q1 2025",
    description:
      "Establishing Agentic Users with scoped permissions, engagement-specific access controls, and comprehensive audit logging for regulatory compliance.",
    results: [
      "Human + agent audit trails unified",
      "Client confidentiality boundaries enforced",
      "SOC 2 Type II certification in progress",
    ],
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
  },
  {
    number: "04",
    icon: Repeat,
    title: "Knowledge-as-a-Service",
    status: "upcoming",
    timeline: "Q3 2025",
    description:
      "Transitioning select offerings from billable-hour models to subscription-based Knowledge-as-a-Service where Aria delivers recurring client value.",
    results: [
      "Continuous compliance monitoring",
      "Proactive market intelligence",
      "Automated quarterly business reviews",
    ],
    color: "text-rose-400",
    bgColor: "bg-rose-400/10",
  },
];

export function ImplementationPath() {
  return (
    <section id="implementation" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Contoso&apos;s transformation roadmap
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-2">
            A phased implementation approach—from knowledge graph foundation 
            to full agentic operations—with measurable outcomes at each stage.
          </p>
        </div>

        <div className="relative">
          {/* Connection line - desktop */}
          <div className="absolute top-1/2 left-0 right-0 h-px bg-border hidden lg:block" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {phases.map((phase) => (
              <div key={phase.number} className="relative">
                {/* Number badge */}
                <div
                  className={cn(
                    "absolute -top-3 sm:-top-4 left-4 sm:left-6 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold z-10",
                    phase.bgColor,
                    phase.color
                  )}
                >
                  {phase.number}
                </div>

                <div className="h-full pt-5 sm:pt-6 p-4 sm:p-6 rounded-2xl border border-border bg-card/50 hover:bg-card transition-colors">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className={cn("p-2 sm:p-3 rounded-xl", phase.bgColor)}>
                      <phase.icon className={cn("w-5 h-5 sm:w-6 sm:h-6", phase.color)} />
                    </div>
                    <div className={cn(
                      "flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs",
                      phase.status === "complete" && "bg-emerald-400/10 text-emerald-400",
                      phase.status === "active" && "bg-amber-400/10 text-amber-400",
                      phase.status === "upcoming" && "bg-muted text-muted-foreground"
                    )}>
                      {phase.status === "complete" && <CheckCircle2 className="w-3 h-3" />}
                      {phase.timeline}
                    </div>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2 text-foreground">{phase.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4">
                    {phase.description}
                  </p>
                  <div className="space-y-1.5 sm:space-y-2">
                    {phase.results.map((result, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[10px] sm:text-xs">
                        <span className={cn("w-1 h-1 rounded-full mt-1.5 shrink-0", phase.status === "upcoming" ? "bg-muted-foreground" : phase.color.replace("text-", "bg-"))} />
                        <span className="text-foreground/80">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
