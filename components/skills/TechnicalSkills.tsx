"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  LayoutGrid,
  ScanEye,
  ServerCog,
  Sparkles,
} from "lucide-react";
import { capabilityGroups } from "@/constants";
import type { CapabilityTechnology } from "@/types/portfolio";

const GROUP_ICONS: Record<string, React.ReactNode> = {
  "robotics-sim": <Bot className="size-4 text-blue-600 dark:text-cyan-400" />,
  "cv-ml": <ScanEye className="size-4 text-blue-600 dark:text-cyan-400" />,
  "backend-api": (
    <ServerCog className="size-4 text-blue-600 dark:text-cyan-400" />
  ),
  "frontend-apps": (
    <LayoutGrid className="size-4 text-blue-600 dark:text-cyan-400" />
  ),
  databases: <Database className="size-4 text-blue-600 dark:text-cyan-400" />,
  "embedded-tools": <Cpu className="size-4 text-blue-600 dark:text-cyan-400" />,
};

export default function TechnicalSkills() {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedByGroup, setSelectedByGroup] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        capabilityGroups.map((g) => [g.id, g.technologies[0]?.id ?? ""])
      )
  );

  const visibleGroups = useMemo(() => {
    if (activeFilter === "all") return capabilityGroups;
    return capabilityGroups.filter((g) => g.id === activeFilter);
  }, [activeFilter]);

  const selectedTechMap = useMemo(() => {
    const out: Record<string, CapabilityTechnology | undefined> = {};
    for (const group of capabilityGroups) {
      const targetId = selectedByGroup[group.id];
      out[group.id] =
        group.technologies.find((t) => t.id === targetId) ??
        group.technologies[0];
    }
    return out;
  }, [selectedByGroup]);

  return (
    <motion.section
      id="skills"
      aria-labelledby="skills-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
            <Sparkles className="size-3.5" />
            <span>Interactive Engineering Stack</span>
          </p>
          <h2
            id="skills-heading"
            className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
          >
            Technical Stack &amp; Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
            Filter by domain or click any technology chip to inspect exact
            system usage and architecture role.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter technical capabilities by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            onClick={() => setActiveFilter("all")}
            aria-pressed={activeFilter === "all"}
            className={`rounded-xl px-3 py-1.5 text-[11px] font-mono transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              activeFilter === "all"
                ? "bg-blue-600 text-white shadow-[0_6px_20px_-6px_rgba(37,99,235,0.65)] font-semibold"
                : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 hover:border-blue-500"
            }`}
          >
            All Domains
          </button>
          {capabilityGroups.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveFilter(g.id)}
              aria-pressed={activeFilter === g.id}
              className={`rounded-xl px-2.5 py-1.5 text-[11px] font-mono transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                activeFilter === g.id
                  ? "bg-blue-600 text-white shadow-[0_6px_20px_-6px_rgba(37,99,235,0.65)] font-semibold"
                  : "border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] text-slate-700 dark:text-slate-300 hover:border-blue-500"
              }`}
            >
              {g.code} · {g.title.split(" ")[0].replace(",", "")}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`grid gap-5 ${
          visibleGroups.length === 1
            ? "grid-cols-1 max-w-3xl"
            : "grid-cols-1 lg:grid-cols-2"
        }`}
      >
        {visibleGroups.map((group) => {
          const activeTech = selectedTechMap[group.id];

          return (
            <article
              key={group.id}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-gradient-to-br dark:from-[#0B1120] dark:to-[#070B14] p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm dark:shadow-[0_18px_48px_-28px_rgba(37,99,235,0.45)] hover:border-blue-500/70 dark:hover:border-cyan-400/60 transition-all"
            >
              {/* Subtle top electric accent line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500 via-cyan-400 to-transparent opacity-70 group-hover:opacity-100 transition-opacity"
              />

              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800/80 pb-3.5">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-blue-500/25 bg-blue-500/10 dark:bg-cyan-500/10">
                      {GROUP_ICONS[group.id]}
                    </span>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
                        Group {group.code}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold font-glancyr700 text-slate-900 dark:text-white leading-snug">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 text-right max-w-[165px]">
                    {group.evidenceLabel}
                  </span>
                </div>

                {/* Capabilities summary */}
                <ul className="space-y-1.5">
                  {group.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="size-3.5 shrink-0 mt-0.5 text-blue-600 dark:text-cyan-400" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {/* Interactive technology selector */}
                <div className="pt-1">
                  <div
                    role="tablist"
                    aria-label={`${group.title} technologies`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {group.technologies.map((tech) => {
                      const isSelected = activeTech?.id === tech.id;
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() =>
                            setSelectedByGroup((prev) => ({
                              ...prev,
                              [group.id]: tech.id,
                            }))
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-mono transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                            isSelected
                              ? "border-blue-500 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold shadow-sm"
                              : "border-slate-200 dark:border-slate-700/90 bg-slate-50 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:border-blue-500 dark:hover:border-cyan-400"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              isSelected
                                ? "bg-white"
                                : "bg-blue-500 dark:bg-cyan-400"
                            }`}
                          />
                          <span>{tech.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active technology inspector readout */}
              {activeTech && (
                <div className="rounded-xl border border-blue-500/20 dark:border-cyan-500/20 bg-slate-50/90 dark:bg-[#060A14]/95 p-3.5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-slate-900 dark:text-white">
                      <span className="relative flex size-2">
                        <span className="relative inline-flex rounded-full size-2 bg-cyan-400" />
                      </span>
                      {activeTech.name}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-mono border ${
                        activeTech.level === "Advanced R&D"
                          ? "border-blue-500/40 bg-blue-500/12 text-blue-700 dark:text-cyan-300"
                          : "border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300"
                      }`}
                    >
                      {activeTech.level}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      Purpose:{" "}
                    </strong>
                    {activeTech.usedFor}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      Execution:{" "}
                    </strong>
                    {activeTech.howApplied}
                  </p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </motion.section>
  );
}
