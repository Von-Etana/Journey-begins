"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/config/products";
import { BRAND } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";

interface ProductOverlayProps {
  products: Product[];
  openIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function ProductOverlay({
  products,
  openIndex,
  onClose,
  onNavigate,
}: ProductOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const { formatPrice } = useStore();
  const [colourIdx, setColourIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [navDirection, setNavDirection] = useState<1 | -1>(1);

  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const product = openIndex !== null ? products[openIndex] : null;
  const colour = product
    ? product.colours[colourIdx] || product.colours[0]
    : null;
  const gallery = colour?.gallery?.length
    ? colour.gallery
    : colour
    ? [{ label: "FRONT", src: colour.front }]
    : [];
  const activeSlide = gallery[angleIdx] || gallery[0];

  useEffect(() => {
    setColourIdx(0);
    setAngleIdx(0);
  }, [openIndex]);

  useEffect(() => {
    if (openIndex !== null) {
      const id = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [openIndex]);

  const goPrev = useCallback(() => {
    if (openIndex === null) return;
    setNavDirection(-1);
    onNavigate((openIndex - 1 + products.length) % products.length);
  }, [onNavigate, openIndex, products.length]);

  const goNext = useCallback(() => {
    if (openIndex === null) return;
    setNavDirection(1);
    onNavigate((openIndex + 1) % products.length);
  }, [onNavigate, openIndex, products.length]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onClose, openIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) >= 50) {
      if (diff < 0) goNext();
      else goPrev();
    }
  };

  const availabilityHref = product
    ? BRAND.useBuiltInStore
      ? `/product/${product.id}?colour=${colourIdx}`
      : product.availabilityUrl
    : "/";

  return (
    <AnimatePresence>
      {product && colour && activeSlide && (
        <motion.section
          key="product-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={onClose}
          aria-label={`Inspect ${product.title}`}
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#EDEDEA]/92 px-4 pt-12 pb-12 backdrop-blur-md"
        >
          {/* Close button top-right */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="font-ui-micro fixed top-5 right-6 z-50 flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-end text-[#111111] transition-opacity hover:opacity-60"
          >
            CLOSE ✕
          </button>

          {/* Prev / Next edge arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label="Previous outfit"
            className="fixed top-1/2 left-3 z-50 flex h-[46px] w-[46px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-[#FFFFFF]/85 text-[#111111] backdrop-blur-xs transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] md:left-7"
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.5]" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label="Next outfit"
            className="fixed top-1/2 right-3 z-50 flex h-[46px] w-[46px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-black/20 bg-[#FFFFFF]/85 text-[#111111] backdrop-blur-xs transition-all hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF] md:right-7"
          >
            <ChevronRight className="h-5 w-5 stroke-[1.5]" />
          </button>

          {/* Centered Editorial Portrait Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-2xl flex-col items-center"
          >
            <AnimatePresence mode="wait" custom={navDirection}>
              <motion.div
                key={product.id}
                custom={navDirection}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { x: navDirection * 60, opacity: 0, scale: 0.96 }
                }
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { x: navDirection * -60, opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden border border-black/12 bg-[#F4F4F0] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.28)]"
                style={{
                  height: "min(60vh, 580px)",
                  aspectRatio: "4 / 5",
                }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide.src}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="h-full w-full"
                  >
                    <GarmentPicture
                      src={activeSlide.src}
                      alt={`${product.title} — ${activeSlide.label}`}
                      priority
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {/* Info & Multi-Angle Controls */}
            <div className="mt-5 flex flex-col items-center gap-3 text-center">
              <h1 className="font-title-expanded text-base tracking-[0.06em] text-[#111111] sm:text-xl">
                {product.title}
              </h1>
              <p className="font-ui-micro text-[#8A8A87]">
                {colour.name} · {formatPrice(product.price)}
              </p>

              {/* Multi-angle Segmented Pill Toggle */}
              {gallery.length > 1 && (
                <div
                  role="group"
                  aria-label="Studio angle"
                  className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-black/15 bg-[#FFFFFF]/80 p-1"
                >
                  {gallery.map((slide, idx) => (
                    <button
                      key={slide.label}
                      type="button"
                      aria-pressed={angleIdx === idx}
                      onClick={() => setAngleIdx(idx)}
                      className={`font-ui-micro min-h-[34px] cursor-pointer rounded-full px-4 text-[11px] transition-colors ${
                        angleIdx === idx
                          ? "bg-[#111111] text-[#FFFFFF]"
                          : "text-[#111111]/70 hover:text-[#111111]"
                      }`}
                    >
                      {slide.label}
                    </button>
                  ))}
                </div>
              )}

              <Link
                href={availabilityHref}
                className="font-ui-micro inline-flex min-h-[42px] items-center justify-center bg-[#111111] px-7 text-[#FFFFFF] transition-opacity hover:opacity-85"
              >
                VIEW FULL DETAILS &amp; SIZES ↗
              </Link>
            </div>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
