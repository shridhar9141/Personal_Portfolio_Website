"use client";

import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import {
  Code,
  Terminal,
  Database,
  Layers,
  Globe,
  Flame,
  GitBranch,
  Cpu,
  Workflow
} from "lucide-react";

const techLogos = [
  { name: "TypeScript", icon: Code },
  { name: "Next.js", icon: Globe },
  { name: "React.js", icon: Layers },
  { name: "Node.js", icon: Terminal },
  { name: "Express", icon: Workflow },
  { name: "PostgreSQL", icon: Database },
  { name: "MongoDB", icon: Database },
  { name: "Docker", icon: Cpu },
  { name: "Redis", icon: Flame },
  { name: "Git", icon: GitBranch },
];

export function TechStack() {
  // Duplicate list to achieve a seamless loop for marquee scrolling
  const marqueeItems = [...techLogos, ...techLogos, ...techLogos];

  return (
    <section id="tech-stack" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-accent-secondary/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Technology Stack"
            subtitle="Core frameworks and technologies I use to build scalable products."
          />
        </AnimatedContainer>

        <AnimatedContainer delay={0.3} className="relative mt-12 w-full">
          {/* Faders/Gradients on the edges to make it fade in/out elegantly */}
          <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

          {/* Marquee Track 1: Left direction */}
          <div className="flex w-full overflow-hidden py-4">
            <div className="flex animate-marquee-left whitespace-nowrap gap-6">
              {marqueeItems.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`l-${idx}`}
                    className="inline-flex items-center space-x-3 rounded-xl border border-gray-800 bg-slate-900/30 px-6 py-3.5 backdrop-blur-sm hover:border-accent-secondary/30 transition-all hover:bg-slate-900/50 group cursor-default"
                  >
                    <Icon size={20} className="text-gray-400 group-hover:text-accent-secondary transition-colors" />
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Marquee Track 2: Right direction */}
          <div className="flex w-full overflow-hidden py-4 mt-2">
            <div className="flex animate-marquee-right whitespace-nowrap gap-6">
              {marqueeItems.map((tech, idx) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={`r-${idx}`}
                    className="inline-flex items-center space-x-3 rounded-xl border border-gray-800 bg-slate-900/30 px-6 py-3.5 backdrop-blur-sm hover:border-accent-primary/30 transition-all hover:bg-slate-900/50 group cursor-default"
                  >
                    <Icon size={20} className="text-gray-400 group-hover:text-accent-primary transition-colors" />
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </AnimatedContainer>
      </div>
    </section>
  );
}
