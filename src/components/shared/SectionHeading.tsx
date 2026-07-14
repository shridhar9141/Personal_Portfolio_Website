import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 text-left space-y-2", className)}>
      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
        <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-gray-400 sm:text-lg">
          {subtitle}
        </p>
      )}
      <div className="h-[2px] w-20 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-full" />
    </div>
  );
}
