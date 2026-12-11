"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import QueueLabVisualizer from "./QueueLabVisualizer";
import TaskOpsVisualizer from "./TaskOpsVisualizer";
import LinuxDevOpsTerminal from "./LinuxDevOpsTerminal";
import OrcasterOpenSourceCard from "./OrcasterOpenSourceCard";
import PatentShowcaseCard from "./PatentShowcaseCard";
import HenngeJourneyCard from "./HenngeJourneyCard";

export default function SignatureAchievementsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="signature-achievements"
      aria-labelledby="signature-achievements-heading"
      className="w-full py-12 sm:py-16 scroll-mt-24 border-b border-slate-200/80 dark:border-slate-800/80 space-y-8"
    >
      {/* Section Heading Band */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.38 }}
        className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4"
      >
        <div className="space-y-2 max-w-3xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-blue-700 dark:text-cyan-400">
            01 — Six Signature Engineering Achievements
          </p>
          <h2
            id="signature-achievements-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold font-glancyr700 text-slate-900 dark:text-white tracking-tight"
          >
            Distributed Infrastructure, Open-Source Fix, Patent &amp; Global Engineering Readiness
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Interactive engineering showcases spanning asynchronous queues, Dockerized full-stack architecture, systems scripting, upstream open-source bug resolution, healthcare workflow patenting, and international internship readiness.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono shrink-0">
          {[
            "01 QueueLab",
            "02 TaskOps",
            "03 Linux Lab",
            "04 Orcaster #116",
            "05 Patent",
            "06 HENNGE GIP",
          ].map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-blue-500/25 bg-white/90 dark:bg-navy-900/90 text-slate-700 dark:text-cyan-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Tier 1 — Flagship Full-Width Distributed Architecture Showcase */}
      <QueueLabVisualizer />

      {/* Tier 2 — Containerized Stack + Linux & DevOps Mastery Pair */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <TaskOpsVisualizer />
        </div>
        <div className="lg:col-span-6">
          <LinuxDevOpsTerminal />
        </div>
      </div>

      {/* Tier 3 — Upstream Open-Source Contribution Spotlight (#open-source) */}
      <OrcasterOpenSourceCard />

      {/* Tier 4 — Healthcare Patent & HENNGE Candidacy Closing Pair */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6">
          <PatentShowcaseCard />
        </div>
        <div className="lg:col-span-6">
          <HenngeJourneyCard />
        </div>
      </div>
    </section>
  );
}
