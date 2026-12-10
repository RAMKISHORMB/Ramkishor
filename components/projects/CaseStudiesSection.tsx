"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  GitBranch,
  ShieldAlert,
  X,
} from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { projects } from "@/constants/projects";
import type { ProjectEntry } from "@/types/portfolio";
import ProjectVisual from "../project-laboratory/ProjectVisual";

export default function CaseStudiesSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );
  const [claveView, setClaveView] = useState<"banner" | "architecture" | "svg">(
    "svg"
  );
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timerId: number | undefined;
    const onJumpProject = (event: Event) => {
      const custom = event as CustomEvent<{ slug?: string }>;
      const slug = custom.detail?.slug;
      if (!slug) return;
      setHighlightedSlug(slug);
      window.clearTimeout(timerId);
      timerId = window.setTimeout(() => setHighlightedSlug(null), 2800);
    };
    window.addEventListener("portfolio:jump-project", onJumpProject);
    return () => {
      window.removeEventListener("portfolio:jump-project", onJumpProject);
      window.clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const leadProject = projects[0];
  const secondaryProjects = projects.slice(1);

  return (
    <motion.section
      id="projects"
      aria-labelledby="projects-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.06 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-8 sm:py-12 scroll-mt-24 border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
            Engineering Case Studies
          </p>
          <h2
            id="projects-heading"
            className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
          >
            What I&apos;ve Built
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Engineering projects spanning autonomous simulation, computer
            vision, backend systems, and signal/data analysis.
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1120] text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors w-max focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
        >
          <span>Interactive Archive View</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      {/* Lead Prominent Case Study: 01 CLAVE */}
      <article
        id={`project-${leadProject.slug}`}
        className={`scroll-mt-28 rounded-3xl border bg-white/95 dark:bg-[#0B1120]/95 p-6 sm:p-8 shadow-sm dark:shadow-[0_24px_60px_-24px_rgba(37,99,235,0.3)] space-y-6 transition-all duration-300 ${
          highlightedSlug === leadProject.slug
            ? "border-cyan-400 ring-2 ring-cyan-400 shadow-[0_0_38px_-6px_rgba(6,182,212,0.55)]"
            : "border-blue-500/45"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-blue-600 dark:text-cyan-400 font-semibold">
            <span>01 / LEAD CASE STUDY</span>
            <span className="text-slate-400">·</span>
            <span>{leadProject.category}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {leadProject.recognition && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-500/12 text-amber-700 dark:text-amber-300 border border-amber-500/35">
                <Award className="size-3" />
                <span>{leadProject.recognition}</span>
              </span>
            )}
            <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-blue-500/12 text-blue-700 dark:text-blue-300 border border-blue-500/30">
              {leadProject.status}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* CLAVE Real Visuals + View Toggle */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]">
              {claveView === "svg" ? (
                <div className="size-full flex items-center justify-center p-2">
                  <ProjectVisual slug="clave" />
                </div>
              ) : (
                <Image
                  src={
                    claveView === "architecture" && leadProject.architectureSrc
                      ? leadProject.architectureSrc
                      : (leadProject.visualSrc ?? "/projects/clave-banner.svg")
                  }
                  alt={`CLAVE ${claveView}`}
                  fill
                  sizes="(max-width: 1024px) 95vw, 440px"
                  className="object-contain p-2 bg-white"
                />
              )}
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ["svg", "Animated Sim"],
                  ["banner", "Banner"],
                  ["architecture", "Architecture"],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setClaveView(mode)}
                  aria-pressed={claveView === mode}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors ${
                    claveView === mode
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 dark:bg-[#070B14] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-500"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Architecture Flow Pipeline */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/90 p-3.5 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                <GitBranch className="size-3.5" />
                <span>System Pipeline</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-slate-700 dark:text-slate-300">
                {leadProject.architectureFlow.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-0.5">
                      {step}
                    </span>
                    {idx < leadProject.architectureFlow.length - 1 && (
                      <span className="text-blue-500 dark:text-cyan-400">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* CLAVE Editorial Breakdown */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white">
              {leadProject.fullTitle}
            </h3>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {leadProject.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 dark:bg-[#070B14]/85 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <p className="font-mono uppercase text-[10px] tracking-wider text-blue-600 dark:text-cyan-400">
                  Problem
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {leadProject.problem}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-[#070B14]/85 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1">
                <p className="font-mono uppercase text-[10px] tracking-wider text-blue-600 dark:text-cyan-400">
                  Engineering Approach
                </p>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                  {leadProject.approach}
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Key Highlights
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-200">
                {leadProject.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="size-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 border-l-2 border-amber-500/60 pl-2.5">
              {leadProject.scopeDisclaimer}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={leadProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-900 text-white dark:bg-[#070B14] border border-slate-700 hover:border-blue-400 transition-colors"
                >
                  <GitHubLogoIcon className="size-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3" />
                </Link>
                {leadProject.demoUrl && (
                  <Link
                    href={leadProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                  >
                    <span>{leadProject.demoLabel ?? "Project Demo"}</span>
                    <ArrowUpRight className="size-3" />
                  </Link>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(leadProject)}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-700 dark:text-cyan-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-2 py-1"
              >
                <span>Read 9-Part Case Study</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Remaining Case Studies Grid (02 - 05) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
        {secondaryProjects.map((project, idx) => (
          <article
            key={project.slug}
            id={`project-${project.slug}`}
            className={`scroll-mt-28 rounded-2xl border bg-white/95 dark:bg-[#0B1120]/95 p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-300 ${
              highlightedSlug === project.slug
                ? "border-cyan-400 ring-2 ring-cyan-400 shadow-[0_0_34px_-6px_rgba(6,182,212,0.55)]"
                : "border-slate-200 dark:border-slate-800 hover:border-blue-500/60"
            }`}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-semibold">
                  0{idx + 2} · {project.category}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.recognition && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/35 font-semibold">
                      <Award className="size-3" />
                      <span>{project.recognition}</span>
                    </span>
                  )}
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-[#070B14] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    {project.status}
                  </span>
                </div>
              </div>

              <ProjectVisual slug={project.slug} />

              <div className="space-y-2">
                <h3 className="text-lg sm:text-xl font-bold font-glancyr700 text-slate-900 dark:text-white">
                  {project.fullTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Compact architecture pipeline strip */}
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/85 px-3 py-2 text-[10px] font-mono text-slate-600 dark:text-slate-300">
                <span className="text-blue-600 dark:text-cyan-400 font-semibold mr-1.5">
                  Pipeline:
                </span>
                {project.architectureFlow.join(" → ")}
              </div>

              {project.evaluationNote && (
                <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300 border-l-2 border-amber-500/60 pl-2.5">
                  {project.evaluationNote}
                </p>
              )}
            </div>

            <div className="space-y-3.5">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#070B14] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {project.scopeDisclaimer}
              </p>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 text-white dark:bg-[#070B14] border border-slate-700 hover:border-blue-400 transition-colors"
                >
                  <GitHubLogoIcon className="size-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="size-3" />
                </Link>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-blue-700 dark:text-cyan-400 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded px-2 py-1"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* 9-Part Engineering Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-blue-500/35 bg-white dark:bg-[#0B1120] p-6 sm:p-8 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
                  <span>{selectedProject.category}</span>
                  <span>·</span>
                  <span>{selectedProject.status}</span>
                </div>
                <h3
                  id="case-study-modal-title"
                  className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white"
                >
                  {selectedProject.fullTitle}
                </h3>
                {selectedProject.recognition && (
                  <p className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-700 dark:text-amber-300 font-semibold">
                    <Award className="size-3.5" />
                    <span>{selectedProject.recognition}</span>
                  </p>
                )}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
                className="inline-flex items-center justify-center size-9 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#070B14] text-slate-700 dark:text-slate-200 hover:border-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shrink-0"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Overview */}
            <div className="space-y-1">
              <p className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                1. Overview
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {selectedProject.summary}
              </p>
            </div>

            {(selectedProject.architectureSrc || selectedProject.visualSrc) && (
              <div className="relative w-full h-56 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white">
                <Image
                  src={
                    selectedProject.architectureSrc ??
                    selectedProject.visualSrc ??
                    ""
                  }
                  alt={`${selectedProject.title} diagram`}
                  fill
                  sizes="720px"
                  className="object-contain p-3"
                />
              </div>
            )}

            {/* Problem & Approach */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/85 p-4 space-y-1.5">
                <p className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">
                  2. Problem
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProject.problem}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/85 p-4 space-y-1.5">
                <p className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">
                  3. Engineering Approach
                </p>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProject.approach}
                </p>
              </div>
            </div>

            {/* Architecture Flow */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#070B14]/85 p-4 space-y-2">
              <p className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">
                4. System Architecture
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-200">
                {selectedProject.architectureFlow.map((step, idx) => (
                  <React.Fragment key={step}>
                    <span className="rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1">
                      {step}
                    </span>
                    {idx < selectedProject.architectureFlow.length - 1 && (
                      <span className="text-blue-500 dark:text-cyan-400">
                        →
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Implementation */}
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">
                6. Implementation Details
              </p>
              <ul className="space-y-2">
                {selectedProject.implementation.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed"
                  >
                    <CheckCircle2 className="size-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Highlights */}
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase text-blue-600 dark:text-cyan-400">
                7. Highlights &amp; Scope
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {selectedProject.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-center gap-2 text-xs font-mono text-slate-700 dark:text-slate-300"
                  >
                    <span className="size-1.5 rounded-full bg-cyan-500 shrink-0" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            {selectedProject.evaluationNote && (
              <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3 text-xs font-mono text-amber-800 dark:text-amber-200">
                Evaluation Note: {selectedProject.evaluationNote}
              </div>
            )}

            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 flex items-start gap-2 text-xs text-slate-700 dark:text-amber-100">
              <ShieldAlert className="size-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">8. Current Status: </strong>
                {selectedProject.scopeDisclaimer}
              </span>
            </div>

            {/* 5. Technologies & 9. Repository / Links */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <div className="space-y-1.5">
                <p className="text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                  5. Technologies Used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-[#070B14] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Link
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-slate-900 text-white dark:bg-[#070B14] border border-slate-700 hover:border-blue-400 transition-colors"
                >
                  <GitHubLogoIcon className="size-4" />
                  <span>Repository</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                {selectedProject.demoUrl && (
                  <Link
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                  >
                    <span>{selectedProject.demoLabel ?? "Project Demo"}</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.section>
  );
}
