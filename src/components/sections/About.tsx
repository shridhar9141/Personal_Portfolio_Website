"use client";

import React from "react";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { profileData } from "@/data/profile";
import { BookOpen, Award, Compass } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="About Me"
            subtitle="My journey from hardware signals to web applications."
          />
        </AnimatedContainer>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-5 items-start">
          {/* Narrative Bio */}
          <div className="lg:col-span-3 space-y-6">
            <AnimatedContainer delay={0.2}>
              <div className="space-y-6 text-gray-400 text-base sm:text-lg leading-relaxed">
                {profileData.fullBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </AnimatedContainer>
          </div>

          {/* Quick Highlight Cards */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatedContainer delay={0.3} direction="left">
              <div className="rounded-2xl border border-gray-800 bg-slate-900/40 p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center space-x-3 text-accent-secondary">
                  <BookOpen size={20} />
                  <h3 className="font-semibold text-white">Education Focus</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Deeply focused on building core CS fundamentals (DSA, OOP, System Design) alongside standard coursework in Electronics & Communication.
                </p>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.4} direction="left">
              <div className="rounded-2xl border border-gray-800 bg-slate-900/40 p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center space-x-3 text-accent-primary">
                  <Compass size={20} />
                  <h3 className="font-semibold text-white">Career Objective</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  To secure an internship or entry-level Full Stack role where I can apply my dual knowledge of low-level optimization and high-level application architecture to build high-performance systems.
                </p>
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.5} direction="left">
              <div className="rounded-2xl border border-gray-800 bg-slate-900/40 p-6 backdrop-blur-sm space-y-4">
                <div className="flex items-center space-x-3 text-violet-400">
                  <Award size={20} />
                  <h3 className="font-semibold text-white">Engineering Mindset</h3>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Focusing on component-driven development, static builds, and rigid type safety. Building real-world working code over basic tutorial copies.
                </p>
              </div>
            </AnimatedContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
