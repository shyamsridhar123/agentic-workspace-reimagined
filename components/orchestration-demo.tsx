"use client";

import { useState, useEffect } from "react";
import {
  CheckCircle2,
  Circle,
  Loader2,
  User,
  Bot,
  ArrowRight,
  MessageSquare,
  RotateCcw,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Step {
  id: string;
  agent: string;
  action: string;
  detail: string;
  status: "pending" | "active" | "complete";
  isHuman?: boolean;
  duration?: string;
}

const initialSteps: Step[] = [
  {
    id: "1",
    agent: "Marcus Williams, Partner",
    action: "Prepare a board-ready risk assessment for the Northwind acquisition",
    detail: "Intent captured from Teams conversation at 9:14 AM",
    status: "complete",
    isHuman: true,
  },
  {
    id: "2",
    agent: "Research Synthesizer",
    action: "Analyzing relevant internal documents and external market signals",
    detail: "Scanning 847 documents, 12 news sources, 3 regulatory databases",
    status: "pending",
    duration: "~45s",
  },
  {
    id: "3",
    agent: "Client Intelligence",
    action: "Retrieving Northwind relationship history and board preferences",
    detail: "14 past engagements, 23 executive interactions, CFO presentation style noted",
    status: "pending",
    duration: "~8s",
  },
  {
    id: "4",
    agent: "Knowledge Curator",
    action: "Assembling M&A risk framework components",
    detail: "Framework v4.2 + Healthcare sector addendum + Regulatory compliance module",
    status: "pending",
    duration: "~3s",
  },
  {
    id: "5",
    agent: "Project Steward",
    action: "Drafting assessment with governance compliance verification",
    detail: "Cross-referencing 4 similar successful assessments, applying Contoso QA standards",
    status: "pending",
    duration: "~62s",
  },
  {
    id: "6",
    agent: "Sarah Chen, Partner",
    action: "Human verification required before client delivery",
    detail: "Draft queued in Sarah's Aria review dashboard with 3-hour SLA",
    status: "pending",
    isHuman: true,
  },
];

export function OrchestrationDemo() {
  const [steps, setSteps] = useState(initialSteps);
  const [isRunning, setIsRunning] = useState(false);

  const runDemo = () => {
    setSteps(initialSteps);
    setIsRunning(true);
  };

  const resetDemo = () => {
    setSteps(initialSteps);
    setIsRunning(false);
  };

  useEffect(() => {
    if (!isRunning) return;

    const pendingIndex = steps.findIndex((s) => s.status === "pending");
    if (pendingIndex === -1) {
      setIsRunning(false);
      return;
    }

    // Set current to active
    const timer1 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s, i) => (i === pendingIndex ? { ...s, status: "active" } : s))
      );
    }, 300);

    // Set current to complete
    const timer2 = setTimeout(() => {
      setSteps((prev) =>
        prev.map((s, i) =>
          i === pendingIndex ? { ...s, status: "complete" } : s
        )
      );
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isRunning, steps]);

  const isComplete = steps.every((s) => s.status === "complete");

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-secondary/50 mb-4 sm:mb-6">
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm text-muted-foreground">
              Human-AI Co-Orchestration
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            See Aria in action
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 text-pretty px-2">
            Watch how a single intent from Partner Williams cascades through specialized 
            agents, with human experts in the loop for verification and quality assurance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={runDemo}
              disabled={isRunning}
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 text-sm sm:text-base w-full sm:w-auto justify-center"
            >
              {isRunning ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Orchestrating...
                </>
              ) : (
                <>
                  Run Demo <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            {isComplete && (
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-colors text-sm sm:text-base w-full sm:w-auto justify-center"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Orchestration flow */}
        <div className="relative p-4 sm:p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
          <div className="space-y-3 sm:space-y-4">
            {steps.map((step) => (
              <div
                key={step.id}
                className={cn(
                  "flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all duration-300",
                  step.status === "active" && "bg-primary/5 border border-primary/20",
                  step.status === "complete" && "opacity-80",
                  step.status === "pending" && "opacity-40"
                )}
              >
                {/* Status icon */}
                <div className="pt-0.5 shrink-0">
                  {step.status === "complete" ? (
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                  ) : step.status === "active" ? (
                    <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary animate-spin" />
                  ) : (
                    <Circle className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-1">
                    {/* Agent badge */}
                    <div
                      className={cn(
                        "inline-flex items-center gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm w-fit",
                        step.isHuman
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-primary/10 text-primary"
                      )}
                    >
                      {step.isHuman ? (
                        <User className="w-3 h-3" />
                      ) : (
                        <Bot className="w-3 h-3" />
                      )}
                      {step.agent}
                    </div>
                    {step.duration && !step.isHuman && (
                      <span className="text-[10px] sm:text-xs text-muted-foreground">{step.duration}</span>
                    )}
                  </div>

                  {/* Action */}
                  <p
                    className={cn(
                      "text-xs sm:text-sm mb-1",
                      step.status === "active"
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {step.action}
                  </p>

                  {/* Detail */}
                  <p className="text-[10px] sm:text-xs text-muted-foreground/70">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Completion message */}
          {isComplete && (
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-xl bg-emerald-400/10 border border-emerald-400/20">
              <div className="flex items-start sm:items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
                <div>
                  <span className="text-emerald-400 font-medium text-sm sm:text-base block">
                    Risk assessment ready for partner review
                  </span>
                  <span className="text-emerald-400/70 text-xs sm:text-sm">
                    Total orchestration time: 2 minutes 18 seconds | 4 agents coordinated | Full audit trail preserved
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
