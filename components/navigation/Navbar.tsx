"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/constants";
import ThemeToggler from "../theme/theme-toggler";
import { useResumeModal } from "../resume/ResumeModal";

export default function FloatingNavbar() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { openResumeModal } = useResumeModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledId, setScrolledId] = useState<string>("home");

  const activeId =
    pathname === "/projects" ? "projects" : pathname === "/" ? scrolledId : "";

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setScrolledId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-18% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const primaryLinks = navLinks.filter((item) => item.id !== "contact");

  return (
    <header className="sticky top-3 z-40 w-full mb-5">
      <nav
        aria-label="Primary navigation"
        className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-xl px-3 sm:px-4 py-2.5 shadow-sm"
      >
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/#home"
            onClick={() => {
              setMobileOpen(false);
              setScrolledId("home");
            }}
            className="flex items-center gap-2 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 shrink-0"
          >
            <span className="size-8 rounded-full bg-blue-600/15 border border-blue-500/40 flex items-center justify-center font-glancyr700 text-xs tracking-wider text-blue-700 dark:text-cyan-300 shrink-0">
              RM
            </span>
            <span className="font-bold text-xs sm:text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
              {profile.shortName}
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-0.5">
            {primaryLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setScrolledId(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`whitespace-nowrap px-2 py-1.5 rounded-lg text-[11px] xl:text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? "bg-blue-600/15 text-blue-700 dark:bg-blue-500/20 dark:text-cyan-300 font-semibold"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-navy-800/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={openResumeModal}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] xl:text-xs font-mono border border-slate-200 dark:border-blue-500/25 bg-slate-50 dark:bg-navy-950 text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <FileDown className="size-3.5 text-blue-600 dark:text-cyan-400" />
              <span>Resume</span>
            </button>

            <Link
              href="/#contact"
              onClick={() => setScrolledId("contact")}
              className="hidden lg:inline-flex items-center px-3 py-1.5 rounded-xl text-[11px] xl:text-xs font-mono font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              Contact
            </Link>

            <ThemeToggler />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden inline-flex items-center justify-center size-9 rounded-xl border border-slate-200 dark:border-blue-500/25 bg-white/80 dark:bg-navy-950 text-slate-800 dark:text-slate-200 hover:border-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {mobileOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="lg:hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-col gap-1 overflow-hidden"
            >
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setScrolledId(item.id);
                      setMobileOpen(false);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3 py-2 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isActive
                        ? "bg-blue-600/12 text-blue-700 dark:text-cyan-300 font-semibold"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openResumeModal();
                }}
                className="sm:hidden mt-1 inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-mono bg-blue-600/10 text-blue-700 dark:text-cyan-300 border border-blue-500/25"
              >
                <FileDown className="size-3.5" />
                <span>Download Resume (EN / 日本語)</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
