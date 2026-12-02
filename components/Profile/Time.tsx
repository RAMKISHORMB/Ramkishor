"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { profile } from "@/constants";

const emptySubscribe = () => () => {};

export default function Time() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [time, setTime] = useState<Date>(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    const formattedDate = date.toLocaleDateString("en-US", {
      timeZone: profile.timezone,
      month: "2-digit",
      day: "2-digit",
      year: "numeric",
    });
    const formattedTime = date.toLocaleTimeString("en-US", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    return `${formattedDate}, ${formattedTime} IST`;
  };

  return (
    <div className="flex items-center justify-end">
      <time
        className="text-[10px] font-light text-slate-500 dark:text-slate-400 font-mono tabular-nums tracking-wider"
        dateTime={mounted ? time.toISOString() : undefined}
        aria-label="Current time in Asia/Kolkata"
      >
        {mounted ? formatDateTime(time) : "\u2013"}
      </time>
    </div>
  );
}
