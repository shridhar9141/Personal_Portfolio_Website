"use client";

import React, { useState } from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { skillsData } from "@/data/skills";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";

const categories = ["All", "Languages", "Frontend", "Backend", "Database", "Tools", "Concepts"] as const;

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredSkills = skillsData.filter(
    (skill) => activeCategory === "All" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Skills & Expertise"
            subtitle="My technical capabilities categorized by layers of development."
          />
        </AnimatedContainer>

        {/* Tab Controls */}
        <AnimatedContainer delay={0.2}>
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-gray-900">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-all border",
                  activeCategory === category
                    ? "bg-gradient-to-r from-accent-primary to-accent-secondary border-transparent text-white shadow-md"
                    : "bg-slate-900/60 border-gray-800 text-gray-400 hover:text-white hover:border-gray-700"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedContainer>

        {/* Skills Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill, index) => {
            // Dynamically resolve icon or fallback to Code
            const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[skill.iconName] || Icons.Code;

            return (
              <AnimatedContainer
                key={skill.name}
                delay={0.05 * (index % 10)}
                direction="up"
                className="group relative rounded-xl border border-gray-800/80 bg-slate-900/20 p-5 backdrop-blur-sm transition-all hover:border-violet-500/40 hover:-translate-y-1"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-accent-primary/0 to-accent-secondary/0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 group-hover:from-accent-primary/20 group-hover:to-accent-secondary/20" />
                
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="rounded-lg bg-slate-900 p-2.5 text-accent-secondary group-hover:text-accent-primary transition-colors border border-gray-800/60">
                    <IconComponent size={24} />
                  </div>
                  <span className="text-sm font-semibold text-gray-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500">
                    {skill.category}
                  </span>
                </div>
              </AnimatedContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
