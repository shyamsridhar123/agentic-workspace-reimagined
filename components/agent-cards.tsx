"use client";

import { useState } from "react";
import {
  Search,
  BarChart3,
  Users,
  BookOpen,
  ChevronRight,
  Zap,
  Clock,
  CheckCircle2,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const agents = [
  {
    id: "research",
    name: "Research Synthesizer",
    description:
      "Monitors internal knowledge base, external news feeds, and regulatory updates to draft comprehensive briefs grounded in Contoso IP",
    icon: Search,
    status: "active",
    tasksCompleted: 12847,
    color: "text-emerald-400",
    bgColor: "bg-emerald-400/10",
    metrics: {
      accuracy: "97.3%",
      avgResponse: "~45s",
      documentsScanned: "3.2M",
    },
    recentTasks: [
      "Synthesized 47 documents for Northwind due diligence",
      "Flagged new SEC filing relevant to Alpine Industries engagement",
      "Generated competitive landscape brief for Fabrikam proposal",
    ],
  },
  {
    id: "project",
    name: "Project Steward",
    description:
      "Predicts resource bottlenecks, reallocates staffing, updates forecasts, and maintains delivery timelines across all active engagements",
    icon: BarChart3,
    status: "active",
    tasksCompleted: 8243,
    color: "text-primary",
    bgColor: "bg-primary/10",
    metrics: {
      accuracy: "94.8%",
      avgResponse: "~12s",
      projectsMonitored: "847",
    },
    recentTasks: [
      "Recommended staffing shift for Woodgrove transformation",
      "Updated Q2 revenue forecast based on pipeline changes",
      "Flagged potential scope creep on Tailspin engagement",
    ],
  },
  {
    id: "client",
    name: "Client Intelligence Agent",
    description:
      "Surfaces relationship history, engagement patterns, executive preferences, and proactive opportunity signals before every client interaction",
    icon: Users,
    status: "monitoring",
    tasksCompleted: 5621,
    color: "text-amber-400",
    bgColor: "bg-amber-400/10",
    metrics: {
      accuracy: "96.1%",
      avgResponse: "~8s",
      clientsTracked: "2,847",
    },
    recentTasks: [
      "Prepared briefing deck for CFO Williams meeting",
      "Identified cross-sell opportunity with Litware Inc",
      "Alerted team to Contoso Cloud executive departure",
    ],
  },
  {
    id: "curator",
    name: "Knowledge Curator",
    description:
      "Continuously refines the knowledge graph—tagging new deliverables, linking methodologies, deprecating stale content, and ensuring IP quality",
    icon: BookOpen,
    status: "active",
    tasksCompleted: 24156,
    color: "text-rose-400",
    bgColor: "bg-rose-400/10",
    metrics: {
      accuracy: "99.2%",
      avgResponse: "~3s",
      entitiesCurated: "186K",
    },
    recentTasks: [
      "Linked new M&A playbook to 23 historical engagements",
      "Deprecated outdated GDPR compliance framework v2.1",
      "Tagged 847 deliverables from Q4 engagements",
    ],
  },
];

export function AgentCards() {
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);

  return (
    <section id="agents" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-secondary/50 mb-4 sm:mb-6">
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm text-muted-foreground">
              Contoso Agentic Workforce
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Meet your silicon colleagues
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-2">
            Specialized AI agents with first-class identity, scoped permissions, 
            and full audit trails—working alongside our 2,400 human consultants 24/7.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
          {agents.map((agent) => (
            <button
              type="button"
              key={agent.id}
              onClick={() =>
                setSelectedAgent(
                  selectedAgent === agent.id ? null : agent.id
                )
              }
              className={cn(
                "group relative p-4 sm:p-6 rounded-2xl border text-left transition-all duration-300",
                selectedAgent === agent.id
                  ? "border-primary bg-card"
                  : "border-border bg-card/50 hover:bg-card hover:border-border/80"
              )}
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className={cn("p-2 sm:p-3 rounded-xl shrink-0", agent.bgColor)}>
                  <agent.icon className={cn("w-5 h-5 sm:w-6 sm:h-6", agent.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 sm:gap-3 mb-2 flex-wrap">
                    <h3 className="font-semibold text-base sm:text-lg text-foreground">{agent.name}</h3>
                    <div
                      className={cn(
                        "flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs shrink-0",
                        agent.status === "active"
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-amber-400/10 text-amber-400"
                      )}
                    >
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          agent.status === "active"
                            ? "bg-emerald-400"
                            : "bg-amber-400"
                        )}
                      />
                      {agent.status}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-none">
                    {agent.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      {agent.tasksCompleted.toLocaleString()} tasks completed
                    </span>
                    <ChevronRight
                      className={cn(
                        "w-4 h-4 text-muted-foreground transition-transform",
                        selectedAgent === agent.id && "rotate-90"
                      )}
                    />
                  </div>
                </div>
              </div>

              {/* Expanded state */}
              {selectedAgent === agent.id && (
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-border">
                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                    <div className="text-center p-2 sm:p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span className="text-base sm:text-xl font-bold text-foreground">{agent.metrics.accuracy}</span>
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">Accuracy</div>
                    </div>
                    <div className="text-center p-2 sm:p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <Clock className="w-3 h-3 text-primary" />
                        <span className="text-base sm:text-xl font-bold text-foreground">{agent.metrics.avgResponse}</span>
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">Avg. Response</div>
                    </div>
                    <div className="text-center p-2 sm:p-3 rounded-lg bg-secondary/50">
                      <div className="flex items-center justify-center gap-1 mb-1">
                        <TrendingUp className="w-3 h-3 text-amber-400" />
                        <span className="text-base sm:text-xl font-bold text-foreground">{Object.values(agent.metrics)[2]}</span>
                      </div>
                      <div className="text-[10px] sm:text-xs text-muted-foreground">{Object.keys(agent.metrics)[2].replace(/([A-Z])/g, ' $1').trim()}</div>
                    </div>
                  </div>

                  {/* Recent tasks */}
                  <div>
                    <h4 className="text-xs font-medium text-muted-foreground mb-2 sm:mb-3 uppercase tracking-wide">Recent Activity</h4>
                    <div className="space-y-2">
                      {agent.recentTasks.map((task, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/80">
                          <span className="w-1 h-1 rounded-full bg-primary mt-1.5 shrink-0" />
                          <span>{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
