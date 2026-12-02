"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "@/constants";
import ThemeToggler from "../theme/theme-toggler";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-3 z-40 w-full mb-6">
      <nav
        aria-label="Primary navigation"
        className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/85 dark:bg-navy-900/85 backdrop-blur-md px-4 py-2.5 shadow-sm dark:shadow-[0_4px_30px_-15px_rgba(6,182,212,0.25)]"
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
          >
            <span className="size-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 p-[1px] shrink-0">
              <span className="size-full rounded-[11px] bg-slate-950 dark:bg-navy-950 flex items-center justify-center font-glancyr700 text-xs tracking-wider text-cyan-300">
                RM
              </span>
            </span>
            <span className="font-bold text-sm tracking-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-300 transition-colors">
              {profile.shortName}
            </span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-slate-100/80 dark:hover:bg-navy-800/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <Link
              href="/projects"
              aria-label="Open interactive projects carousel"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-mono bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/25 dark:border-cyan-400/30 hover:bg-blue-600/20 dark:hover:bg-cyan-400/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
            >
              <span>All Projects</span>
              <ArrowUpRight className="size-3.5" />
            </Link>

            <ThemeToggler />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center size-9 rounded-xl border border-slate-200 dark:border-blue-500/25 bg-white/80 dark:bg-navy-850/90 text-slate-800 dark:text-cyan-300 hover:border-blue-400 dark:hover:border-cyan-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
            >
              {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-blue-500/20 flex flex-col gap-1"
          >
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-mono text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800/80 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/projects"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono bg-blue-600/10 text-blue-700 dark:bg-cyan-400/10 dark:text-cyan-300 border border-blue-500/25 dark:border-cyan-400/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
            >
              <span>Projects Carousel View</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
