"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Code2, Database, Layers, Workflow } from "lucide-react";
import { education, profile } from "@/constants";

const pillars = [
  {
    icon: <Code2 className="size-4 text-blue-600 dark:text-cyan-400" />,
    title: "Frontend Interfaces",
    detail: "Responsive dashboards & interactive UIs in React, Next.js, and TypeScript.",
  },
  {
    icon: <Layers className="size-4 text-blue-600 dark:text-blue-400" />,
    title: "Backend & APIs",
    detail: "FastAPI REST endpoints, WebSocket streams, validation, and RBAC auth.",
  },
  {
    icon: <Database className="size-4 text-blue-600 dark:text-cyan-300" />,
    title: "Database Systems",
    detail: "SQLAlchemy relational modeling with PostgreSQL, SQLite, and audit trails.",
  },
  {
    icon: <Workflow className="size-4 text-blue-600 dark:text-cyan-400" />,
    title: "AI Integration",
    detail: "Connecting vision models, ONNX inference, and classifiers into real apps.",
  },
];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="about"
      aria-labelledby="about-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 sm:p-8 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              {profile.aboutHeading}
            </p>
            <h2
              id="about-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
            >
              {profile.aboutSubheading}
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl text-xs font-mono bg-blue-500/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/20 dark:border-cyan-400/25 w-max max-w-full shrink-0 sm:whitespace-nowrap">
            <Award className="size-3.5 shrink-0" />
            <span>{education.achievement}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5 items-start">
          <div className="lg:col-span-7 space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 dark:border-blue-500/20 bg-slate-50/80 dark:bg-navy-850/90 p-3.5 flex items-start gap-3 hover:border-blue-500/45 dark:hover:border-cyan-400/45 transition-colors"
              >
                <div className="size-8 rounded-lg bg-blue-500/10 dark:bg-navy-950 border border-blue-500/20 dark:border-cyan-400/25 flex items-center justify-center shrink-0 mt-0.5">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
