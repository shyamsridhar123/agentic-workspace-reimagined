"use client";

const footerLinks = {
  Platform: ["Knowledge Graph", "Agent Fabric", "Co-Orchestration", "Governance & Audit"],
  Solutions: ["Strategy Consulting", "Digital Transformation", "M&A Advisory", "Risk & Compliance"],
  Resources: ["Documentation", "Training Academy", "Best Practices", "Release Notes"],
  Company: ["About Contoso", "Leadership", "Careers", "Contact Us"],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-4">
              <div className="relative w-8 h-8">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                  <circle cx="16" cy="16" r="8" fill="currentColor" className="text-primary/30" />
                  <circle cx="16" cy="16" r="3" fill="currentColor" className="text-primary" />
                  <path d="M16 2 L16 8 M16 24 L16 30 M2 16 L8 16 M24 16 L30 16" stroke="currentColor" strokeWidth="1.5" className="text-primary/60" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground leading-none">Aria</span>
                <span className="text-xs text-muted-foreground leading-none">by Contoso Services</span>
              </div>
            </a>
            <p className="text-sm text-muted-foreground max-w-xs">
              Empowering 2,400+ consultants across 12 global offices with agentic intelligence since 2024.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-3 sm:mb-4 text-foreground text-sm sm:text-base">{category}</h3>
              <ul className="space-y-2 sm:space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
            © 2026 Contoso Services. Aria is an internal platform. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="#"
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms of Use
            </a>
            <a
              href="#"
              className="text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
