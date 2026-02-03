"use client";

import { ArrowRight, ArrowDown, FileText, Brain, Search, Sparkles, Lock, Eye, Users, Bot } from "lucide-react";

const comparisons = [
  {
    legacy: {
      icon: FileText,
      title: "SharePoint document libraries",
      description: "3.2M files across 847 team sites, average search takes 12 minutes to find the right version",
    },
    agentic: {
      icon: Brain,
      title: "Unified knowledge graph",
      description: "186,000 entities (clients, projects, experts, methodologies) with semantic relationships enabling instant contextual retrieval",
    },
  },
  {
    legacy: {
      icon: Search,
      title: "Keyword search & manual review",
      description: "Consultants spend 23% of billable time finding and synthesizing information from past engagements",
    },
    agentic: {
      icon: Sparkles,
      title: "Goal-driven agent orchestration",
      description: "State your objective, Aria coordinates specialist agents to synthesize, draft, and prepare deliverables with full provenance",
    },
  },
  {
    legacy: {
      icon: Users,
      title: "Portal navigation & self-service",
      description: "14 different internal systems, 6 login credentials, inconsistent user experiences across practice areas",
    },
    agentic: {
      icon: Bot,
      title: "Ambient intelligence layer",
      description: "Proactive insights surface automatically based on your current context, client meetings, and project timelines",
    },
  },
  {
    legacy: {
      icon: Lock,
      title: "Static role-based permissions",
      description: "Binary access controls that don't adapt to engagement context or confidentiality requirements",
    },
    agentic: {
      icon: Eye,
      title: "Dynamic permission fabric",
      description: "Context-aware access where both human consultants and AI agents operate within auditable, engagement-specific boundaries",
    },
  },
];

export function ShiftComparison() {
  return (
    <section id="platform" className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-transparent via-card/30 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            The paradigm shift at Contoso
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-2">
            From fragmented knowledge silos to a living intelligence fabric—transforming 
            how our 2,400 consultants create and deliver value.
          </p>
        </div>

        <div className="grid gap-3 sm:gap-4">
          {comparisons.map((item, index) => (
            <div
              key={index}
              className="group grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-3 sm:gap-4 items-stretch"
            >
              {/* Legacy */}
              <div className="p-4 sm:p-6 rounded-xl border border-border bg-card/30 opacity-70 group-hover:opacity-90 transition-opacity">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2 rounded-lg bg-muted shrink-0">
                    <item.legacy.icon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium mb-1 text-foreground text-sm sm:text-base">{item.legacy.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.legacy.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex items-center justify-center w-10 sm:w-12 h-10 sm:h-12 rounded-full border border-border bg-card self-center">
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <div className="flex md:hidden items-center justify-center w-8 h-8 rounded-full border border-border bg-card mx-auto">
                <ArrowDown className="w-4 h-4 text-primary" />
              </div>

              {/* Agentic */}
              <div className="p-4 sm:p-6 rounded-xl border border-primary/30 bg-card/50 group-hover:border-primary/50 transition-colors">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                    <item.agentic.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium mb-1 text-foreground text-sm sm:text-base">{item.agentic.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      {item.agentic.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
