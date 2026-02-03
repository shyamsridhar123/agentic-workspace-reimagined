"use client";

import { ArrowRight, FileText, Brain, Search, Sparkles, Lock, Eye, Users, Bot, ChevronRight } from "lucide-react";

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

        {/* Column headers - visible on md+ */}
        <div className="hidden md:grid grid-cols-2 gap-8 mb-6">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-muted-foreground/50" />
            Before
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-primary uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-primary" />
            With Aria
          </div>
        </div>

        <div className="space-y-4">
          {comparisons.map((item, index) => (
            <div
              key={index}
              className="group relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8"
            >
              {/* Legacy Card */}
              <div className="relative p-5 sm:p-6 rounded-xl border border-border/50 bg-card/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-card/30">
                {/* Mobile label */}
                <div className="md:hidden flex items-center gap-2 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
                  Before
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-muted/50 shrink-0">
                    <item.legacy.icon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold mb-2 text-foreground/80 text-sm sm:text-base">
                      {item.legacy.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.legacy.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Arrow connector - desktop only */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-background border-2 border-primary/50 shadow-lg shadow-primary/20 group-hover:border-primary group-hover:shadow-primary/30 transition-all duration-300">
                  <ChevronRight className="w-5 h-5 text-primary" />
                </div>
              </div>

              {/* Mobile arrow */}
              <div className="flex md:hidden items-center justify-center -my-1">
                <div className="flex items-center justify-center w-8 h-8 rounded-full bg-background border border-primary/50">
                  <ArrowRight className="w-4 h-4 text-primary rotate-90" />
                </div>
              </div>

              {/* Agentic Card */}
              <div className="relative p-5 sm:p-6 rounded-xl border border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 backdrop-blur-sm transition-all duration-300 group-hover:border-primary/50 group-hover:from-primary/10 group-hover:to-primary/15 group-hover:shadow-lg group-hover:shadow-primary/5">
                {/* Mobile label */}
                <div className="md:hidden flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-wider mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  With Aria
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-primary/15 shrink-0">
                    <item.agentic.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold mb-2 text-foreground text-sm sm:text-base">
                      {item.agentic.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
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
