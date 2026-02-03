"use client";

import { useState, useEffect, useCallback } from "react";
import {
  ArrowRight,
  Sparkles,
  Command,
  Search,
  FileText,
  Users,
  Brain,
  CheckCircle2,
  Loader2,
  X,
  ChevronRight,
  Zap,
  Database,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface AgentTask {
  id: string;
  agent: string;
  icon: React.ReactNode;
  task: string;
  status: "waiting" | "running" | "complete";
  detail?: string;
  color: string;
}

interface OrchestrationStep {
  title: string;
  description: string;
}

export function HeroSection() {
  const [intent, setIntent] = useState("");
  const [isOrchestrating, setIsOrchestrating] = useState(false);
  const [currentPhase, setCurrentPhase] = useState(0);
  const [agentTasks, setAgentTasks] = useState<AgentTask[]>([]);
  const [orchestrationComplete, setOrchestrationComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const exampleIntents = [
    "Prepare a board-ready risk assessment for the Northwind acquisition",
    "Find senior consultants with healthcare M&A experience available next month",
    "Draft a proposal based on our successful Fabrikam transformation",
    "Brief me on Alpine Industries before tomorrow's steering committee",
  ];

  const phases: OrchestrationStep[] = [
    { title: "Analyzing Intent", description: "Understanding your goal and required outcomes..." },
    { title: "Orchestrating Agents", description: "Activating specialized agents for this task..." },
    { title: "Gathering Intelligence", description: "Searching knowledge graph and documents..." },
    { title: "Synthesizing Results", description: "Combining insights into actionable output..." },
  ];

  const getAgentTasksForIntent = useCallback((intentText: string): AgentTask[] => {
    if (intentText.toLowerCase().includes("risk assessment") || intentText.toLowerCase().includes("northwind")) {
      return [
        { id: "1", agent: "Research Synthesizer", icon: <Search className="w-4 h-4" />, task: "Scanning M&A risk frameworks and precedents", status: "waiting", color: "text-blue-400", detail: "Found 23 relevant case studies" },
        { id: "2", agent: "Document Analyst", icon: <FileText className="w-4 h-4" />, task: "Analyzing Northwind financial statements", status: "waiting", color: "text-emerald-400", detail: "Processed 847 pages of documentation" },
        { id: "3", agent: "Expert Finder", icon: <Users className="w-4 h-4" />, task: "Identifying internal M&A specialists", status: "waiting", color: "text-purple-400", detail: "Located 5 senior partners with relevant experience" },
        { id: "4", agent: "Risk Modeler", icon: <Brain className="w-4 h-4" />, task: "Building comprehensive risk matrix", status: "waiting", color: "text-orange-400", detail: "Generated 12 risk categories with mitigations" },
      ];
    } else if (intentText.toLowerCase().includes("consultant") || intentText.toLowerCase().includes("healthcare")) {
      return [
        { id: "1", agent: "Talent Graph", icon: <Users className="w-4 h-4" />, task: "Querying consultant expertise profiles", status: "waiting", color: "text-purple-400", detail: "Matched 47 potential consultants" },
        { id: "2", agent: "Availability Checker", icon: <Database className="w-4 h-4" />, task: "Cross-referencing project schedules", status: "waiting", color: "text-cyan-400", detail: "18 consultants available next month" },
        { id: "3", agent: "Experience Analyzer", icon: <Brain className="w-4 h-4" />, task: "Ranking by healthcare M&A depth", status: "waiting", color: "text-orange-400", detail: "Top 8 candidates identified" },
      ];
    } else if (intentText.toLowerCase().includes("proposal") || intentText.toLowerCase().includes("fabrikam")) {
      return [
        { id: "1", agent: "Case Retriever", icon: <Search className="w-4 h-4" />, task: "Fetching Fabrikam engagement artifacts", status: "waiting", color: "text-blue-400", detail: "Retrieved 156 project documents" },
        { id: "2", agent: "Success Analyzer", icon: <Zap className="w-4 h-4" />, task: "Extracting key success factors", status: "waiting", color: "text-yellow-400", detail: "Identified 8 replicable patterns" },
        { id: "3", agent: "Proposal Drafter", icon: <FileText className="w-4 h-4" />, task: "Generating customized proposal", status: "waiting", color: "text-emerald-400", detail: "Draft ready for review" },
        { id: "4", agent: "Pricing Advisor", icon: <Database className="w-4 h-4" />, task: "Recommending competitive pricing", status: "waiting", color: "text-pink-400", detail: "Benchmark analysis complete" },
      ];
    } else if (intentText.toLowerCase().includes("brief") || intentText.toLowerCase().includes("alpine")) {
      return [
        { id: "1", agent: "Client Intelligence", icon: <Search className="w-4 h-4" />, task: "Compiling Alpine Industries profile", status: "waiting", color: "text-blue-400", detail: "Industry context loaded" },
        { id: "2", agent: "Relationship Mapper", icon: <Users className="w-4 h-4" />, task: "Mapping stakeholder connections", status: "waiting", color: "text-purple-400", detail: "12 key contacts identified" },
        { id: "3", agent: "News Aggregator", icon: <MessageSquare className="w-4 h-4" />, task: "Gathering recent developments", status: "waiting", color: "text-cyan-400", detail: "15 relevant news items" },
        { id: "4", agent: "Brief Generator", icon: <FileText className="w-4 h-4" />, task: "Creating executive summary", status: "waiting", color: "text-emerald-400", detail: "One-pager ready" },
      ];
    }
    return [
      { id: "1", agent: "Intent Analyzer", icon: <Brain className="w-4 h-4" />, task: "Parsing your request", status: "waiting", color: "text-orange-400", detail: "Understanding context" },
      { id: "2", agent: "Knowledge Scout", icon: <Search className="w-4 h-4" />, task: "Searching firm knowledge base", status: "waiting", color: "text-blue-400", detail: "Scanning relevant documents" },
      { id: "3", agent: "Response Synthesizer", icon: <FileText className="w-4 h-4" />, task: "Generating response", status: "waiting", color: "text-emerald-400", detail: "Preparing output" },
    ];
  }, []);

  const startOrchestration = useCallback(() => {
    if (!intent.trim()) return;
    
    setIsOrchestrating(true);
    setCurrentPhase(0);
    setOrchestrationComplete(false);
    setShowResults(false);
    setAgentTasks(getAgentTasksForIntent(intent));
  }, [intent, getAgentTasksForIntent]);

  useEffect(() => {
    if (!isOrchestrating) return;

    // Phase progression
    const phaseTimer = setInterval(() => {
      setCurrentPhase((prev) => {
        if (prev >= phases.length - 1) {
          clearInterval(phaseTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(phaseTimer);
  }, [isOrchestrating, phases.length]);

  useEffect(() => {
    if (!isOrchestrating || agentTasks.length === 0) return;

    // Agent task progression
    let taskIndex = 0;
    const taskTimer = setInterval(() => {
      setAgentTasks((prev) => {
        const updated = [...prev];
        
        // Set previous task to complete
        if (taskIndex > 0 && updated[taskIndex - 1]) {
          updated[taskIndex - 1].status = "complete";
        }
        
        // Set current task to running
        if (updated[taskIndex]) {
          updated[taskIndex].status = "running";
        }
        
        taskIndex++;
        
        // All tasks complete
        if (taskIndex > prev.length) {
          clearInterval(taskTimer);
          // Mark last task complete
          if (updated[prev.length - 1]) {
            updated[prev.length - 1].status = "complete";
          }
          setTimeout(() => {
            setOrchestrationComplete(true);
            setTimeout(() => setShowResults(true), 500);
          }, 500);
        }
        
        return updated;
      });
    }, 1200);

    return () => clearInterval(taskTimer);
  }, [isOrchestrating, agentTasks.length]);

  const resetOrchestration = () => {
    setIsOrchestrating(false);
    setCurrentPhase(0);
    setAgentTasks([]);
    setOrchestrationComplete(false);
    setShowResults(false);
  };

  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden pt-20 sm:pt-16">
      {/* Ambient glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[300px] sm:h-[450px] lg:h-[600px] bg-primary/20 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[200px] sm:w-[300px] lg:w-[400px] h-[200px] sm:h-[300px] lg:h-[400px] bg-accent/15 rounded-full blur-[80px] sm:blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-secondary/50 mb-6 sm:mb-8">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
          <span className="text-xs sm:text-sm text-muted-foreground">
            Contoso Services Agentic Workspace
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-4 sm:mb-6">
          <span className="text-balance">
            Your firm&apos;s collective
            <br />
            <span className="text-primary">intelligence, amplified.</span>
          </span>
        </h1>

        <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-12 text-pretty px-2">
          Aria is the ambient reasoning layer that connects Contoso&apos;s 2,400 consultants, 
          15 years of engagement history, and specialized AI agents into a unified intelligence 
          fabric. Goal and delegate—not find and navigate.
        </p>

        {/* Intent-driven interface */}
        <div className="relative max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
          <div className={`relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 p-2 sm:p-2 rounded-xl border bg-card/80 backdrop-blur-sm transition-all duration-300 ${isOrchestrating ? "border-primary/50 shadow-lg shadow-primary/10" : "border-border"}`}>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-muted-foreground shrink-0">
              <Command className="w-4 h-4" />
              <span className="text-sm font-medium">Intent</span>
            </div>
            <input
              type="text"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !isOrchestrating && startOrchestration()}
              placeholder="Describe your outcome..."
              disabled={isOrchestrating}
              className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground px-2 py-2 sm:py-0 min-w-0 disabled:opacity-50"
            />
            <Button 
              className="gap-2 w-full sm:w-auto shrink-0"
              onClick={startOrchestration}
              disabled={isOrchestrating || !intent.trim()}
            >
              {isOrchestrating ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Orchestrating...
                </>
              ) : (
                <>
                  Delegate <ArrowRight className="w-4 h-4" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Orchestration Panel */}
        {isOrchestrating && (
          <div className="max-w-3xl mx-auto mb-8 px-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="rounded-2xl border border-border bg-card/90 backdrop-blur-md overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border bg-secondary/30">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${orchestrationComplete ? "bg-emerald-500" : "bg-primary animate-pulse"}`} />
                  <span className="font-medium text-sm sm:text-base">
                    {orchestrationComplete ? "Orchestration Complete" : phases[currentPhase]?.title}
                  </span>
                </div>
                <button 
                  onClick={resetOrchestration}
                  className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
                  aria-label="Close orchestration panel"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>

              {/* Phase indicator */}
              <div className="px-4 sm:px-6 py-3 border-b border-border">
                <div className="flex items-center gap-2 mb-2">
                  {phases.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`flex-1 h-1 rounded-full transition-all duration-500 ${
                        idx < currentPhase ? "bg-primary" : 
                        idx === currentPhase ? "bg-primary/60 animate-pulse" : 
                        "bg-secondary"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  {phases[currentPhase]?.description}
                </p>
              </div>

              {/* Agent Tasks */}
              <div className="px-4 sm:px-6 py-4 space-y-3 max-h-[300px] overflow-y-auto">
                {agentTasks.map((task) => (
                  <div 
                    key={task.id}
                    className={`flex items-start gap-3 p-3 rounded-xl transition-all duration-500 ${
                      task.status === "running" 
                        ? "bg-primary/10 border border-primary/30" 
                        : task.status === "complete" 
                        ? "bg-emerald-500/10 border border-emerald-500/30" 
                        : "bg-secondary/30 border border-transparent"
                    }`}
                  >
                    <div className={`p-2 rounded-lg ${
                      task.status === "complete" ? "bg-emerald-500/20" : "bg-secondary"
                    }`}>
                      {task.status === "complete" ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      ) : task.status === "running" ? (
                        <Loader2 className={`w-4 h-4 animate-spin ${task.color}`} />
                      ) : (
                        <div className={task.color}>{task.icon}</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-sm font-medium ${task.color}`}>{task.agent}</span>
                        {task.status === "running" && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary animate-pulse">
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-0.5">{task.task}</p>
                      {task.status === "complete" && task.detail && (
                        <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          {task.detail}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Results Preview */}
              {showResults && (
                <div className="px-4 sm:px-6 py-4 border-t border-border bg-gradient-to-b from-emerald-500/5 to-transparent animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Results Ready
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Completed in 4.2 seconds
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-card border border-border">
                    <p className="text-sm text-foreground mb-3">
                      I&apos;ve prepared your requested output. Here&apos;s what was synthesized:
                    </p>
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        Executive Summary
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                        <Database className="w-3.5 h-3.5 text-emerald-400" />
                        Supporting Data
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                        <Users className="w-3.5 h-3.5 text-purple-400" />
                        Key Contacts
                      </span>
                    </div>
                    {/* Human-in-the-loop governance message */}
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-3">
                      <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-amber-400 font-medium">Partner Review Required</p>
                        <p className="text-[10px] text-amber-400/70">Queued for verification before client delivery</p>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 shrink-0">
                        Human-in-Loop
                      </span>
                    </div>
                    <Button 
                      className="w-full gap-2"
                      onClick={resetOrchestration}
                    >
                      View Full Results <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Example intents - hide when orchestrating */}
        {!isOrchestrating && (
          <div className="flex flex-wrap justify-center gap-2 px-2">
            {exampleIntents.map((example) => (
              <button
                key={example}
                type="button"
                onClick={() => setIntent(example)}
                className="px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm text-muted-foreground border border-border rounded-full hover:border-primary/50 hover:text-foreground transition-colors text-left"
              >
                {example}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Floating agent indicators */}
      <div className="absolute bottom-16 sm:bottom-20 left-4 sm:left-10 hidden lg:flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/60 backdrop-blur-sm animate-pulse">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-sm text-muted-foreground">
          Research Synthesizer scanning 847 documents
        </span>
      </div>

      <div className="absolute bottom-28 sm:bottom-32 right-8 sm:right-16 hidden lg:flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/60 backdrop-blur-sm animate-pulse delay-1000">
        <div className="w-2 h-2 rounded-full bg-primary" />
        <span className="text-sm text-muted-foreground">
          4 agents orchestrating for Partner Williams
        </span>
      </div>
    </section>
  );
}
