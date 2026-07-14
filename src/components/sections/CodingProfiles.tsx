"use client";

import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { codingProfilesData } from "@/data/coding-profiles";
import { ArrowUpRight } from "lucide-react";
import * as Icons from "lucide-react";

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Coding Profiles & Stats"
            subtitle="My problem-solving metrics and algorithmic performance across competitive platforms."
          />
        </AnimatedContainer>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {codingProfilesData.map((profile, index) => {
            const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>)[profile.iconName] || Icons.Code;

            return (
              <AnimatedContainer
                key={profile.platform}
                delay={0.15 * index}
                direction="up"
                className="group relative rounded-2xl border border-gray-800 bg-slate-900/20 p-6 backdrop-blur-sm transition-all hover:border-gray-700 hover:bg-slate-900/30"
              >
                {/* Stats Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="rounded-lg bg-gray-950 p-2 text-accent-secondary group-hover:text-accent-primary transition-colors border border-gray-900">
                      <IconComponent size={20} />
                    </div>
                    <span className="font-bold text-white text-lg tracking-tight">
                      {profile.platform}
                    </span>
                  </div>
                  <a
                    href={profile.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-white transition-colors"
                    aria-label={`View ${profile.platform} profile`}
                  >
                    <ArrowUpRight size={18} />
                  </a>
                </div>

                {/* Big Stat Callout */}
                <div className="mt-6 space-y-1">
                  <span className="text-sm font-mono text-gray-500 block uppercase tracking-wider font-semibold">
                    Solved
                  </span>
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                    {profile.solved}
                  </span>
                </div>

                {/* Info and Ratings */}
                <div className="mt-6 border-t border-gray-900 pt-4 flex justify-between items-center text-xs font-mono text-gray-400">
                  <span className="text-gray-500 font-medium">Rating/Commits</span>
                  <span className="font-semibold text-gray-300">{profile.rating || "N/A"}</span>
                </div>
                {profile.target && (
                  <div className="mt-2 text-[10px] font-mono text-gray-500">
                    Focus: <span className="text-gray-400">{profile.target}</span>
                  </div>
                )}
              </AnimatedContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
