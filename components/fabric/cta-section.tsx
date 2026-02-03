"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] lg:w-[800px] h-[200px] sm:h-[300px] lg:h-[400px] bg-primary/20 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative text-center px-2">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-primary/30 bg-primary/10 mb-6 sm:mb-8">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
          <span className="text-xs sm:text-sm text-primary">
            The Future of Professional Services
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 sm:mb-6 text-balance">
          At Contoso, we&apos;re not building IT infrastructure. 
          We&apos;re building{" "}
          <span className="text-primary">
            core IP amplification infrastructure
          </span>
          .
        </h2>

        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 text-pretty">
          Aria represents our commitment to making every consultant&apos;s expertise 
          instantly amplified by the collective intelligence of 2,400 colleagues and 
          15 years of engagement history. The &quot;intranet&quot; dissolves into an intelligent, 
          transparent layer that makes our firm&apos;s expertise instantly actionable.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button size="lg" className="gap-2 px-6 sm:px-8 w-full sm:w-auto">
            Request Aria Access <ArrowRight className="w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="gap-2 px-6 sm:px-8 bg-transparent w-full sm:w-auto">
            View Training Resources
          </Button>
        </div>

        <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-muted-foreground">
          Questions? Contact the Aria team at aria-support@contoso.com or via Teams
        </p>
      </div>
    </section>
  );
}
