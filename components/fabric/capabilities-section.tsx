"use client";

import { useState } from "react";
import {
  Lightbulb,
  Workflow,
  Bell,
  Zap,
  ChevronRight,
  FileText,
  Users,
  TrendingUp,
  Shield,
  Clock,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";

const capabilities = [
  {
    id: "amplification",
    title: "Expertise Amplification",
    icon: Lightbulb,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    description: "Transform individual expertise into firm-wide competitive advantage",
    features: [
      {
        title: "Consultant-Centered AI",
        icon: Users,
        description:
          "Aria ingests 15 years of Contoso proposals, pitch decks, and engagement notes to propose frameworks tailored to each client's unique context and history.",
        stats: { label: "Proposals analyzed", value: "24,847" },
      },
      {
        title: "Dynamic Methodology Assembly",
        icon: FileText,
        description:
          "Automatically assemble bespoke approaches from our 340+ modular, graph-linked methodology components based on engagement type, industry, and client maturity.",
        stats: { label: "Methodology components", value: "340+" },
      },
      {
        title: "Expert Matching Engine",
        icon: Target,
        description:
          "Surface the right internal experts based on skills, availability, past client relationships, and engagement success patterns—not just keyword matching.",
        stats: { label: "Expert profiles indexed", value: "2,400" },
      },
    ],
  },
  {
    id: "operations",
    title: "Autonomous Operations",
    icon: Workflow,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description: "Automate routine delivery operations while maintaining human oversight",
    features: [
      {
        title: "End-to-End Workflow Execution",
        icon: Workflow,
        description:
          "Aria receives client requests, drafts initial responses, routes for partner review, schedules follow-ups, and updates Salesforce—all within governance guardrails.",
        stats: { label: "Workflows automated", value: "127" },
      },
      {
        title: "Predictive Resource Orchestration",
        icon: TrendingUp,
        description:
          "Continuously monitor pipeline, utilization rates, and consultant skills to recommend staffing shifts 3 weeks before crunch points emerge.",
        stats: { label: "Bottlenecks prevented", value: "847" },
      },
      {
        title: "Quality Assurance Automation",
        icon: Shield,
        description:
          "Automated deliverable review against Contoso quality standards, client-specific requirements, and regulatory compliance checklists before human sign-off.",
        stats: { label: "QA checks performed", value: "12.4K" },
      },
    ],
  },
  {
    id: "intelligence",
    title: "Client Intelligence",
    icon: Bell,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    description: "Proactive insights that strengthen every client relationship",
    features: [
      {
        title: "Signals Over Searches",
        icon: Bell,
        description:
          "Continuously monitor client news, earnings calls, executive changes, and market movements to surface 'reach out now' moments before competitors notice.",
        stats: { label: "Client signals tracked", value: "2,847" },
      },
      {
        title: "Relationship Intelligence",
        icon: Users,
        description:
          "Before every meeting, receive comprehensive briefings on relationship history, past engagement outcomes, executive preferences, and potential sensitivities.",
        stats: { label: "Briefings generated", value: "4,200/mo" },
      },
      {
        title: "Opportunity Detection",
        icon: Clock,
        description:
          "Identify cross-sell and upsell opportunities based on client growth patterns, industry trends, and successful similar engagements across Contoso.",
        stats: { label: "Opportunities surfaced", value: "$47M" },
      },
    ],
  },
];

export function CapabilitiesSection() {
  const [activeCapability, setActiveCapability] = useState(capabilities[0].id);

  const active = capabilities.find((c) => c.id === activeCapability)!;

  return (
    <section id="capabilities" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-secondary/50 mb-4 sm:mb-6">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm text-muted-foreground">
              Platform Capabilities
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Purpose-built for Contoso
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-2">
            Transform how our consultants create, deliver, and capture value across 
            every engagement—from initial pitch to final deliverable.
          </p>
        </div>

        <div className="grid lg:grid-cols-[280px,1fr] gap-4 sm:gap-8">
          {/* Tab navigation */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0">
            {capabilities.map((capability) => (
              <button
                type="button"
                key={capability.id}
                onClick={() => setActiveCapability(capability.id)}
                className={cn(
                  "flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl text-left transition-all shrink-0 lg:shrink lg:w-full min-w-[200px] lg:min-w-0",
                  activeCapability === capability.id
                    ? "bg-card border border-primary/30"
                    : "hover:bg-card/50 border border-transparent"
                )}
              >
                <div className={cn("p-2 rounded-lg shrink-0", capability.bgColor)}>
                  <capability.icon className={cn("w-4 h-4 sm:w-5 sm:h-5", capability.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3
                    className={cn(
                      "font-medium transition-colors text-sm sm:text-base whitespace-nowrap lg:whitespace-normal",
                      activeCapability === capability.id
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {capability.title}
                  </h3>
                  <p className="text-xs text-muted-foreground hidden lg:block mt-1 line-clamp-2">
                    {capability.description}
                  </p>
                </div>
                <ChevronRight
                  className={cn(
                    "w-4 h-4 transition-transform shrink-0 hidden lg:block",
                    activeCapability === capability.id
                      ? "text-primary rotate-90"
                      : "text-muted-foreground"
                  )}
                />
              </button>
            ))}
          </div>

          {/* Content area */}
          <div className="relative p-4 sm:p-8 rounded-2xl border border-border bg-card/50">
            <div className="absolute top-0 right-0 w-32 sm:w-64 h-32 sm:h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
              <div className="flex items-center gap-3 sm:gap-4 mb-6 sm:mb-8">
                <div className={cn("p-2 sm:p-3 rounded-xl", active.bgColor)}>
                  <active.icon className={cn("w-5 h-5 sm:w-6 sm:h-6", active.color)} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">{active.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">{active.description}</p>
                </div>
              </div>

              <div className="grid gap-3 sm:gap-4">
                {active.features.map((feature, index) => (
                  <div
                    key={index}
                    className="p-4 sm:p-6 rounded-xl border border-border bg-background/50"
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="p-2 rounded-lg bg-secondary shrink-0">
                        <feature.icon className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 mb-2">
                          <h4 className="font-semibold text-foreground text-sm sm:text-base">{feature.title}</h4>
                          <div className="flex items-center gap-2 text-xs">
                            <span className="text-muted-foreground">{feature.stats.label}:</span>
                            <span className="font-semibold text-primary">{feature.stats.value}</span>
                          </div>
                        </div>
                        <p className="text-xs sm:text-sm text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
