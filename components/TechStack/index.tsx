"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Cpu, Database, Server } from "lucide-react";
import { techGroups } from "@/constants";
import Badge from "../ui/badge";
import type { TechGroup } from "@/types/portfolio";

const domainIcons: Record<TechGroup["id"], React.ReactNode> = {
  "ai-cv": <BrainCircuit className="size-4 text-blue-600 dark:text-cyan-400" />,
  "robotics-embedded": <Cpu className="size-4 text-blue-600 dark:text-cyan-300" />,
  "backend-fullstack": <Server className="size-4 text-blue-600 dark:text-blue-400" />,
  "data-cloud": <Database className="size-4 text-blue-600 dark:text-cyan-400" />,
};

const Techstack = () => {
  return (
    <motion.section
      id="domains"
      aria-labelledby="domains-heading"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: 0.05 }}
      className="lg:col-span-7 rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 flex flex-col justify-between gap-5 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-slate-200/80 dark:border-blue-500/20">
        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
            Technical Domains
          </p>
          <h2
            id="domains-heading"
            className="text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
          >
            Core Engineering Stack
          </h2>
        </div>
        <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Verified technologies across shipped prototypes
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {techGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-50/80 dark:bg-navy-850/85 p-4 flex flex-col justify-between gap-3 hover:border-blue-500/45 dark:hover:border-cyan-400/45 transition-colors"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <div className="size-7 rounded-lg bg-blue-500/10 dark:bg-navy-950 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center shrink-0">
                  {domainIcons[group.id]}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {group.label}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {group.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <Badge key={item}>{item}</Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
};

export default Techstack;
