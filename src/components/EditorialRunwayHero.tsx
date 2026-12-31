"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/config/products";
import { GarmentPicture } from "@/components/GarmentPicture";
import { useMobileAutoFlip } from "@/hooks/useMobileAutoFlip";

interface EditorialRunwayHeroProps {
  products: Product[];
  focusedIndex: number;
  openIndex: number | null;
  onFocusChange: (index: number) => void;
  onSelectProduct: (index: number) => void;
}

/**
 * Ascending → Enlarged Center Spotlight → Descending Sliding Runway Hero.
 * - Center card (offset 0): full scale (1.0), sharp focus, hover/mobile 3s back-print flip.
 * - Inner wings (±1): stepped down (0.78), tucked slightly behind.
 * - Outer wings (±2): stepped further (0.60), forming a balanced editorial pyramid.
 * - Supports click-to-focus, click-center-to-inspect, Prev/Next buttons, touch swipe, and auto-slide.
 */
export function EditorialRunwayHero({
  products,
  focusedIndex,
  openIndex,
  onFocusChange,
  onSelectProduct,
}: EditorialRunwayHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const mobileFlipTick = useMobileAutoFlip(12, 3000);

  const [isPaused, setIsPaused] = useState(false);
  const [centerHovered, setCenterHovered] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1440);
  const touchStartX = useRef<number | null>(null);

  const count = products.length;
  const isBlurred = openIndex !== null;

  useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  const goNext = useCallback(() => {
    onFocusChange((focusedIndex + 1) % count);
  }, [count, focusedIndex, onFocusChange]);

  const goPrev = useCallback(() => {
    onFocusChange((focusedIndex - 1 + count) % count);
  }, [count, focusedIndex, onFocusChange]);

  // Smooth auto-slide every 4.2s (pauses on hover, overlay open, or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || isBlurred || count <= 1) return;
    const id = window.setInterval(goNext, 4200);
    return () => window.clearInterval(id);
  }, [count, goNext, isBlurred, isPaused, prefersReducedMotion]);

  // Keyboard arrow navigation when overlay is closed
  useEffect(() => {
    if (isBlurred) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, isBlurred]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current !== null) {
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const diff = endX - touchStartX.current;
      if (Math.abs(diff) >= 40) {
        if (diff < 0) goNext();
        else goPrev();
      }
      touchStartX.current = null;
    }
    window.setTimeout(() => setIsPaused(false), 1800);
  };

  // Taller editorial card dimensions for a monumental frameless runway
  const isMobile = viewportWidth < 768;
  const isTablet = viewportWidth >= 768 && viewportWidth < 1100;
  const cardW = isMobile ? 240 : isTablet ? 300 : 365;
  const cardH = isMobile ? 345 : isTablet ? 430 : 510;

  const step1X = isMobile ? cardW * 0.64 : cardW * 0.78;
  const step2X = isMobile ? cardW * 1.15 : cardW * 1.44;

  return (
    <motion.div
      animate={{
        opacity: isBlurred ? 0.25 : 1,
        filter: isBlurred ? "blur(7px)" : "blur(0px)",
      }}
      transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        setCenterHovered(false);
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center select-none"
    >
      {/* Stepped Ascending → Enlarged Center → Descending Stage */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Drop 01 Flagship Outfits"
        className="relative flex w-full items-center justify-center overflow-hidden"
        style={{ height: `${cardH + 28}px` }}
      >
        {/* Minimal Prev / Next Controls */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous outfit"
          className="absolute top-1/2 left-3 z-40 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-[#FFFFFF]/85 text-[#111111] backdrop-blur-xs transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] md:left-8"
        >
          <ChevronLeft className="h-4 w-4 stroke-[1.75]" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next outfit"
          className="absolute top-1/2 right-3 z-40 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-[#FFFFFF]/85 text-[#111111] backdrop-blur-xs transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] md:right-8"
        >
          <ChevronRight className="h-4 w-4 stroke-[1.75]" />
        </button>

        {/* Sliding Outfit Cards */}
        {products.map((product, i) => {
          // Circular relative offset in [-2, -1, 0, +1, +2]
          const raw = (i - focusedIndex + count) % count;
          const offset = raw > Math.floor(count / 2) ? raw - count : raw;
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;

          let x = 0;
          let y = 0;
          let scale = 1;
          let opacity = 1;
          let zIndex = 30;

          if (absOffset === 1) {
            x = offset * step1X;
            y = 14;
            scale = 0.78;
            opacity = 0.82;
            zIndex = 20;
          } else if (absOffset === 2) {
            x = offset * step2X;
            y = 26;
            scale = 0.6;
            opacity = 0.46;
            zIndex = 10;
          } else if (absOffset > 2) {
            x = Math.sign(offset) * step2X * 1.3;
            y = 32;
            scale = 0.48;
            opacity = 0;
            zIndex = 0;
          }

          const colour = product.colours[0];
          const gallery =
            colour.gallery.length > 0
              ? colour.gallery
              : [{ label: "FRONT", src: colour.front }];

          // Center card flips on hover (desktop) or every 3s loop (mobile)
          const activeSlideIdx = isCenter
            ? isMobile
              ? mobileFlipTick % gallery.length
              : centerHovered && gallery.length > 1
              ? 1
              : 0
            : 0;
          const activeSlide = gallery[activeSlideIdx] || gallery[0];

          return (
            <motion.button
              key={product.id}
              type="button"
              data-cursor={isCenter ? "INSPECT" : "FOCUS"}
              aria-label={
                isCenter
                  ? `Inspect ${product.title}`
                  : `Focus ${product.title}`
              }
              aria-current={isCenter ? "true" : undefined}
              onMouseEnter={() => {
                if (isCenter) setCenterHovered(true);
              }}
              onMouseLeave={() => {
                if (isCenter) setCenterHovered(false);
              }}
              onClick={() => {
                if (isCenter) {
                  onSelectProduct(i);
                } else {
                  onFocusChange(i);
                }
              }}
              initial={false}
              animate={{
                x,
                y,
                scale,
                opacity,
              }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.25 }
                  : {
                      type: "spring",
                      stiffness: 185,
                      damping: 26,
                      mass: 0.9,
                    }
              }
              style={{
                width: `${cardW}px`,
                height: `${cardH}px`,
                zIndex,
              }}
              className="group absolute cursor-pointer overflow-hidden border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111]"
            >
              {/* Multi-angle crossfade stack */}
              {gallery.map((slide, sIdx) => (
                <GarmentPicture
                  key={slide.src}
                  src={slide.src}
                  alt={`${product.title} — ${slide.label}`}
                  priority={absOffset <= 1 && sIdx === 0}
                  className="absolute inset-0 block h-full w-full"
                  imgClassName={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                    sIdx === activeSlideIdx
                      ? "scale-100 opacity-100"
                      : "scale-[1.04] opacity-0"
                  }`}
                />
              ))}

              {/* Center Spotlight Top Badges */}
              {isCenter && (
                <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between">
                  <span className="font-ui-micro bg-[#FFFFFF]/92 px-2.5 py-0.5 text-[10px] font-bold text-[#111111] backdrop-blur-xs">
                    0{i + 1} / 0{count}
                  </span>
                  {gallery.length > 1 && (
                    <span className="font-ui-micro bg-[#111111]/85 px-2.5 py-0.5 text-[9px] text-[#FFFFFF] backdrop-blur-xs">
                      {activeSlide.label}
                    </span>
                  )}
                </div>
              )}

              {/* Minimal Corner Inspect Cue on Center Card */}
              {isCenter && (
                <span className="pointer-events-none absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-black/15 bg-[#FFFFFF]/90 text-[#111111] shadow-sm backdrop-blur-xs transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Minimal Hairline Progress Indicators */}
      <div
        role="tablist"
        aria-label="Select flagship outfit"
        className="mt-4 flex items-center gap-2"
      >
        {products.map((p, idx) => {
          const active = idx === focusedIndex;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`Show ${p.title}`}
              onClick={() => onFocusChange(idx)}
              className="group flex h-5 cursor-pointer items-center py-2"
            >
              <span
                className={`block h-[2px] transition-all duration-400 ${
                  active
                    ? "w-10 bg-[#111111]"
                    : "w-4 bg-black/20 group-hover:bg-black/50"
                }`}
              />
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
