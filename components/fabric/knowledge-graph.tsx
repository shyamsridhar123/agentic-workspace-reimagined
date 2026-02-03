"use client";

import React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { Network, GitBranch, BookOpen } from "lucide-react";

interface Node {
  id: string;
  label: string;
  type: "client" | "project" | "expert" | "methodology" | "deliverable";
  x: number;
  y: number;
  connections: string[];
}

const nodes: Node[] = [
  {
    id: "northwind",
    label: "Northwind Traders",
    type: "client",
    x: 50,
    y: 15,
    connections: ["acquisition", "sarah", "mna"],
  },
  {
    id: "acquisition",
    label: "Acquisition Due Diligence",
    type: "project",
    x: 25,
    y: 35,
    connections: ["risk-assessment", "john", "ddframework"],
  },
  {
    id: "sarah",
    label: "Sarah Chen, Partner",
    type: "expert",
    x: 75,
    y: 35,
    connections: ["mna", "valuation", "fabrikam"],
  },
  {
    id: "john",
    label: "John Park, Manager",
    type: "expert",
    x: 15,
    y: 55,
    connections: ["risk-assessment", "ddframework"],
  },
  {
    id: "mna",
    label: "M&A Framework v4.2",
    type: "methodology",
    x: 60,
    y: 55,
    connections: ["valuation", "ddframework"],
  },
  {
    id: "ddframework",
    label: "DD Playbook",
    type: "methodology",
    x: 35,
    y: 70,
    connections: [],
  },
  {
    id: "risk-assessment",
    label: "Risk Assessment Draft",
    type: "deliverable",
    x: 20,
    y: 85,
    connections: [],
  },
  {
    id: "valuation",
    label: "Valuation Model",
    type: "deliverable",
    x: 80,
    y: 70,
    connections: [],
  },
  {
    id: "fabrikam",
    label: "Fabrikam Inc",
    type: "client",
    x: 85,
    y: 50,
    connections: ["transformation"],
  },
  {
    id: "transformation",
    label: "Digital Transformation",
    type: "project",
    x: 70,
    y: 85,
    connections: ["valuation"],
  },
];

const typeColors = {
  client: { fill: "#60a5fa", stroke: "#3b82f6", label: "Client" },
  project: { fill: "#a78bfa", stroke: "#8b5cf6", label: "Project" },
  expert: { fill: "#34d399", stroke: "#10b981", label: "Expert" },
  methodology: { fill: "#fbbf24", stroke: "#f59e0b", label: "Methodology" },
  deliverable: { fill: "#f472b6", stroke: "#ec4899", label: "Deliverable" },
};

export function KnowledgeGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });
  const animationRef = useRef<number>(0);
  const timeRef = useRef(0);

  useEffect(() => {
    const updateDimensions = () => {
      const container = canvasRef.current?.parentElement;
      if (container) {
        const width = container.clientWidth;
        const height = Math.min(500, Math.max(300, width * 0.5));
        setDimensions({ width, height });
      }
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    timeRef.current += 0.01;
    ctx.clearRect(0, 0, dimensions.width, dimensions.height);

    const scale = Math.min(dimensions.width / 800, 1);
    const fontSize = Math.max(9, 11 * scale);
    const nodeRadius = Math.max(6, 8 * scale);
    const hoveredRadius = Math.max(9, 12 * scale);

    // Draw connections
    nodes.forEach((node) => {
      node.connections.forEach((connId) => {
        const connNode = nodes.find((n) => n.id === connId);
        if (connNode) {
          const x1 = (node.x / 100) * dimensions.width;
          const y1 = (node.y / 100) * dimensions.height;
          const x2 = (connNode.x / 100) * dimensions.width;
          const y2 = (connNode.y / 100) * dimensions.height;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle =
            hoveredNode === node.id || hoveredNode === connId
              ? "rgba(168, 139, 250, 0.6)"
              : "rgba(255, 255, 255, 0.1)";
          ctx.lineWidth = hoveredNode === node.id || hoveredNode === connId ? 2 : 1;
          ctx.stroke();

          // Animated particle along the line
          const particleProgress =
            ((timeRef.current * 0.5 + nodes.indexOf(node) * 0.2) % 1);
          const px = x1 + (x2 - x1) * particleProgress;
          const py = y1 + (y2 - y1) * particleProgress;

          ctx.beginPath();
          ctx.arc(px, py, 2 * scale, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(168, 139, 250, 0.8)";
          ctx.fill();
        }
      });
    });

    // Draw nodes
    nodes.forEach((node) => {
      const x = (node.x / 100) * dimensions.width;
      const y = (node.y / 100) * dimensions.height;
      const colors = typeColors[node.type];
      const isHovered = hoveredNode === node.id;
      const radius = isHovered ? hoveredRadius : nodeRadius;

      // Glow effect
      if (isHovered) {
        ctx.beginPath();
        ctx.arc(x, y, 20 * scale, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 20 * scale);
        gradient.addColorStop(0, `${colors.fill}40`);
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Node circle
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = colors.fill;
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Label
      ctx.font = isHovered ? `bold ${fontSize}px system-ui` : `${fontSize}px system-ui`;
      ctx.fillStyle = isHovered ? "#ffffff" : "rgba(255, 255, 255, 0.7)";
      ctx.textAlign = "center";
      ctx.fillText(node.label, x, y - 14 * scale);
    });

    animationRef.current = requestAnimationFrame(draw);
  }, [dimensions, hoveredNode]);

  useEffect(() => {
    draw();
    return () => cancelAnimationFrame(animationRef.current);
  }, [draw]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let found = false;
    for (const node of nodes) {
      const nx = (node.x / 100) * dimensions.width;
      const ny = (node.y / 100) * dimensions.height;
      const distance = Math.sqrt((x - nx) ** 2 + (y - ny) ** 2);

      if (distance < 25) {
        setHoveredNode(node.id);
        found = true;
        break;
      }
    }

    if (!found) setHoveredNode(null);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    for (const node of nodes) {
      const nx = (node.x / 100) * dimensions.width;
      const ny = (node.y / 100) * dimensions.height;
      const distance = Math.sqrt((x - nx) ** 2 + (y - ny) ** 2);

      if (distance < 35) {
        setHoveredNode(hoveredNode === node.id ? null : node.id);
        break;
      }
    }
  };

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-border bg-secondary/50 mb-4 sm:mb-6">
            <Network className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
            <span className="text-xs sm:text-sm text-muted-foreground">
              Contoso Knowledge Graph
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-4 text-balance">
            Ground truth, not document chaos
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-pretty px-2">
            186,000 entities encoding 15 years of Contoso engagements—clients, projects, 
            experts, and methodologies linked with semantic meaning for multi-agent reasoning.
          </p>
        </div>

        <div className="relative rounded-2xl border border-border bg-card/30 backdrop-blur-sm overflow-hidden">
          <canvas
            ref={canvasRef}
            width={dimensions.width}
            height={dimensions.height}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredNode(null)}
            onTouchStart={handleTouchStart}
            className="w-full cursor-crosshair touch-none"
          />

          {/* Legend */}
          <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-auto flex flex-wrap gap-2 sm:gap-4 p-2 sm:p-3 rounded-xl bg-background/80 backdrop-blur-sm border border-border">
            {Object.entries(typeColors).map(([type, colors]) => (
              <div key={type} className="flex items-center gap-1.5 sm:gap-2">
                <div
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full"
                  style={{ backgroundColor: colors.fill }}
                />
                <span className="text-[10px] sm:text-xs text-muted-foreground capitalize">
                  {colors.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Feature cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8">
          <div className="p-4 sm:p-6 rounded-xl border border-border bg-card/50">
            <GitBranch className="w-6 h-6 sm:w-8 sm:h-8 text-primary mb-3 sm:mb-4" />
            <h3 className="font-semibold mb-2 text-foreground text-sm sm:text-base">Entity Relationships</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              2,847 clients, 847 active projects, 2,400 consultants, and 340+ methodologies 
              linked with semantic meaning across 15 years of engagements.
            </p>
          </div>
          <div className="p-4 sm:p-6 rounded-xl border border-border bg-card/50">
            <Network className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-400 mb-3 sm:mb-4" />
            <h3 className="font-semibold mb-2 text-foreground text-sm sm:text-base">Multi-Agent Reasoning</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              All four Aria agents share this unified model—eliminating hallucinations 
              and enabling seamless collaboration on complex deliverables.
            </p>
          </div>
          <div className="p-4 sm:p-6 rounded-xl border border-border bg-card/50 sm:col-span-2 lg:col-span-1">
            <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-amber-400 mb-3 sm:mb-4" />
            <h3 className="font-semibold mb-2 text-foreground text-sm sm:text-base">Evolving IP</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Methodologies and playbooks that grow smarter with every engagement—
              automatically capturing lessons learned and best practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
