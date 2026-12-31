"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/config/brand";

const INTRO_KEY = "journey_begins_intro_seen_v1";

/**
 * Once-per-session GSAP split-curtain runway preloader on `/`.
 * Rapid 00 -> 100 counter, expanding neon hairline, and split top/bottom unveil.
 */
export function CinematicIntro() {
  const [active, setActive] = useState(false);
  const [count, setCount] = useState("00");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const topCurtainRef = useRef<HTMLDivElement | null>(null);
  const bottomCurtainRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    try {
      if (window.sessionStorage.getItem(INTRO_KEY) === "1") return;
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      return;
    }

    setActive(true);
  }, []);

  useEffect(() => {
    if (!active) return;

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setActive(false),
      });
      tlRef.current = tl;

      tl.to(counter, {
        val: 100,
        duration: 0.78,
        ease: "power2.inOut",
        onUpdate: () => {
          setCount(String(Math.round(counter.val)).padStart(2, "0"));
        },
      })
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "expo.inOut" },
          0.1
        )
        .to(
          labelRef.current,
          { opacity: 0, y: -10, duration: 0.25, ease: "power2.in" },
          0.82
        )
        .to(
          lineRef.current,
          { opacity: 0, duration: 0.2 },
          0.88
        )
        .to(
          topCurtainRef.current,
          { yPercent: -100, duration: 0.72, ease: "expo.inOut" },
          0.9
        )
        .to(
          bottomCurtainRef.current,
          { yPercent: 100, duration: 0.72, ease: "expo.inOut" },
          0.9
        );
    }, rootRef);

    return () => ctx.revert();
  }, [active]);

  if (!active) return null;

  return (
    <div
      ref={rootRef}
      onClick={() => {
        tlRef.current?.progress(1);
        setActive(false);
      }}
      aria-hidden="true"
      className="fixed inset-0 z-[70] cursor-pointer overflow-hidden select-none"
    >
      {/* Top Curtain */}
      <div
        ref={topCurtainRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#111111]"
      />
      {/* Bottom Curtain */}
      <div
        ref={bottomCurtainRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#111111]"
      />

      {/* Expanding monochrome hairline */}
      <div
        ref={lineRef}
        className="absolute top-1/2 right-0 left-0 h-[1px] origin-center bg-[#EDEDEA]"
        style={{ transform: "scaleX(0)" }}
      />

      {/* Centered Editorial Counter */}
      <div
        ref={labelRef}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center"
      >
        <p className="font-ui-micro text-[10px] tracking-[0.28em] text-[#EDEDEA]/75">
          {BRAND.name} · DROP 01
        </p>
        <p className="font-title-expanded text-5xl tracking-wider text-white sm:text-7xl">
          {count}
        </p>
        <p className="font-ui-micro text-[9px] text-white/35">
          LAGOS ATELIER · CLICK TO SKIP
        </p>
      </div>
    </div>
  );
}
