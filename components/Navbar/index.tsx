"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks, profile } from "@/constants";
import ThemeToggler from "../theme/theme-toggler";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledId, setScrolledId] = useState<string>("home");
  const activeId =
    pathname === "/projects" ? "projects" : pathname === "/" ? scrolledId : "";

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
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header className="sticky top-3 z-40 w-full mb-6">
      <nav
        aria-label="Primary navigation"
        className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-white/90 dark:bg-navy-900/90 backdrop-blur-md px-3.5 sm:px-4 py-2.5 shadow-sm dark:shadow-[0_4px_30px_-15px_rgba(6,182,212,0.25)]"
      >
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/#home"
            onClick={() => {
              setMobileOpen(false);
              setScrolledId("home");
            }}
            className="flex items-center gap-2.5 group rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 shrink-0"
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
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setScrolledId(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
                      isActive
                        ? "bg-blue-600/12 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300 font-semibold border border-blue-500/25 dark:border-cyan-400/30"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-cyan-300 hover:bg-slate-100/80 dark:hover:bg-navy-800/80 border border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggler />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden inline-flex items-center justify-center size-9 rounded-xl border border-slate-200 dark:border-blue-500/25 bg-white/80 dark:bg-navy-850/90 text-slate-800 dark:text-cyan-300 hover:border-blue-400 dark:hover:border-cyan-400/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
            >
              {mobileOpen ? (
                <X className="size-4" />
              ) : (
                <Menu className="size-4" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="lg:hidden mt-3 pt-3 border-t border-slate-200/80 dark:border-blue-500/20 flex flex-col gap-1"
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
                  className={`px-3 py-2 rounded-xl text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
                    isActive
                      ? "bg-blue-600/10 text-blue-700 dark:bg-cyan-400/15 dark:text-cyan-300 font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-800/80 hover:text-blue-600 dark:hover:text-cyan-300"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
