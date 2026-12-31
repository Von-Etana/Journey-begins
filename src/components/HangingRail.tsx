"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Product } from "@/config/products";
import { usePendulumPhysics } from "@/hooks/usePendulumPhysics";
import { GarmentPicture } from "@/components/GarmentPicture";

interface HangingRailProps {
  products: Product[];
  activeIndex: number | null;
  openIndex: number | null;
  onActiveChange: (index: number | null) => void;
  onSelectProduct: (index: number, rect: DOMRect | null) => void;
}

export function HangingRail({
  products,
  activeIndex,
  openIndex,
  onActiveChange,
  onSelectProduct,
}: HangingRailProps) {
  const prefersReducedMotion = useReducedMotion();
  const { registerNode, nudge } = usePendulumPhysics(products.length);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastPointerX = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchDragged = useRef<boolean>(false);

  const [viewport, setViewport] = useState({ width: 1440, height: 900 });

  useEffect(() => {
    const update = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  // Preload front images shortly after mount for instantaneous turns
  useEffect(() => {
    const timer = window.setTimeout(() => {
      products.forEach((p) => {
        const c = p.colours[0];
        if (!c) return;
        const img = new window.Image();
        img.src = c.front.replace(/\.png$/i, ".webp");
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, [products]);

  // Compute responsive rail geometry matching the spec
  const layout = useMemo(() => {
    const isMobile = viewport.width < 768;
    const railY = Math.round(viewport.height * (isMobile ? 0.34 : 0.4));
    const garmentH = isMobile
      ? Math.max(150, Math.min(250, viewport.height * 0.3))
      : Math.max(200, Math.min(380, viewport.height * 0.33));

    const sideWidths = products.map((p) => p.sideRatio * garmentH);
    const frontWidths = products.map((p) => p.ratio * garmentH);
    const avgSideW =
      sideWidths.reduce((a, b) => a + b, 0) / Math.max(1, sideWidths.length);
    const maxFrontW = Math.max(...frontWidths);

    const idealSpacing = 0.9 * avgSideW;
    const maxAvailableForGroup = Math.max(
      140,
      viewport.width - maxFrontW - (isMobile ? 36 : 96)
    );
    const maxSpacing =
      products.length > 1
        ? maxAvailableForGroup / (products.length - 1)
        : idealSpacing;
    const spacing = Math.min(idealSpacing, maxSpacing);

    const groupSpan = (products.length - 1) * spacing;
    const railWidth = Math.min(
      viewport.width - (isMobile ? 24 : 48),
      Math.max(groupSpan + maxFrontW + (isMobile ? 48 : 112), 280)
    );

    const baseCenters = products.map(
      (_, i) => (i - (products.length - 1) / 2) * spacing
    );

    // Part neighbours smoothly when a garment turns to front
    let partShift = 0;
    if (activeIndex !== null && products[activeIndex]) {
      const activeFrontW = frontWidths[activeIndex];
      const activeSideW = sideWidths[activeIndex];
      partShift = Math.max(
        0,
        activeFrontW * 0.52 + activeSideW * 0.35 - spacing + (isMobile ? 8 : 14)
      );
    }

    const xOffsets = baseCenters.map((base, i) => {
      if (activeIndex === null || i === activeIndex) return base;
      return i < activeIndex ? base - partShift : base + partShift;
    });

    return {
      isMobile,
      railY,
      garmentH,
      sideWidths,
      frontWidths,
      spacing,
      railWidth,
      baseCenters,
      xOffsets,
    };
  }, [activeIndex, products, viewport.height, viewport.width]);

  // Nudge garment slightly whenever activeIndex changes
  const prevActiveRef = useRef<number | null>(null);
  useEffect(() => {
    if (activeIndex !== null && activeIndex !== prevActiveRef.current) {
      const dir =
        prevActiveRef.current !== null && activeIndex > prevActiveRef.current
          ? -1
          : 1;
      nudge(activeIndex, dir * 10);
    }
    prevActiveRef.current = activeIndex;
  }, [activeIndex, nudge]);

  // Pointer hit-testing with 42% front-width hysteresis so hovering never flickers
  const pickIndexFromClientX = useCallback(
    (clientX: number) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect) return null;
      const localX = clientX - (rect.left + rect.width / 2);

      // Stay locked on active garment while pointer is within 42% of its front width
      if (activeIndex !== null) {
        const activeCenter = layout.baseCenters[activeIndex];
        const halfKeep = layout.frontWidths[activeIndex] * 0.42;
        if (Math.abs(localX - activeCenter) <= halfKeep) {
          return activeIndex;
        }
      }

      // Otherwise pick nearest garment centre within rail bounds
      const maxReach = layout.railWidth / 2 + 24;
      if (Math.abs(localX) > maxReach) return null;

      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < layout.baseCenters.length; i++) {
        const d = Math.abs(localX - layout.baseCenters[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      return bestIdx;
    },
    [activeIndex, layout.baseCenters, layout.frontWidths, layout.railWidth]
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (openIndex !== null || e.pointerType === "touch") return;

    const prevX = lastPointerX.current;
    lastPointerX.current = e.clientX;
    const dx = prevX !== null ? e.clientX - prevX : 0;

    const nextIdx = pickIndexFromClientX(e.clientX);
    if (nextIdx !== activeIndex) {
      onActiveChange(nextIdx);
    }

    // Subtle pendulum nudge to garments near pointer velocity
    if (Math.abs(dx) > 1.5 && nextIdx !== null) {
      const impulse = Math.max(-5, Math.min(5, -dx * 0.14));
      nudge(nextIdx, impulse);
      if (nextIdx > 0) nudge(nextIdx - 1, impulse * 0.45);
      if (nextIdx < products.length - 1) nudge(nextIdx + 1, impulse * 0.45);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (openIndex !== null || e.pointerType === "touch") return;
    lastPointerX.current = null;
    onActiveChange(null);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (openIndex !== null) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
    touchDragged.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (openIndex !== null) return;
    const x = e.touches[0]?.clientX;
    if (x == null) return;
    if (touchStartX.current !== null && Math.abs(x - touchStartX.current) > 12) {
      touchDragged.current = true;
      const nextIdx = pickIndexFromClientX(x);
      if (nextIdx !== null && nextIdx !== activeIndex) {
        onActiveChange(nextIdx);
      }
    }
  };

  const handleGarmentClick = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (touchDragged.current) {
      touchDragged.current = false;
      return;
    }
    // On touch/coarse pointers, first tap turns the piece; second tap opens it
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse && activeIndex !== index) {
      onActiveChange(index);
      return;
    }

    const el = itemRefs.current[index];
    onSelectProduct(index, el ? el.getBoundingClientRect() : null);
  };

  const rackTop = layout.railY - layout.garmentH * 0.04;
  const isBlurred = openIndex !== null;

  return (
    <motion.div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      animate={{
        opacity: isBlurred ? 0.32 : 1,
        filter: isBlurred ? "blur(7px)" : "blur(0px)",
      }}
      transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
      className="relative h-full w-full select-none"
    >
      {/* Wall-mounted chrome rail + brushed-steel brackets */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2"
        style={{
          top: `${layout.railY}px`,
          width: `${layout.railWidth}px`,
        }}
        aria-hidden="true"
      >
        {/* Left bracket */}
        <div className="rail-bracket absolute -top-3 left-6 flex flex-col items-center justify-between py-1.5">
          <span className="rail-screw" />
          <span className="rail-screw" />
        </div>
        {/* Right bracket */}
        <div className="rail-bracket absolute -top-3 right-6 flex flex-col items-center justify-between py-1.5">
          <span className="rail-screw" />
          <span className="rail-screw" />
        </div>
        {/* Chrome tube */}
        <div className="chrome-rail relative z-10 w-full" />
      </div>

      {/* Hanging garments */}
      <div
        role="list"
        aria-label="Drop 01 Collection"
        className="absolute inset-x-0"
        style={{ top: `${rackTop}px`, height: `${layout.garmentH}px` }}
      >
        {products.map((product, i) => {
          const colour = product.colours[0];
          const isActive = activeIndex === i;
          const isOpenCopy = openIndex === i;
          const sideW = layout.sideWidths[i];
          const frontW = layout.frontWidths[i];
          const zIndex = isActive
            ? 25
            : 12 - Math.abs(i - (activeIndex ?? Math.floor(products.length / 2)));

          return (
            <motion.div
              key={product.id}
              role="listitem"
              initial={
                prefersReducedMotion
                  ? { opacity: 0, x: layout.xOffsets[i] }
                  : { opacity: 0, y: -130, x: layout.xOffsets[i] }
              }
              animate={{
                opacity: isOpenCopy ? 0 : 1,
                y: 0,
                x: layout.xOffsets[i],
              }}
              transition={{
                opacity: { duration: isOpenCopy ? 0.12 : 0.6, delay: isOpenCopy ? 0 : i * 0.08 },
                y: {
                  duration: 0.72,
                  delay: i * 0.08,
                  ease: [0.5, 0, 0.35, 1],
                },
                x: {
                  duration: 0.6,
                  ease: [0.65, 0, 0.35, 1],
                },
              }}
              onAnimationComplete={(def) => {
                // Trigger gentle settle swing once on initial drop-in
                if (
                  typeof def === "object" &&
                  def !== null &&
                  "y" in def &&
                  !isOpenCopy
                ) {
                  nudge(i, (i % 2 === 0 ? 1 : -1) * 7.5);
                }
              }}
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                height: `${layout.garmentH}px`,
                width: `${frontW}px`,
                marginLeft: `${-frontW / 2}px`,
                zIndex,
                pointerEvents: isOpenCopy ? "none" : "auto",
              }}
            >
              {/* Pendulum pivot around the hanger hook */}
              <div
                ref={registerNode(i)}
                className="relative h-full w-full will-change-transform"
                style={{ transformOrigin: "50% 4%" }}
              >
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  type="button"
                  onClick={(e) => handleGarmentClick(i, e)}
                  onFocus={() => onActiveChange(i)}
                  aria-label={`${product.title}, ${colour.name}. Press Enter to inspect.`}
                  className="group relative block h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
                  style={{ perspective: "1100px" }}
                >
                  {/* SIDE-ON FACE */}
                  <motion.div
                    initial={false}
                    animate={
                      prefersReducedMotion
                        ? { opacity: isActive ? 0 : 1 }
                        : {
                            rotateY: isActive ? 90 : 0,
                            opacity: isActive ? 0 : 1,
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.25 }
                        : isActive
                        ? { duration: 0.26, ease: "easeIn" }
                        : { duration: 0.32, delay: 0.2, ease: "easeOut" }
                    }
                    style={{
                      width: `${sideW}px`,
                      height: `${layout.garmentH}px`,
                      left: "50%",
                      marginLeft: `${-sideW / 2}px`,
                      transformStyle: "preserve-3d",
                    }}
                    className="pointer-events-none absolute top-0 will-change-transform"
                  >
                    <GarmentPicture
                      src={colour.side || colour.front}
                      alt=""
                      priority
                      className="garment-wall-shadow absolute inset-0 block h-full w-full"
                      imgClassName="h-full w-full object-contain"
                    />
                    <GarmentPicture
                      src={colour.side || colour.front}
                      alt={`${product.title} side profile`}
                      priority
                      className="relative block h-full w-full"
                      imgClassName="h-full w-full object-contain"
                    />
                  </motion.div>

                  {/* FRONT-FACING FACE */}
                  <motion.div
                    initial={false}
                    animate={
                      prefersReducedMotion
                        ? { opacity: isActive ? 1 : 0 }
                        : {
                            rotateY: isActive ? 0 : -90,
                            opacity: isActive ? 1 : 0,
                          }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.25 }
                        : isActive
                        ? { duration: 0.34, delay: 0.24, ease: "easeOut" }
                        : { duration: 0.24, ease: "easeIn" }
                    }
                    style={{
                      width: `${frontW}px`,
                      height: `${layout.garmentH}px`,
                      transformStyle: "preserve-3d",
                    }}
                    className="pointer-events-none absolute inset-0 will-change-transform"
                  >
                    <GarmentPicture
                      src={colour.front}
                      alt=""
                      priority={i === 0}
                      className="garment-wall-shadow absolute inset-0 block h-full w-full"
                      imgClassName="h-full w-full object-contain"
                    />
                    <GarmentPicture
                      src={colour.front}
                      alt={`${product.title} front view`}
                      priority={i === 0}
                      className="relative block h-full w-full"
                      imgClassName="h-full w-full object-contain"
                    />
                  </motion.div>
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
