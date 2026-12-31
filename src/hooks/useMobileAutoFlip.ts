"use client";

import { useEffect, useState } from "react";

/**
 * Automatically cycles through image indices every `intervalMs` (default 3000ms)
 * on mobile / coarse-pointer devices in a continuous loop.
 * Disabled on desktop fine pointers (which use hover) and when prefers-reduced-motion is set.
 */
export function useMobileAutoFlip(
  count: number,
  intervalMs = 3000
): number {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count <= 1 || typeof window === "undefined") return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const mobileMq = window.matchMedia("(max-width: 767px), (pointer: coarse)");

    let timer: number | null = null;

    const startOrStop = () => {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
      if (mobileMq.matches) {
        timer = window.setInterval(() => {
          setIndex((prev) => (prev + 1) % count);
        }, intervalMs);
      } else {
        setIndex(0);
      }
    };

    startOrStop();
    mobileMq.addEventListener("change", startOrStop);

    return () => {
      if (timer !== null) window.clearInterval(timer);
      mobileMq.removeEventListener("change", startOrStop);
    };
  }, [count, intervalMs]);

  return index;
}
