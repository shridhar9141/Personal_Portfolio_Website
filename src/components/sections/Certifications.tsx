"use client";

import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { AnimatedContainer } from "@/components/shared/AnimatedContainer";
import { certificationsData } from "@/data/certifications";
import { Award, FileCheck, ExternalLink, Calendar } from "lucide-react";

export function Certifications() {
  const hasCertifications = certificationsData && certificationsData.length > 0;

  return (
    <section id="certifications" className="relative z-10 bg-slate-950 py-20 lg:py-24 px-4 sm:px-6 lg:px-8 border-t border-gray-900">
      <div className="mx-auto max-w-7xl">
        <AnimatedContainer delay={0.1}>
          <SectionHeading
            title="Certifications"
            subtitle="Professional credentials and specialized training courses."
          />
        </AnimatedContainer>

        {hasCertifications ? (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificationsData.map((cert, index) => (
              <AnimatedContainer
                key={cert.id}
                delay={0.1 * index}
                direction="up"
                className="group relative rounded-xl border border-gray-800 bg-slate-900/20 p-6 backdrop-blur-sm transition-all hover:border-gray-700 hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="rounded-lg bg-gray-950 p-2 text-accent-primary border border-gray-900 w-fit">
                      <Award size={20} />
                    </div>
                    <h3 className="font-bold text-white text-base tracking-tight leading-tight group-hover:text-accent-secondary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">{cert.issuer}</p>
                  </div>
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-white transition-colors"
                      aria-label={`Verify certificate for ${cert.title}`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
                <div className="mt-6 flex items-center justify-between text-[10px] font-mono text-gray-500 border-t border-gray-900 pt-4">
                  <span className="flex items-center space-x-1">
                    <Calendar size={10} />
                    <span>Issued {cert.date}</span>
                  </span>
                  <span className="text-accent-secondary uppercase font-semibold tracking-wider">
                    Verified
                  </span>
                </div>
              </AnimatedContainer>
            ))}
          </div>
        ) : (
          /* Premium Empty State */
          <AnimatedContainer delay={0.2} className="mt-12 max-w-xl mx-auto">
            <div className="rounded-2xl border border-dashed border-gray-800 bg-slate-900/10 p-8 text-center space-y-4">
              <div className="mx-auto rounded-full bg-slate-900 p-4 border border-gray-800 w-fit text-gray-600">
                <FileCheck size={32} />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-gray-400">Certifications will appear here</h3>
                <p className="text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Earned credentials from AWS, Meta, or Google will populate this grid as they are achieved. Structured data is ready for instant upgrades.
                </p>
              </div>
            </div>
          </AnimatedContainer>
        )}
      </div>
    </section>
  );
}
