"use client";

import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { educationData } from "@/data/education";
import { Calendar, GraduationCap, Award } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Education"
            subtitle="Academic background and specialized university studies."
          />
        </AnimatedContainer>

        <div className="mt-12 max-w-3xl mx-auto space-y-6">
          {educationData.map((edu, index) => (
            <AnimatedContainer key={edu.id} delay={0.15 * index} direction="up">
              <div className="group relative rounded-2xl border border-gray-800 bg-slate-900/20 p-6 sm:p-8 backdrop-blur-sm transition-all hover:border-gray-700 hover:bg-slate-900/30">
                {/* Visual Accent */}
                <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-accent-primary to-accent-secondary rounded-l-2xl" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-accent-secondary">
                      <GraduationCap size={20} />
                      <span className="text-sm font-semibold uppercase tracking-wider font-mono">
                        {edu.degree}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight pt-1">
                      {edu.specialization}
                    </h3>
                    <p className="text-sm text-gray-400 font-medium">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2">
                    <span className="inline-flex items-center space-x-1 text-xs font-mono text-gray-400 bg-slate-900 px-3 py-1 rounded-full border border-gray-800">
                      <Calendar size={12} />
                      <span>{edu.duration}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1 text-xs font-mono text-accent-primary bg-accent-primary/10 px-3 py-1 rounded-full border border-accent-primary/20">
                      <Award size={12} />
                      <span>CGPA: {edu.cgpa}</span>
                    </span>
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-900 pt-6 space-y-3">
                  <h4 className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono">
                    Academic Highlights & Context
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-400">
                    {edu.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-accent-primary mr-2 select-none">&bull;</span>
                        <span className="leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
