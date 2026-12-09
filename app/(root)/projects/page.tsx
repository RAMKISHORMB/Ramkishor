"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { projects } from "@/constants/projects";

export default function ProjectDisplay() {
  const router = useRouter();

  const cards = projects.map((project, index) => (
    <Card
      key={project.slug}
      card={{
        slug: project.slug,
        title: project.title,
        category: project.category,
        summary: project.summary,
        github: project.github,
        link: project.demoUrl,
        linkLabel: project.demoLabel,
        tags: project.tags,
        featured: project.featured,
      }}
      index={index}
    />
  ));

  return (
    <div className="w-full relative z-30 py-6">
      <div className="flex items-center justify-between gap-4 px-3 mb-6">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            onClick={() => router.push("/")}
            aria-label="Back to home"
            className="bg-white dark:bg-navy-850 border border-slate-200 dark:border-blue-500/30 hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-800 dark:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="size-4" />
          </Button>
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-cyan-400">
              Engineering Case Studies · {projects.length} Systems
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white">
              Selected Software Prototypes
            </h1>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
              Use the arrow controls, keyboard Left/Right keys, or horizontal scroll to explore.
            </p>
          </div>
        </div>
      </div>

      <Carousel items={cards} />
    </div>
  );
}
