"use client";

import React, { useCallback, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import LidarFallback from "./LidarFallback";
import Time from "../Profile/Time";

const LidarCanvas = dynamic(() => import("./LidarCanvas"), {
  ssr: false,
  loading: () => <LidarFallback />,
});

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return true;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function subscribeViewportWidth(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

function getIsMobileSnapshot() {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768;
}

function getWebGLSnapshot() {
  if (typeof window === "undefined") return false;
  try {
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") ||
      testCanvas.getContext("webgl") ||
      testCanvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function LidarViewport() {
  const [webglFailed, setWebglFailed] = useState(false);
  const { resolvedTheme } = useTheme();

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isDark = mounted && resolvedTheme === "dark";

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => true
  );

  const webglAvailable = useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    () => false
  );

  const isMobile = useSyncExternalStore(
    subscribeViewportWidth,
    getIsMobileSnapshot,
    () => false
  );

  const handleContextError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const shouldRender3D =
    !prefersReducedMotion && webglAvailable && !webglFailed;

  return (
    <div
      role="region"
      aria-label="Conceptual 3D LiDAR point-cloud autonomous systems illustration"
      className="size-full flex flex-col justify-between gap-3 relative"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-blue-600/10 text-blue-700 border border-blue-500/25 dark:bg-blue-500/15 dark:text-cyan-300 dark:border-cyan-400/30">
            PERCEPTION
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 border border-sky-500/25 dark:bg-navy-850 dark:text-blue-300 dark:border-blue-500/30">
            LIDAR
          </span>
          <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 dark:bg-navy-850 dark:text-slate-300 dark:border-blue-500/20">
            AUTONOMOUS SYSTEMS
          </span>
        </div>
      </div>

      <div className="relative flex-1 min-h-[230px] sm:min-h-[250px]">
        {shouldRender3D ? (
          <LidarCanvas
            isMobile={isMobile}
            isDark={isDark}
            onContextError={handleContextError}
          />
        ) : (
          <LidarFallback />
        )}
      </div>

      <p className="sr-only">
        Conceptual illustration of a LiDAR point-cloud corridor with a rotating
        angular scan sweep and wireframe obstacle bounding boxes.
      </p>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/80 dark:border-blue-500/20 text-[11px] font-mono text-slate-500 dark:text-slate-400">
        <span>Conceptual LiDAR Point-Cloud Illustration</span>
        <Time />
      </div>
    </div>
  );
}
