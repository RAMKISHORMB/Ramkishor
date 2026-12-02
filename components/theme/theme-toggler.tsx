"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

export default function ThemeToggler() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { setTheme, resolvedTheme } = useTheme();

  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <Button
      type="button"
      onClick={toggleTheme}
      size="icon"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Dark mode · Switch to light" : "Light mode · Switch to dark"}
      className="rounded-xl border border-slate-200 dark:border-cyan-400/25 bg-white/90 dark:bg-navy-850/90 hover:bg-slate-100 dark:hover:bg-navy-800 hover:border-blue-400 dark:hover:border-cyan-400/60 relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-navy-950 transition-colors"
    >
      <div className="relative w-[1.05rem] h-[1.05rem]">
        <SunIcon
          className={
            "absolute inset-0 w-full h-full transition-all duration-300 ease-out " +
            (isDark
              ? "scale-0 -rotate-90 opacity-0 text-amber-500"
              : "scale-100 rotate-0 opacity-100 text-amber-500")
          }
          aria-hidden="true"
        />
        <MoonIcon
          className={
            "absolute inset-0 w-full h-full transition-all duration-300 ease-out " +
            (isDark
              ? "scale-100 rotate-0 opacity-100 text-cyan-300"
              : "scale-0 rotate-90 opacity-0 text-slate-700")
          }
          aria-hidden="true"
        />
      </div>
    </Button>
  );
}
