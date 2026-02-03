"use client";

import { useState } from "react";
import { ArrowRight, Sparkles, Command } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const [intent, setIntent] = useState("");

  const exampleIntents = [
    "Prepare a board-ready risk assessment for the Northwind acquisition",
    "Find senior consultants with healthcare M&A experience available next month",
    "Draft a proposal based on our successful Fabrikam transformation",
    "Brief me on Alpine Industries before tomorrow's steering committee",
  ];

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
          <div className="relative flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 p-2 sm:p-2 rounded-xl border border-border bg-card/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-muted-foreground shrink-0">
              <Command className="w-4 h-4" />
              <span className="text-sm font-medium">Intent</span>
            </div>
            <input
              type="text"
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              placeholder="Describe your outcome..."
              className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-muted-foreground px-2 py-2 sm:py-0 min-w-0"
            />
            <Button className="gap-2 w-full sm:w-auto shrink-0">
              Delegate <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Example intents */}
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
