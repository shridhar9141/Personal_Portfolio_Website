"use client";

import React, { useState } from "react";
import { Project } from "@/types";
import { Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group flex flex-col rounded-2xl border border-gray-800 bg-slate-900/20 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-gray-700 hover:bg-slate-900/30">
      {/* Decorative gradient header banner instead of real image fallback for performance and sleekness */}
      <div className="relative h-44 w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6 border-b border-gray-900">
        {/* Abstract pattern grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-25" />
        
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent-primary/5 to-accent-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div className="relative z-10 text-center">
          <span className="text-sm font-mono text-accent-secondary tracking-widest uppercase">
            {project.tech[0]}
          </span>
          <h3 className="mt-1 text-xl font-bold text-white tracking-tight px-4 leading-tight">
            {project.title.split(" - ").pop()}
          </h3>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex flex-col flex-1 p-6 space-y-4">
        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((badge) => (
            <span
              key={badge}
              className="text-[10px] font-mono font-medium rounded bg-gray-900 text-gray-400 border border-gray-800/80 px-2 py-0.5"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-900 text-sm">
          <div className="flex items-center space-x-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 text-gray-400 hover:text-white transition-colors"
            >
              <Github size={16} />
              <span>Source</span>
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-accent-secondary hover:text-white transition-colors"
              >
                <ExternalLink size={14} />
                <span>Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-1 text-xs text-gray-500 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/5"
          >
            <span>{isExpanded ? "Collapse" : "Explore"}</span>
            {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>

        {/* Expandable Key Features & Architecture */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-gray-900 space-y-4 text-xs">
                {/* Long description if available */}
                {project.longDescription && (
                  <div className="space-y-1">
                    <h4 className="font-semibold text-gray-300 uppercase tracking-wider text-[10px]">Overview</h4>
                    <p className="text-gray-400 leading-relaxed">{project.longDescription}</p>
                  </div>
                )}

                {/* Key Features */}
                <div className="space-y-1.5">
                  <h4 className="font-semibold text-gray-300 uppercase tracking-wider text-[10px]">Key Features</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-400 leading-normal pl-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-gray-400">
                        <span className="text-gray-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Architecture */}
                <div className="space-y-1">
                  <h4 className="font-semibold text-gray-300 uppercase tracking-wider text-[10px]">Architecture</h4>
                  <div className="rounded-lg bg-gray-950 p-2.5 border border-gray-900 font-mono text-[10px] text-gray-400 leading-relaxed">
                    {project.architecture}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
