"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * GSAP quickTo magnetic wrapper that gently pulls CTAs toward the pointer
 * on desktop and snaps back with a clean elastic settle.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 0.24,
}: MagneticButtonProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reduced) return;

    const xTo = gsap.quickTo(el, "x", {
      duration: 0.45,
      ease: "elastic.out(1, 0.45)",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: 0.45,
      ease: "elastic.out(1, 0.45)",
    });

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(Math.max(-10, Math.min(10, relX * strength)));
      yTo(Math.max(-8, Math.min(8, relY * strength)));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={wrapRef} className={`inline-block will-change-transform ${className}`}>
      {children}
    </div>
  );
}
