"use client";

import React from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { CodingProfiles } from "@/components/sections/CodingProfiles";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  const completion = useScrollProgress();

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-accent-primary via-violet-400 to-accent-secondary z-50 transition-all duration-100 ease-out"
        style={{ width: `${completion}%` }}
        role="progressbar"
        aria-valuenow={completion}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Scroll Progress"
      />

      {/* Page Sections */}
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Projects />
      <Education />
      <Certifications />
      <CodingProfiles />
      <Contact />
    </>
  );
}
