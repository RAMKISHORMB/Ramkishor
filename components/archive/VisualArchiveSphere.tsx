"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Orbit,
} from "lucide-react";
import { visualArchiveItems } from "@/constants";
import type { VisualArchiveItem } from "@/types/portfolio";
import ProjectVisual from "../project-laboratory/ProjectVisual";

const SPHERE_FACETS = Array.from({ length: 12 }, (_, idx) => {
  const item = visualArchiveItems[idx % visualArchiveItems.length];
  const row = idx < 6 ? -16 : 16;
  const yaw = (idx % 6) * 60 + (idx >= 6 ? 30 : 0);
  return {
    key: `${item.id}-${idx}`,
    item,
    rotX: row,
    rotY: yaw,
  };
});

export default function VisualArchiveSphere() {
  const prefersReducedMotion = useReducedMotion();
  const [rotY, setRotY] = useState(-18);
  const [rotX, setRotX] = useState(-4);
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const [viewMode, setViewMode] = useState<"sphere" | "grid">("sphere");
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const draggedDistanceRef = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion || paused || dragging || viewMode !== "sphere") {
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setRotY((prev) => prev - dt * 7);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [prefersReducedMotion, paused, dragging, viewMode]);

  const jumpToProject = (item: VisualArchiveItem) => {
    window.dispatchEvent(
      new CustomEvent("portfolio:jump-project", { detail: { slug: item.slug } })
    );
    const target = document.getElementById(`project-${item.slug}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      const projectsSection = document.getElementById("projects");
      projectsSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    draggedDistanceRef.current = 0;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !lastPosRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    draggedDistanceRef.current += Math.hypot(dx, dy);
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    setRotY((prev) => prev + dx * 0.35);
    setRotX((prev) => Math.max(-22, Math.min(22, prev - dy * 0.2)));
  };

  const handlePointerUp = () => {
    setDragging(false);
    lastPosRef.current = null;
  };

  const handleSphereKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setRotY((prev) => prev + 30);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setRotY((prev) => prev - 30);
    }
  };

  return (
    <motion.section
      id="archive"
      aria-labelledby="archive-heading"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      className="w-full py-6 sm:py-10 scroll-mt-24"
    >
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1120]/90 text-slate-900 dark:text-slate-100 p-6 sm:p-8 shadow-sm dark:shadow-[0_24px_60px_-24px_rgba(3,7,18,0.85)] overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-blue-600 dark:text-cyan-400 font-semibold">
              Interactive Visual Showcase
            </p>
            <h2
              id="archive-heading"
              className="text-2xl sm:text-3xl font-bold font-glancyr700 text-slate-900 dark:text-white"
            >
              Look What I&apos;ve Done
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              An interactive visual journey through the systems I&apos;ve
              explored, engineered, and built. Drag to inspect or select any
              item to jump directly to its case study in &ldquo;What I&apos;ve
              Built&rdquo;.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode("sphere")}
              aria-pressed={viewMode === "sphere"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                viewMode === "sphere"
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-blue-500"
              }`}
            >
              <Orbit className="size-3.5" />
              <span>3D Showcase</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                viewMode === "grid"
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 hover:border-blue-500"
              }`}
            >
              <Grid2X2 className="size-3.5" />
              <span>Gallery View</span>
            </button>
          </div>
        </div>

        {viewMode === "sphere" ? (
          <div className="mt-6">
            <div
              tabIndex={0}
              role="region"
              aria-label="Interactive rotating 3D showcase of engineering artifacts. Drag to rotate, or press left and right arrow keys. Select any card to jump to its case study."
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                handlePointerUp();
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onKeyDown={handleSphereKeyDown}
              className={`relative h-[380px] sm:h-[440px] w-full flex items-center justify-center overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.10),rgba(241,245,249,0.92)_68%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16),rgba(6,182,212,0.06)_45%,rgba(7,11,20,0.95)_80%)] border border-slate-200 dark:border-slate-800/80 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              style={{ perspective: "1150px" }}
            >
              {/* Subtle orbital reference ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[340px] sm:size-[420px] rounded-full border border-blue-500/15 dark:border-cyan-400/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute size-[220px] sm:size-[270px] rounded-full border border-dashed border-slate-400/20 dark:border-slate-600/30"
              />

              <div
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateZ(-210px) rotateX(${rotX}deg) rotateY(${rotY}deg)`,
                  transition: dragging
                    ? "none"
                    : "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="relative size-0 flex items-center justify-center"
              >
                {SPHERE_FACETS.map((facet) => (
                  <button
                    key={facet.key}
                    type="button"
                    aria-label={`Jump to ${facet.item.project} case study`}
                    onClick={() => {
                      if (draggedDistanceRef.current > 8) return;
                      jumpToProject(facet.item);
                    }}
                    style={{
                      transform: `rotateY(${facet.rotY}deg) rotateX(${facet.rotX}deg) translateZ(305px)`,
                      backfaceVisibility: "hidden",
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 w-[186px] sm:w-[222px] h-[144px] sm:h-[166px] rounded-xl border border-slate-300 dark:border-slate-700/80 bg-white/95 dark:bg-[#070B14]/95 p-2 shadow-lg hover:border-blue-500 dark:hover:border-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div className="relative w-full h-[96px] sm:h-[116px] rounded-lg overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                      {facet.item.preferAnimated || !facet.item.imageSrc ? (
                        <div className="size-full scale-[0.95] pointer-events-none">
                          <ProjectVisual slug={facet.item.slug} compact />
                        </div>
                      ) : (
                        <Image
                          src={facet.item.imageSrc}
                          alt={facet.item.title}
                          fill
                          sizes="220px"
                          className="object-contain p-1.5 bg-white pointer-events-none"
                        />
                      )}
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-1 text-left">
                      <span className="text-[10px] font-mono text-slate-900 dark:text-slate-100 truncate font-medium">
                        {facet.item.title}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[9px] font-mono text-blue-600 dark:text-cyan-400 shrink-0 group-hover:underline">
                        <span>Inspect</span>
                        <ArrowDownRight className="size-2.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mt-4">
              <button
                type="button"
                aria-label="Rotate showcase left"
                onClick={() => setRotY((prev) => prev + 45)}
                className="inline-flex items-center justify-center size-9 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ChevronLeft className="size-4" />
              </button>
              <span className="text-xs font-mono text-slate-600 dark:text-slate-400 text-center">
                Drag to rotate · Hover to pause · Click any card to inspect
              </span>
              <button
                type="button"
                aria-label="Rotate showcase right"
                onClick={() => setRotY((prev) => prev - 45)}
                className="inline-flex items-center justify-center size-9 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {visualArchiveItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpToProject(item)}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#070B14]/85 p-3 hover:border-blue-500 dark:hover:border-cyan-400 transition-colors space-y-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <div className="relative w-full h-36 rounded-xl overflow-hidden bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  {item.preferAnimated || !item.imageSrc ? (
                    <ProjectVisual slug={item.slug} />
                  ) : (
                    <Image
                      src={item.imageSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 280px"
                      className="object-contain p-2 bg-white"
                    />
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-blue-600 dark:text-cyan-400">
                    <span>{item.kind}</span>
                    <span className="inline-flex items-center gap-0.5">
                      <span>{item.project}</span>
                      <ArrowDownRight className="size-3" />
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-0.5">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.section>
  );
}
