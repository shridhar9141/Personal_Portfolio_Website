"use client";

import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { projectsData } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Featured Projects"
            subtitle="Showcasing technical depth and hardware/software integrations."
          />
        </AnimatedContainer>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {projectsData.map((project, index) => (
            <AnimatedContainer
              key={project.id}
              delay={0.1 * index}
              direction="up"
            >
              <ProjectCard project={project} />
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
