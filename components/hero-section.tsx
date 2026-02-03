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
  ChevronLeft,
  Zap,
  Database,
  MessageSquare,
  AlertTriangle,
  Calendar,
  Download,
  Share2,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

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

type ViewState = "idle" | "orchestrating" | "results" | "report";

export function HeroSection() {
  const [intent, setIntent] = useState("");
  const [viewState, setViewState] = useState<ViewState>("idle");
  const [currentPhase, setCurrentPhase] = useState(0);
  const [agentTasks, setAgentTasks] = useState<AgentTask[]>([]);
  const [reportTab, setReportTab] = useState<"summary" | "data" | "contacts">("summary");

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
    
    setViewState("orchestrating");
    setCurrentPhase(0);
    setAgentTasks(getAgentTasksForIntent(intent));
  }, [intent, getAgentTasksForIntent]);

  useEffect(() => {
    if (viewState !== "orchestrating") return;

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
  }, [viewState, phases.length]);

  useEffect(() => {
    if (viewState !== "orchestrating" || agentTasks.length === 0) return;

    let taskIndex = 0;
    const taskTimer = setInterval(() => {
      setAgentTasks((prev) => {
        const updated = [...prev];
        
        if (taskIndex > 0 && updated[taskIndex - 1]) {
          updated[taskIndex - 1].status = "complete";
        }
        
        if (updated[taskIndex]) {
          updated[taskIndex].status = "running";
        }
        
        taskIndex++;
        
        if (taskIndex > prev.length) {
          clearInterval(taskTimer);
          if (updated[prev.length - 1]) {
            updated[prev.length - 1].status = "complete";
          }
          setTimeout(() => {
            setViewState("results");
          }, 500);
        }
        
        return updated;
      });
    }, 1200);

    return () => clearInterval(taskTimer);
  }, [viewState, agentTasks.length]);

  const resetOrchestration = () => {
    setViewState("idle");
    setCurrentPhase(0);
    setAgentTasks([]);
  };

  const showPanel = viewState !== "idle";

  // Mock report data
  const mockReport = {
    title: "Northwind Traders Acquisition Risk Assessment",
    generatedAt: "February 3, 2026 at 2:47 PM",
    confidentiality: "Confidential - Partner Review Required",
    summary: {
      overallRisk: "Medium-High",
      recommendation: "Proceed with caution - address key concerns before final offer",
      keyFindings: [
        { label: "Financial Health", status: "warning", detail: "Revenue declining 8% YoY, but EBITDA margins stable" },
        { label: "Market Position", status: "success", detail: "Strong #2 position in specialty foods distribution" },
        { label: "Regulatory", status: "warning", detail: "Pending FDA inspection on 2 facilities" },
        { label: "Technology", status: "danger", detail: "Legacy ERP system requires $4.2M modernization" },
        { label: "Talent", status: "success", detail: "Strong management team with 15+ year average tenure" },
        { label: "Synergies", status: "success", detail: "Estimated $12M annual cost synergies achievable by Year 2" },
      ],
    },
    riskMatrix: [
      { category: "Financial Risk", level: "Medium", score: 6.2, items: ["Working capital management", "Customer concentration (top 5 = 42%)"] },
      { category: "Operational Risk", level: "High", score: 7.8, items: ["Aging cold storage facilities", "Supply chain single points of failure"] },
      { category: "Legal/Regulatory", level: "Medium", score: 5.5, items: ["Pending litigation ($2.3M exposure)", "Environmental compliance gaps"] },
      { category: "Strategic Risk", level: "Low", score: 3.2, items: ["Market growth trajectory", "Competitive positioning"] },
    ],
    sources: [
      { type: "Internal", count: 23, description: "Contoso M&A case studies and frameworks" },
      { type: "Client Docs", count: 847, description: "Northwind financial statements and reports" },
      { type: "External", count: 156, description: "Market research and industry analysis" },
    ],
    experts: [
      { name: "Sarah Chen", role: "Partner, M&A Practice", expertise: "Food & Beverage", available: true },
      { name: "Michael Torres", role: "Director, Due Diligence", expertise: "Financial Analysis", available: true },
      { name: "Lisa Park", role: "Senior Manager", expertise: "Regulatory Compliance", available: false },
      { name: "David Kim", role: "Partner", expertise: "Technology M&A", available: true },
    ],
  };

  return (
    <>
      <section className={cn(
        "relative min-h-[70vh] sm:min-h-[75vh] flex flex-col items-center justify-center px-4 sm:px-6 overflow-hidden pt-16 sm:pt-12 transition-all duration-500",
        showPanel && "lg:mr-[480px]"
      )}>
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

          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 sm:mb-8 text-pretty px-2">
            Aria is the ambient reasoning layer that connects Contoso&apos;s 2,400 consultants, 
            15 years of engagement history, and specialized AI agents into a unified intelligence 
            fabric. Goal and delegate—not find and navigate.
          </p>

          {/* Intent-driven interface */}
          <div className="relative max-w-2xl mx-auto mb-6 sm:mb-8 px-2">
            <div className={cn(
              "relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 p-2 sm:p-2 rounded-xl border bg-card/80 backdrop-blur-sm transition-all duration-300",
              showPanel ? "border-primary/50 shadow-lg shadow-primary/10" : "border-border"
            )}>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-muted-foreground shrink-0">
                <Command className="w-4 h-4" />
                <span className="text-sm font-medium">Intent</span>
              </div>
              <input
                type="text"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && viewState === "idle" && startOrchestration()}
                placeholder="Describe your outcome..."
                disabled={viewState !== "idle"}
                className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground px-2 py-2 sm:py-0 min-w-0 disabled:opacity-50"
              />
              <Button 
                className="gap-2 w-full sm:w-auto shrink-0"
                onClick={startOrchestration}
                disabled={viewState !== "idle" || !intent.trim()}
              >
                {viewState !== "idle" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Working...
                  </>
                ) : (
                  <>
                    Delegate <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Example intents */}
          {!showPanel && (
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

        <div className={cn(
          "absolute bottom-28 sm:bottom-32 right-8 sm:right-16 hidden lg:flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-card/60 backdrop-blur-sm animate-pulse delay-1000 transition-all duration-500",
          showPanel && "opacity-0 translate-x-10"
        )}>
          <div className="w-2 h-2 rounded-full bg-primary" />
          <span className="text-sm text-muted-foreground">
            4 agents orchestrating for Partner Williams
          </span>
        </div>
      </section>

      {/* Slide-out Panel */}
      <div className={cn(
        "fixed top-0 right-0 h-full w-full sm:w-[480px] bg-card border-l border-border shadow-2xl z-50 transition-transform duration-500 ease-out",
        showPanel ? "translate-x-0" : "translate-x-full"
      )}>
        {/* Panel Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-border bg-secondary/30">
          <div className="flex items-center gap-3">
            {viewState === "report" && (
              <button 
                onClick={() => setViewState("results")}
                className="p-1.5 rounded-lg hover:bg-secondary transition-colors mr-1"
                aria-label="Back to results"
              >
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
            <div className={cn(
              "w-3 h-3 rounded-full",
              viewState === "orchestrating" ? "bg-primary animate-pulse" : "bg-emerald-500"
            )} />
            <span className="font-medium text-sm sm:text-base">
              {viewState === "orchestrating" && phases[currentPhase]?.title}
              {viewState === "results" && "Orchestration Complete"}
              {viewState === "report" && "Risk Assessment Report"}
            </span>
          </div>
          <button 
            onClick={resetOrchestration}
            className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Close panel"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Orchestrating View */}
        {viewState === "orchestrating" && (
          <div className="h-[calc(100%-60px)] overflow-y-auto">
            {/* Phase indicator */}
            <div className="px-4 sm:px-6 py-4 border-b border-border">
              <div className="flex items-center gap-2 mb-2">
                {phases.map((_, idx) => (
                  <div 
                    key={idx}
                    className={cn(
                      "flex-1 h-1 rounded-full transition-all duration-500",
                      idx < currentPhase ? "bg-primary" : 
                      idx === currentPhase ? "bg-primary/60 animate-pulse" : 
                      "bg-secondary"
                    )}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground">
                {phases[currentPhase]?.description}
              </p>
            </div>

            {/* Agent Tasks */}
            <div className="px-4 sm:px-6 py-4 space-y-3">
              {agentTasks.map((task) => (
                <div 
                  key={task.id}
                  className={cn(
                    "flex items-start gap-3 p-3 rounded-xl transition-all duration-500",
                    task.status === "running" 
                      ? "bg-primary/10 border border-primary/30" 
                      : task.status === "complete" 
                      ? "bg-emerald-500/10 border border-emerald-500/30" 
                      : "bg-secondary/30 border border-transparent"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg",
                    task.status === "complete" ? "bg-emerald-500/20" : "bg-secondary"
                  )}>
                    {task.status === "complete" ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    ) : task.status === "running" ? (
                      <Loader2 className={cn("w-4 h-4 animate-spin", task.color)} />
                    ) : (
                      <div className={task.color}>{task.icon}</div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={cn("text-sm font-medium", task.color)}>{task.agent}</span>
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
          </div>
        )}

        {/* Results View */}
        {viewState === "results" && (
          <div className="h-[calc(100%-60px)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 space-y-4">
              {/* Success message */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-emerald-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  Results Ready
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  Completed in 4.2 seconds
                </span>
              </div>

              {/* Completed tasks summary */}
              <div className="space-y-2">
                {agentTasks.map((task) => (
                  <div key={task.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className={cn("text-sm font-medium", task.color)}>{task.agent}</span>
                      <span className="text-xs text-muted-foreground ml-2">{task.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Output preview */}
              <div className="p-4 rounded-xl bg-card border border-border">
                <p className="text-sm text-foreground mb-3">
                  I&apos;ve prepared your requested output. Here&apos;s what was synthesized:
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                    <FileText className="w-3.5 h-3.5 text-primary" />
                    Executive Summary
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                    <Database className="w-3.5 h-3.5 text-emerald-400" />
                    Risk Matrix (12 categories)
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                    <Users className="w-3.5 h-3.5 text-purple-400" />
                    4 Expert Contacts
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-xs font-medium">
                    <FileText className="w-3.5 h-3.5 text-cyan-400" />
                    1,026 Source Documents
                  </span>
                </div>

                {/* Human-in-the-loop governance message */}
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20 mb-4">
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0">
                    <Shield className="w-3.5 h-3.5 text-amber-400" />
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
                  onClick={() => setViewState("report")}
                >
                  View Full Report <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Full Report View */}
        {viewState === "report" && (
          <div className="h-[calc(100%-60px)] overflow-y-auto">
            <div className="px-4 sm:px-6 py-4 space-y-4">
              {/* Report header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-foreground">{mockReport.title}</h2>
                    <p className="text-xs text-muted-foreground mt-1">{mockReport.generatedAt}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Download">
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-secondary transition-colors" aria-label="Share">
                      <Share2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-amber-400">
                  <Shield className="w-3 h-3" />
                  {mockReport.confidentiality}
                </div>
              </div>

              {/* Tab navigation */}
              <div className="flex gap-1 p-1 rounded-lg bg-secondary/50">
                {[
                  { id: "summary" as const, label: "Summary", icon: FileText },
                  { id: "data" as const, label: "Risk Data", icon: Database },
                  { id: "contacts" as const, label: "Experts", icon: Users },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setReportTab(tab.id)}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-colors",
                      reportTab === tab.id
                        ? "bg-card text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Summary Tab */}
              {reportTab === "summary" && (
                <div className="space-y-4">
                  {/* Overall assessment */}
                  <div className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium">Overall Risk Level</span>
                      <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium">
                        {mockReport.summary.overallRisk}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {mockReport.summary.recommendation}
                    </p>
                  </div>

                  {/* Key findings */}
                  <div className="space-y-2">
                    <h3 className="text-sm font-medium text-foreground">Key Findings</h3>
                    {mockReport.summary.keyFindings.map((finding, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                        <div className={cn(
                          "w-2 h-2 rounded-full mt-1.5 shrink-0",
                          finding.status === "success" && "bg-emerald-500",
                          finding.status === "warning" && "bg-amber-500",
                          finding.status === "danger" && "bg-red-500"
                        )} />
                        <div>
                          <p className="text-sm font-medium text-foreground">{finding.label}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{finding.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sources */}
                  <div className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="text-sm font-medium text-foreground mb-3">Sources Analyzed</h3>
                    <div className="space-y-2">
                      {mockReport.sources.map((source, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-muted-foreground">{source.description}</span>
                          <span className="font-medium text-foreground">{source.count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Risk Data Tab */}
              {reportTab === "data" && (
                <div className="space-y-3">
                  {mockReport.riskMatrix.map((risk, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-card border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">{risk.category}</span>
                        <div className="flex items-center gap-2">
                          <span className={cn(
                            "px-2 py-0.5 rounded-full text-xs font-medium",
                            risk.level === "Low" && "bg-emerald-500/20 text-emerald-400",
                            risk.level === "Medium" && "bg-amber-500/20 text-amber-400",
                            risk.level === "High" && "bg-red-500/20 text-red-400"
                          )}>
                            {risk.level}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Score: {risk.score}/10
                          </span>
                        </div>
                      </div>
                      {/* Risk bar */}
                      <div className="h-2 bg-secondary rounded-full overflow-hidden mb-3">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all duration-500",
                            risk.level === "Low" && "bg-emerald-500",
                            risk.level === "Medium" && "bg-amber-500",
                            risk.level === "High" && "bg-red-500"
                          )}
                          style={{ width: `${(risk.score / 10) * 100}%` }}
                        />
                      </div>
                      <ul className="space-y-1">
                        {risk.items.map((item, itemIdx) => (
                          <li key={itemIdx} className="text-xs text-muted-foreground flex items-center gap-2">
                            <AlertTriangle className="w-3 h-3 shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {/* Experts Tab */}
              {reportTab === "contacts" && (
                <div className="space-y-3">
                  {mockReport.experts.map((expert, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{expert.name}</span>
                          {expert.available ? (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                              Available
                            </span>
                          ) : (
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500/20 text-red-400">
                              Unavailable
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{expert.role}</p>
                        <p className="text-xs text-primary/80 mt-0.5">{expert.expertise}</p>
                      </div>
                      <Button size="sm" variant="outline" className="shrink-0 text-xs">
                        Contact
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" className="flex-1 gap-2">
                  <Calendar className="w-4 h-4" />
                  Schedule Review
                </Button>
                <Button className="flex-1 gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Submit for Approval
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop for mobile */}
      {showPanel && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={resetOrchestration}
        />
      )}
    </>
  );
}
