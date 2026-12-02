"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { projects } from "@/constants/projects";
import ProjectVisual from "./ProjectVisual";

export default function FeaturedProjects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="projects"
      aria-labelledby="featured-projects-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
      className="w-full scroll-mt-24"
    >
      <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/95 dark:bg-navy-900/90 backdrop-blur-md p-6 shadow-sm dark:shadow-[0_0_40px_-20px_rgba(6,182,212,0.2)]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-slate-200/80 dark:border-blue-500/20">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Selected Engineering Work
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-5">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.3,
                delay: prefersReducedMotion ? 0 : idx * 0.04,
              }}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-all duration-200 ${
                prefersReducedMotion ? "" : "md:hover:-translate-y-0.5"
              } ${
                project.featured
                  ? "border-blue-500/45 dark:border-cyan-400/45 bg-gradient-to-br from-blue-50/90 via-white to-cyan-50/70 dark:from-navy-850 dark:via-navy-900 dark:to-blue-950/50 shadow-sm dark:shadow-[0_0_30px_-15px_rgba(6,182,212,0.35)] hover:border-blue-500/70 dark:hover:border-cyan-400/70"
                  : "border-slate-200 dark:border-blue-500/20 bg-slate-50/80 dark:bg-navy-850/85 hover:border-blue-500/50 dark:hover:border-cyan-400/50"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-cyan-400 font-semibold">
                    0{idx + 1} · {project.category}
                  </span>
                  {project.featured && (
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-600/15 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300 border border-blue-500/30 dark:border-cyan-400/30 shrink-0">
                      Flagship
                    </span>
                  )}
                </div>

                <ProjectVisual slug={project.slug} />

                <h3 className="text-xl font-bold font-glancyr700 text-slate-900 dark:text-white pt-0.5">
                  {project.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.summary}
                </p>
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

                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/80 dark:border-blue-500/15">
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-900 text-white dark:bg-navy-900 dark:text-cyan-200 border border-transparent dark:border-cyan-400/30 hover:bg-blue-600 dark:hover:bg-blue-600/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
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
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-blue-600 text-white hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-navy-950"
                    >
                      <span>{project.demoLabel ?? "Project Demo"}</span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
