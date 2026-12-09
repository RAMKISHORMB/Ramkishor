"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { techGroups } from "@/constants";
import Badge from "../ui/badge";
import type { SkillDomainFilter, TechGroup } from "@/types/portfolio";

const domainIcons: Record<TechGroup["id"], React.ReactNode> = {
  frontend: <Layout className="size-4 text-blue-600 dark:text-cyan-400" />,
  backend: <Server className="size-4 text-blue-600 dark:text-blue-400" />,
  languages: <Code2 className="size-4 text-blue-600 dark:text-cyan-300" />,
  databases: <Database className="size-4 text-blue-600 dark:text-cyan-400" />,
  cloud: <Cloud className="size-4 text-blue-600 dark:text-blue-400" />,
  tools: <Wrench className="size-4 text-blue-600 dark:text-cyan-300" />,
  "ai-data": (
    <BrainCircuit className="size-4 text-blue-600 dark:text-cyan-400" />
  ),
};

const filters: Array<{ id: SkillDomainFilter; label: string }> = [
  { id: "all", label: "All Capabilities" },
  { id: "fullstack", label: "Full-Stack & Backend" },
  { id: "data-cloud", label: "Databases, Cloud & Tools" },
  { id: "ai", label: "AI & Data" },
];

export default function Techstack() {
  const [activeFilter, setActiveFilter] = useState<SkillDomainFilter>("all");
  const prefersReducedMotion = useReducedMotion();

  const visibleGroups =
    activeFilter === "all"
      ? techGroups
      : techGroups.filter((group) => group.filter === activeFilter);

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 sm:p-8 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Technical Capabilities
            </p>
            <h2
              id="skills-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
            >
              Engineering Stack
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter skills by engineering area"
            className="flex flex-wrap gap-1.5"
          >
            {filters.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={selected}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
                    selected
                      ? "bg-blue-600 text-white shadow-sm"
                      : "bg-slate-100 dark:bg-navy-850 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-blue-500/20 hover:border-blue-500/50 dark:hover:border-cyan-400/50"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 mt-5">
          {visibleGroups.map((group) => {
            const isPrimary = group.featured && activeFilter === "all";
            const colSpanClass = isPrimary
              ? "lg:col-span-6"
              : visibleGroups.length === 1
                ? "md:col-span-2 lg:col-span-12"
                : group.id === "ai-data" && activeFilter === "all"
                  ? "md:col-span-2 lg:col-span-12"
                  : "lg:col-span-6";

            return (
              <div
                key={group.id}
                className={`${colSpanClass} rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
                  group.featured
                    ? "border-blue-500/35 dark:border-cyan-400/35 bg-gradient-to-br from-blue-50/70 via-white to-slate-50 dark:from-navy-850 dark:via-navy-900 dark:to-blue-950/35 hover:border-blue-500/60 dark:hover:border-cyan-400/60"
                    : "border-slate-200 dark:border-blue-500/20 bg-slate-50/80 dark:bg-navy-850/85 hover:border-blue-500/45 dark:hover:border-cyan-400/45"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <div className="size-8 rounded-lg bg-blue-500/10 dark:bg-navy-950 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                        {domainIcons[group.id]}
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {group.label}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {group.subtitle}
                    </p>
                  </div>

                  {group.featured && (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/25 dark:border-cyan-400/25 shrink-0">
                      Core Focus
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
