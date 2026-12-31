"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Desktop-only GSAP quickTo morphing editorial cursor.
 * Reads `data-cursor="..."` on hovered elements to transform from a
 * subtle 10px obsidian dot into a sharp contextual studio pill.
 */
export function EditorialCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  // Step 1: Detect desktop fine pointer & reduced-motion preference
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (finePointer && !reduced) {
      setEnabled(true);
    }
  }, []);

  // Step 2: Attach GSAP quickTo listeners once the cursor node is mounted
  useEffect(() => {
    if (!enabled) return;
    const el = cursorRef.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.22, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.22, ease: "power3.out" });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = tagged?.getAttribute("data-cursor") || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onPointerLeave = () => {
      setVisible(false);
      setLabel(null);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[60] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-opacity duration-200 md:flex ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ease-out ${
          label
            ? "border border-white/25 bg-[#111111]/95 px-3.5 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.28)] backdrop-blur-xs"
            : "h-2.5 w-2.5 bg-[#111111] ring-2 ring-[#EDEDEA]/80"
        }`}
      >
        {label && (
          <span className="font-ui-micro whitespace-nowrap text-[9px] font-bold tracking-[0.16em] text-[#FFFFFF]">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
