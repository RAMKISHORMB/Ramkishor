"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { projects } from "@/constants/projects";
import type { ProjectEntry } from "@/types/portfolio";
import ProjectVisual from "./ProjectVisual";

export default function FeaturedProjects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);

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

  return (
    <motion.section
      id="projects"
      aria-labelledby="featured-projects-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 sm:p-8 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Engineering Case Studies
            </p>
            <h2
              id="featured-projects-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
            >
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/25 dark:border-cyan-400/30 hover:bg-blue-600/20 dark:hover:bg-cyan-400/20 transition-colors w-max focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
          >
            <span>Open Interactive Carousel</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {projects.map((project, idx) => {
            const isLead = idx === 0;
            return (
              <motion.article
                key={project.slug}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.3,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                }}
                className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-200 ${
                  prefersReducedMotion ? "" : "md:hover:-translate-y-0.5"
                } ${
                  isLead
                    ? "md:col-span-2 border-blue-500/45 dark:border-cyan-400/45 bg-gradient-to-br from-blue-50/90 via-white to-cyan-50/70 dark:from-navy-850 dark:via-navy-900 dark:to-blue-950/50 shadow-sm dark:shadow-[0_0_30px_-15px_rgba(6,182,212,0.35)] hover:border-blue-500/70 dark:hover:border-cyan-400/70"
                    : "border-slate-200 dark:border-blue-500/20 bg-slate-50/80 dark:bg-navy-850/85 hover:border-blue-500/50 dark:hover:border-cyan-400/50"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-semibold">
                      0{idx + 1} · {project.category}
                    </span>
                    {project.featured && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-600/15 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300 border border-blue-500/30 dark:border-cyan-400/30 shrink-0">
                        Featured Prototype
                      </span>
                    )}
                  </div>

                  {isLead ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                      <div className="lg:col-span-5">
                        <ProjectVisual slug={project.slug} />
                      </div>
                      <div className="lg:col-span-7 space-y-3">
                        <h3 className="text-xl sm:text-2xl font-bold font-glancyr700 text-slate-900 dark:text-white">
                          {project.fullTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {project.summary}
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-1.5 text-xs font-mono text-slate-700 dark:text-slate-200"
                            >
                              <CheckCircle2 className="size-3.5 text-blue-600 dark:text-cyan-400 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <>
                      <ProjectVisual slug={project.slug} />
                      <div className="space-y-2">
                        <h3 className="text-lg sm:text-xl font-bold font-glancyr700 text-slate-900 dark:text-white">
                          {project.fullTitle}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {project.summary}
                        </p>
                      </div>
                    </>
                  )}
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white dark:bg-navy-900 text-slate-700 dark:text-cyan-100 border border-slate-200 dark:border-blue-500/25"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200/80 dark:border-blue-500/15">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-navy-900 dark:text-cyan-200 border border-transparent dark:border-cyan-400/30 hover:bg-blue-600 dark:hover:bg-blue-600/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <GitHubLogoIcon className="size-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="size-3.5" />
                      </Link>

                      {project.demoUrl && (
                        <Link
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                        >
                          <span>{project.demoLabel ?? "Project Demo"}</span>
                          <ArrowUpRight className="size-3.5" />
                        </Link>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono border border-slate-200 dark:border-blue-500/25 bg-white dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                    >
                      <Layers className="size-3.5 text-blue-600 dark:text-cyan-400" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 bg-slate-950/75 dark:bg-navy-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-cyan-400/30 bg-white dark:bg-navy-900 p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-blue-500/20">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  {selectedProject.category}
                </p>
                <h3
                  id="case-study-title"
                  className="text-xl font-bold font-glancyr700 text-slate-900 dark:text-white mt-0.5"
                >
                  {selectedProject.fullTitle}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study details"
                className="size-9 rounded-xl border border-slate-200 dark:border-blue-500/30 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
              >
                <X className="size-4" />
              </button>
            </div>

            <ProjectVisual slug={selectedProject.slug} compact />

            <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-cyan-300 font-semibold mb-1">
                  Problem
                </p>
                <p>{selectedProject.problem}</p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-cyan-300 font-semibold mb-1">
                  Approach
                </p>
                <p>{selectedProject.approach}</p>
              </div>

              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-cyan-300 font-semibold mb-1.5">
                  Engineering Implementation
                </p>
                <ul className="space-y-1.5">
                  {selectedProject.implementation.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <CheckCircle2 className="size-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-blue-500/20">
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-navy-850 text-slate-700 dark:text-cyan-100 border border-slate-200 dark:border-blue-500/25"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-navy-850 dark:text-cyan-200 border border-transparent dark:border-cyan-400/30 hover:bg-blue-600 transition-colors"
                >
                  <GitHubLogoIcon className="size-3.5" />
                  <span>View Repository</span>
                  <ArrowUpRight className="size-3.5" />
                </Link>
                {selectedProject.demoUrl && (
                  <Link
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors"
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
