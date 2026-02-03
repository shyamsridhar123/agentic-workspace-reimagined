"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Platform", href: "#platform" },
  { name: "Agents", href: "#agents" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "Implementation", href: "#implementation" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <div className="relative w-7 h-7 sm:w-8 sm:h-8">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                <circle cx="16" cy="16" r="8" fill="currentColor" className="text-primary/30" />
                <circle cx="16" cy="16" r="3" fill="currentColor" className="text-primary" />
                <path d="M16 2 L16 8 M16 24 L16 30 M2 16 L8 16 M24 16 L30 16" stroke="currentColor" strokeWidth="1.5" className="text-primary/60" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold text-foreground leading-none">Aria</span>
              <span className="text-[10px] sm:text-xs text-muted-foreground leading-none">by Contoso Services</span>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Employee Login
            </Button>
            <Button size="sm">Request Access</Button>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden border-t border-border bg-background/95 backdrop-blur-xl overflow-hidden transition-all duration-300",
          mobileMenuOpen ? "max-h-80" : "max-h-0"
        )}
      >
        <nav className="flex flex-col p-4 gap-1">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors"
            >
              {item.name}
            </a>
          ))}
          <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-border">
            <Button variant="ghost" className="justify-start">
              Employee Login
            </Button>
            <Button>Request Access</Button>
          </div>
        </nav>
      </div>
    </header>
  );
}
