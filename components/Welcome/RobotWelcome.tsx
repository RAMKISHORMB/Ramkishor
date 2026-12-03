"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { SkipForward, Volume2, VolumeX } from "lucide-react";
import RobotFallback from "./RobotFallback";
import type { WelcomePhase } from "./RobotCanvas";

const RobotCanvas = dynamic(() => import("./RobotCanvas"), {
  ssr: false,
});

const STORAGE_KEY = "ramkishor_welcome_seen";
const AUDIO_SRC = "/audio/robot-welcome.wav";
const FALLBACK_DURATION_SEC = 7.88;

const GREETING =
  "Hiii! Welcome to Ramkishor's portfolio! Let's explore his world of AI, robotics and autonomous systems!";

// Calibrated to the actual measured RMS envelope of public/audio/robot-welcome.wav (7.88s)
const WORD_CUES: Array<{ word: string; start: number; end: number }> = [
  { word: "Hiii!", start: 0.0, end: 0.55 },
  { word: "Welcome", start: 0.98, end: 1.38 },
  { word: "to", start: 1.38, end: 1.54 },
  { word: "Ramkishor's", start: 1.54, end: 2.15 },
  { word: "portfolio!", start: 2.15, end: 2.9 },
  { word: "Let's", start: 3.72, end: 4.05 },
  { word: "explore", start: 4.05, end: 4.55 },
  { word: "his", start: 4.55, end: 4.82 },
  { word: "world", start: 4.82, end: 5.22 },
  { word: "of", start: 5.22, end: 5.42 },
  { word: "AI,", start: 5.42, end: 5.88 },
  { word: "robotics", start: 5.88, end: 6.45 },
  { word: "and", start: 6.45, end: 6.72 },
  { word: "autonomous", start: 6.72, end: 7.26 },
  { word: "systems!", start: 7.26, end: 7.88 },
];

// Measured 0.25s RMS envelope used when audio is muted/blocked so mouth animation stays realistic
const FALLBACK_ENVELOPE = [
  0.55, 0.5, 0.0, 0.0, 0.35, 0.9, 0.72, 0.74, 0.82, 0.65, 0.7, 0.74, 0.2, 0.0,
  0.0, 0.52, 0.56, 0.85, 0.82, 0.8, 0.65, 0.64, 0.64, 0.85, 0.3, 0.45, 0.58,
  0.88, 0.45, 0.46, 0.2, 0.0,
];

const emptySubscribe = () => () => {};
const sessionListeners = new Set<() => void>();

function subscribeSessionWelcome(callback: () => void) {
  sessionListeners.add(callback);
  return () => {
    sessionListeners.delete(callback);
  };
}

function getShouldShowWelcomeSnapshot() {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== "1";
  } catch {
    return true;
  }
}

function markWelcomeCompletedInSession() {
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted modes
    }
  }
  sessionListeners.forEach((cb) => cb());
}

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

function subscribeViewport(callback: () => void) {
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
    const available = Boolean(gl);
    if (gl && "getExtension" in gl) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    }
    return available;
  } catch {
    return false;
  }
}

export default function RobotWelcome() {
  const shouldShow = useSyncExternalStore(
    subscribeSessionWelcome,
    getShouldShowWelcomeSnapshot,
    () => false
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => true
  );
  const isMobile = useSyncExternalStore(
    subscribeViewport,
    getIsMobileSnapshot,
    () => false
  );
  const webglAvailable = useSyncExternalStore(
    emptySubscribe,
    getWebGLSnapshot,
    () => false
  );
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const [phase, setPhase] = useState<WelcomePhase>("entering");
  const [currentTime, setCurrentTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const [audioBlocked, setAudioBlocked] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [speechLevelState, setSpeechLevelState] = useState(0);

  const speechLevelRef = useRef(0);
  const currentTimeRef = useRef(0);
  const mutedRef = useRef(muted);
  const audioBlockedRef = useRef(audioBlocked);
  const isMobileRef = useRef(isMobile);
  const webglFailedRef = useRef(webglFailed);
  const webglAvailableRef = useRef(webglAvailable);
  const usingAudioClockRef = useRef(false);
  const audioUnavailableRef = useRef(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const fallbackStartRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const skipBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    audioBlockedRef.current = audioBlocked;
  }, [audioBlocked]);

  useEffect(() => {
    isMobileRef.current = isMobile;
  }, [isMobile]);

  useEffect(() => {
    webglFailedRef.current = webglFailed;
  }, [webglFailed]);

  useEffect(() => {
    webglAvailableRef.current = webglAvailable;
  }, [webglAvailable]);

  const stopSpeechResources = useCallback(() => {
    if (finishTimerRef.current !== null) {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    usingAudioClockRef.current = false;
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    mediaSourceRef.current = null;
    gainNodeRef.current = null;
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
      analyserRef.current = null;
      dataArrayRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speechLevelRef.current = 0;
  }, []);

  const triggerAutoExit = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    speechLevelRef.current = 0;
    setSpeechLevelState(0);
    setPhase("finishing");

    finishTimerRef.current = window.setTimeout(() => {
      setPhase("exiting");
      exitTimerRef.current = window.setTimeout(() => {
        stopSpeechResources();
        markWelcomeCompletedInSession();
      }, 420);
    }, 650);
  }, [stopSpeechResources]);

  const handleSkip = useCallback(() => {
    if (typeof window !== "undefined") {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in restricted modes
      }
    }
    if (completedRef.current) {
      stopSpeechResources();
      markWelcomeCompletedInSession();
      return;
    }
    completedRef.current = true;
    setPhase("exiting");
    stopSpeechResources();
    exitTimerRef.current = window.setTimeout(() => {
      markWelcomeCompletedInSession();
    }, 220);
  }, [stopSpeechResources]);

  const ensureRunningAudioAnalyser = useCallback(
    async (audio: HTMLAudioElement): Promise<boolean> => {
      if (typeof window === "undefined") return false;
      try {
        const AudioContextCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioContextCtor) return false;

        let ctx = audioCtxRef.current;
        if (!ctx || ctx.state === "closed") {
          ctx = new AudioContextCtor();
          audioCtxRef.current = ctx;
        }

        if (ctx.state === "suspended") {
          await Promise.race([
            ctx.resume().catch(() => {}),
            new Promise<void>((resolve) => window.setTimeout(resolve, 120)),
          ]);
        }

        // Never bind createMediaElementSource while AudioContext is suspended;
        // doing so routes <audio> exclusively into a silent suspended context.
        if (ctx.state !== "running") {
          return false;
        }

        if (!mediaSourceRef.current) {
          const source = ctx.createMediaElementSource(audio);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 128;
          const gain = ctx.createGain();
          gain.gain.value = mutedRef.current ? 0 : 1;
          source.connect(analyser);
          analyser.connect(gain);
          gain.connect(ctx.destination);
          mediaSourceRef.current = source;
          analyserRef.current = analyser;
          gainNodeRef.current = gain;
          dataArrayRef.current = new Uint8Array(
            new ArrayBuffer(analyser.frequencyBinCount)
          );
        } else if (gainNodeRef.current) {
          gainNodeRef.current.gain.value = mutedRef.current ? 0 : 1;
        }

        return true;
      } catch {
        return false;
      }
    },
    []
  );

  const triggerSpeechSynthesisFallback = useCallback(() => {
    if (mutedRef.current) return false;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(GREETING);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            /david|mark|daniel|alex|google uk english male|robot|zira|aria/i.test(
              v.name
            )
        ) || voices.find((v) => v.lang.startsWith("en"));
      if (preferred) utterance.voice = preferred;
      utterance.pitch = 1.05;
      utterance.rate = 0.98;
      utterance.onend = () => {
        triggerAutoExit();
      };
      utterance.onerror = (event) => {
        if (event.error === "not-allowed" && !mutedRef.current) {
          audioBlockedRef.current = true;
          setAudioBlocked(true);
        }
      };
      window.speechSynthesis.speak(utterance);
      return true;
    } catch {
      return false;
    }
  }, [triggerAutoExit]);

  const handleEnableOrToggleMute = useCallback(async () => {
    const isCurrentlyBlocked = audioBlockedRef.current;
    const nextMuted = isCurrentlyBlocked ? false : !mutedRef.current;
    mutedRef.current = nextMuted;
    setMuted(nextMuted);

    const audio = audioRef.current;
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = nextMuted ? 0 : 1;
    }

    if (nextMuted) {
      if (audio) {
        audio.muted = true;
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    if (audioUnavailableRef.current || !audio) {
      if (isCurrentlyBlocked) {
        if (finishTimerRef.current !== null) {
          window.clearTimeout(finishTimerRef.current);
          finishTimerRef.current = null;
        }
        completedRef.current = false;
        fallbackStartRef.current = performance.now();
        currentTimeRef.current = 0;
        setCurrentTime(0);
        setPhase("speaking");
        audioBlockedRef.current = false;
        setAudioBlocked(false);
        triggerSpeechSynthesisFallback();
      }
      return;
    }

    audio.muted = false;

    if (isCurrentlyBlocked || audio.paused) {
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
      completedRef.current = false;
      if (isCurrentlyBlocked) {
        audio.currentTime = 0;
        currentTimeRef.current = 0;
        setCurrentTime(0);
      }

      // Invoke both play() and AudioContext resume synchronously within the click gesture
      const playPromise = audio.play();
      const analyserPromise = ensureRunningAudioAnalyser(audio);

      try {
        await playPromise;
        await analyserPromise;
        usingAudioClockRef.current = true;
        fallbackStartRef.current = null;
        audioBlockedRef.current = false;
        setPhase("speaking");
        setAudioBlocked(false);
      } catch {
        usingAudioClockRef.current = false;
        audioBlockedRef.current = true;
        setAudioBlocked(true);
        if (fallbackStartRef.current === null) {
          fallbackStartRef.current = performance.now();
        }
      }
    } else {
      await ensureRunningAudioAnalyser(audio);
    }
  }, [ensureRunningAudioAnalyser, triggerSpeechSynthesisFallback]);

  useEffect(() => {
    if (!shouldShow) return;

    completedRef.current = false;
    audioUnavailableRef.current = false;
    usingAudioClockRef.current = false;
    fallbackStartRef.current = null;
    currentTimeRef.current = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const audio = new Audio(AUDIO_SRC);
    audio.preload = "auto";
    audioRef.current = audio;

    let rafId: number | null = null;
    let cancelled = false;
    let speechFallbackTriggered = false;

    const handleAudioError = () => {
      if (cancelled || completedRef.current) return;
      audioUnavailableRef.current = true;
      usingAudioClockRef.current = false;
      if (fallbackStartRef.current === null) {
        fallbackStartRef.current = performance.now();
      }
      if (!speechFallbackTriggered) {
        speechFallbackTriggered = true;
        triggerSpeechSynthesisFallback();
      }
    };

    audio.onended = () => {
      if (!cancelled) {
        triggerAutoExit();
      }
    };
    audio.onerror = handleAudioError;

    const getEnvelopeLevel = (tSec: number) => {
      const idx = Math.min(
        Math.floor(tSec / 0.25),
        FALLBACK_ENVELOPE.length - 1
      );
      return FALLBACK_ENVELOPE[Math.max(0, idx)] ?? 0;
    };

    const startTimer = window.setTimeout(async () => {
      if (cancelled || completedRef.current) return;
      setPhase("speaking");

      if (prefersReducedMotion) {
        fallbackStartRef.current = performance.now();
        finishTimerRef.current = window.setTimeout(() => {
          triggerAutoExit();
        }, 4200);
        return;
      }

      if (audioUnavailableRef.current || audio.error) {
        handleAudioError();
        return;
      }

      try {
        // Attach Web Audio analyser ONLY if AudioContext is already unlocked/running;
        // otherwise keep <audio> wired directly to speakers so it cannot play silently.
        await ensureRunningAudioAnalyser(audio);
        if (cancelled || completedRef.current) return;
        await audio.play();
        if (cancelled || completedRef.current) return;
        usingAudioClockRef.current = true;
        fallbackStartRef.current = null;
        audioBlockedRef.current = false;
        setAudioBlocked(false);
      } catch (err) {
        if (cancelled || completedRef.current) return;
        usingAudioClockRef.current = false;
        const isMediaFailure =
          Boolean(audio.error) ||
          (err instanceof DOMException && err.name === "NotSupportedError");
        if (isMediaFailure) {
          handleAudioError();
          return;
        }
        // Autoplay blocked: continue smoothly with subtitle progression & visible Enable Voice control
        audioBlockedRef.current = true;
        setAudioBlocked(true);
        if (fallbackStartRef.current === null) {
          fallbackStartRef.current = performance.now();
        }
      }
    }, prefersReducedMotion ? 50 : 380);

    const tick = (now: number) => {
      if (cancelled || completedRef.current) return;

      let tSec = 0;
      if (usingAudioClockRef.current && audioRef.current && !audioRef.current.paused) {
        tSec = audioRef.current.currentTime;
      } else if (fallbackStartRef.current !== null) {
        tSec = (now - fallbackStartRef.current) / 1000;
        if (tSec >= FALLBACK_DURATION_SEC && !prefersReducedMotion) {
          currentTimeRef.current = FALLBACK_DURATION_SEC;
          setCurrentTime(FALLBACK_DURATION_SEC);
          triggerAutoExit();
          return;
        }
      } else {
        tSec = currentTimeRef.current;
      }

      currentTimeRef.current = tSec;
      setCurrentTime(tSec);

      let level = 0;
      if (
        usingAudioClockRef.current &&
        !mutedRef.current &&
        analyserRef.current &&
        dataArrayRef.current &&
        audioRef.current &&
        !audioRef.current.paused &&
        audioCtxRef.current?.state === "running"
      ) {
        analyserRef.current.getByteTimeDomainData(dataArrayRef.current);
        let sum = 0;
        for (let i = 0; i < dataArrayRef.current.length; i++) {
          const v = (dataArrayRef.current[i] - 128) / 128;
          sum += v * v;
        }
        const rms = Math.sqrt(sum / dataArrayRef.current.length);
        level = Math.min(rms * 4.2, 1);
      } else if (
        !mutedRef.current &&
        (usingAudioClockRef.current || !audioBlockedRef.current) &&
        tSec > 0 &&
        tSec < FALLBACK_DURATION_SEC
      ) {
        level = getEnvelopeLevel(tSec);
      }

      speechLevelRef.current = level;
      if (
        isMobileRef.current ||
        webglFailedRef.current ||
        !webglAvailableRef.current
      ) {
        setSpeechLevelState(level);
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.removeEventListener("keydown", onKeyDown);
      if (rafId !== null) cancelAnimationFrame(rafId);
      stopSpeechResources();
    };
  }, [
    ensureRunningAudioAnalyser,
    handleSkip,
    prefersReducedMotion,
    shouldShow,
    stopSpeechResources,
    triggerAutoExit,
    triggerSpeechSynthesisFallback,
  ]);

  const activeWordIndex = useMemo(() => {
    if (prefersReducedMotion) return WORD_CUES.length - 1;
    let active = -1;
    for (let i = 0; i < WORD_CUES.length; i++) {
      if (currentTime >= WORD_CUES[i].start) {
        active = i;
      }
    }
    return active;
  }, [currentTime, prefersReducedMotion]);

  const handleContextError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  if (!shouldShow) {
    return null;
  }

  const use3D =
    !prefersReducedMotion && !isMobile && webglAvailable && !webglFailed;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-robot-title"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/95 dark:bg-navy-950/95 backdrop-blur-md transition-opacity duration-[420ms] ${
        phase === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200 dark:border-cyan-400/30 bg-white/95 dark:bg-navy-900/95 shadow-xl dark:shadow-[0_0_60px_-20px_rgba(6,182,212,0.35)] p-5 sm:p-7 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
            <span
              id="welcome-robot-title"
              className="text-xs font-mono uppercase tracking-widest text-blue-700 dark:text-cyan-300 font-semibold"
            >
              AI Robotics Assistant · Welcome
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleEnableOrToggleMute}
              aria-pressed={!audioBlocked && !muted}
              aria-label={
                audioBlocked
                  ? "Enable voice playback"
                  : muted
                    ? "Unmute robot voice"
                    : "Mute robot voice"
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400 ${
                audioBlocked
                  ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-500 shadow-sm"
                  : "border-slate-200 dark:border-blue-500/30 bg-slate-50 dark:bg-navy-850 text-slate-700 dark:text-cyan-200 hover:border-blue-500 dark:hover:border-cyan-400"
              }`}
            >
              {audioBlocked ? (
                <>
                  <Volume2 className="size-3.5 text-white" />
                  <span>Enable Voice</span>
                </>
              ) : muted ? (
                <>
                  <VolumeX className="size-3.5 text-slate-500" />
                  <span>Muted</span>
                </>
              ) : (
                <>
                  <Volume2 className="size-3.5 text-blue-600 dark:text-cyan-400" />
                  <span>Voice On</span>
                </>
              )}
            </button>

            <button
              ref={skipBtnRef}
              type="button"
              onClick={handleSkip}
              aria-label="Skip welcome and enter portfolio"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono bg-slate-900 text-white dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 dark:focus-visible:ring-cyan-400"
            >
              <span>Skip</span>
              <SkipForward className="size-3.5" />
            </button>
          </div>
        </div>

        <div className="w-full h-[250px] sm:h-[310px]">
          {use3D ? (
            <RobotCanvas
              isDark={isDark}
              paused={phase === "exiting"}
              phase={phase}
              speechLevelRef={speechLevelRef}
              onContextError={handleContextError}
            />
          ) : (
            <RobotFallback
              speaking={phase === "speaking"}
              speechLevel={speechLevelState}
              phase={phase}
              reducedMotion={prefersReducedMotion}
            />
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/90 dark:border-blue-500/20 bg-slate-50/90 dark:bg-navy-950/85 px-4 py-4 min-h-[84px] flex flex-col justify-center gap-2">
          <p className="sr-only" aria-live="polite">
            {GREETING}
          </p>
          <p
            aria-hidden="true"
            className="text-sm sm:text-base font-medium leading-relaxed text-center"
          >
            {WORD_CUES.map((cue, idx) => {
              const isSpoken = idx <= activeWordIndex;
              const isCurrent = idx === activeWordIndex && !prefersReducedMotion;
              return (
                <span
                  key={idx}
                  className={`inline-block mr-1.5 transition-colors duration-150 ${
                    isCurrent
                      ? "text-blue-700 dark:text-cyan-300 font-semibold"
                      : isSpoken
                        ? "text-slate-900 dark:text-white"
                        : "text-slate-400 dark:text-slate-500"
                  }`}
                >
                  {cue.word}
                </span>
              );
            })}
          </p>

          <p className="text-[11px] font-mono text-center text-slate-500 dark:text-slate-400">
            {audioBlocked
              ? "Browser autoplay paused audio — click Enable Voice to hear the robot or continue reading."
              : "RAMKISHOR M B · Portfolio Intro (shows once per session)"}
          </p>
        </div>
      </div>
    </div>
  );
}
