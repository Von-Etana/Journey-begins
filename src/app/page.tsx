"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND } from "@/config/brand";
import { RAIL_PRODUCTS, titleCase } from "@/config/products";
import { useStore } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { EditorialRunwayHero } from "@/components/EditorialRunwayHero";
import { ProductOverlay } from "@/components/ProductOverlay";
import { CategoryShelves } from "@/components/home/CategoryShelves";
import { NewInRack } from "@/components/home/NewInRack";
import { CampaignManifesto } from "@/components/home/CampaignManifesto";
import { LooksPreview } from "@/components/home/LooksPreview";
import { BundleShowcase } from "@/components/home/BundleShowcase";
import { ThermalReceipts } from "@/components/home/ThermalReceipts";
import { CareLabels } from "@/components/home/CareLabels";
import { CinematicIntro } from "@/components/cinematic/CinematicIntro";
import { MagneticButton } from "@/components/cinematic/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function ShowcasePage() {
  const prefersReducedMotion = useReducedMotion();
  const { formatPrice } = useStore();
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroHeadlineRef = useRef<HTMLDivElement | null>(null);
  const heroRunwayRef = useRef<HTMLDivElement | null>(null);

  // GSAP ScrollTrigger scrubbed parallax exit on Hero
  useEffect(() => {
    if (prefersReducedMotion || !heroSectionRef.current) return;

    const ctx = gsap.context(() => {
      if (heroHeadlineRef.current) {
        gsap.to(heroHeadlineRef.current, {
          yPercent: -28,
          opacity: 0.15,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      if (heroRunwayRef.current) {
        gsap.to(heroRunwayRef.current, {
          yPercent: 6,
          scale: 0.96,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroSectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const [headPrimary, headSecondary] = useMemo(() => {
    const commaIdx = BRAND.headline.indexOf(",");
    if (commaIdx === -1) return [BRAND.headline, ""];
    return [
      BRAND.headline.slice(0, commaIdx + 1),
      BRAND.headline.slice(commaIdx + 1).trim(),
    ];
  }, []);

  const focusedProduct = RAIL_PRODUCTS[focusedIndex] || RAIL_PRODUCTS[0];
  const isOverlayOpen = openIndex !== null;

  return (
    <div className="min-h-dvh w-full bg-[#EDEDEA]">
      {/* Once-per-session GSAP Runway Curtain Intro */}
      <CinematicIntro />

      {/* Global Sticky Editorial Navbar */}
      <SiteHeader transparent hidden={isOverlayOpen} />

      {/* SECTION 1: Ascending / Enlarged Center / Descending Sliding Runway Hero */}
      <section
        ref={heroSectionRef}
        aria-label="Drop 01 Editorial Runway Showcase"
        className="gallery-wall relative flex min-h-[calc(100dvh-62px)] w-full flex-col justify-between overflow-hidden pt-5 pb-14 md:pt-6 md:pb-12"
      >
        {/* Editorial Apple-style Two-Tone Headline */}
        <div
          ref={heroHeadlineRef}
          className="px-5 text-center will-change-transform"
        >
          <p className="font-ui-micro mb-1.5 text-[#8A8A87]">
            DROP 01 · STUDIO CAMPAIGN
          </p>
          <h1 className="font-headline mx-auto max-w-5xl text-[clamp(24px,4vw,58px)] max-md:text-[clamp(22px,7.5vw,34px)]">
            <motion.span
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, filter: "blur(6px)" }
              }
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 1.0,
                delay: 0.1,
                ease: [0.2, 0.7, 0.2, 1],
              }}
              className="inline-block text-[#1D1D1F]"
            >
              {headPrimary}
            </motion.span>{" "}
            {headSecondary && (
              <motion.span
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, filter: "blur(6px)" }
                }
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.0,
                  delay: 0.25,
                  ease: [0.2, 0.7, 0.2, 1],
                }}
                className="inline-block text-[#8A8A87]"
              >
                {headSecondary}
              </motion.span>
            )}
          </h1>
        </div>

        {/* Stepped Ascending → Enlarged Center → Descending Carousel */}
        <div ref={heroRunwayRef} className="my-2 w-full will-change-transform">
          <EditorialRunwayHero
            products={RAIL_PRODUCTS}
            focusedIndex={focusedIndex}
            openIndex={openIndex}
            onFocusChange={setFocusedIndex}
            onSelectProduct={(idx) => {
              setFocusedIndex(idx);
              setOpenIndex(idx);
            }}
          />
        </div>

        {/* Focused Outfit Caption & Magnetic CTAs */}
        <motion.div
          animate={{ opacity: isOverlayOpen ? 0 : 1 }}
          transition={{ duration: 0.35 }}
          className="relative flex flex-col items-center gap-3 px-4 text-center"
        >
          <div className="min-h-11" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={focusedProduct.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="flex flex-col items-center"
              >
                <p className="font-title-expanded text-sm tracking-wider text-[#111111] sm:text-base">
                  {focusedProduct.title}
                </p>
                <p className="font-ui-micro mt-0.5 text-[11px] text-[#8A8A87]">
                  {titleCase(focusedProduct.colours[0].name)} ·{" "}
                  <span className="font-semibold text-[#111111]">
                    {formatPrice(focusedProduct.price)}
                  </span>
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <MagneticButton>
              <Link
                href={`/product/${focusedProduct.id}`}
                data-cursor="VIEW PIECE"
                className="font-ui-micro inline-flex min-h-[42px] items-center justify-center rounded-full border border-black/30 px-6 text-[#111111] transition-all duration-300 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                SEE AVAILABILITY
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/shop"
                data-cursor="ARCHIVE"
                className="font-ui-micro inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#111111] px-6 text-white transition-opacity hover:opacity-85"
              >
                SHOP FULL DROP 01 ↗
              </Link>
            </MagneticButton>
          </div>

          {/* Subtle Scroll-Down Cue */}
          <div className="pointer-events-none absolute right-6 bottom-1 hidden items-center gap-2 lg:flex">
            <span className="font-ui-micro text-[10px] text-[#111111]/60">
              SCROLL TO EXPLORE
            </span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#111111]/60" />
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: Category Shelves */}
      <CategoryShelves />

      {/* SECTION 3: New In Studio Rack */}
      <NewInRack />

      {/* SECTION 4: Editorial Manifesto & Collective Campaign */}
      <CampaignManifesto />

      {/* SECTION 5: Shoppable Editorial Looks */}
      <LooksPreview />

      {/* SECTION 5B: Duo & Family Packs */}
      <BundleShowcase />

      {/* SECTION 6: Thermal Dispatch Receipts */}
      <ThermalReceipts />

      {/* SECTION 7: Stitched Garment Care Labels */}
      <CareLabels />

      {/* SECTION 8: Editorial Footer */}
      <SiteFooter />

      {/* Full-Screen Multi-Angle Product Inspector Overlay */}
      <ProductOverlay
        products={RAIL_PRODUCTS}
        openIndex={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={(nextIndex) => {
          setOpenIndex(nextIndex);
          setFocusedIndex(nextIndex);
        }}
      />
    </div>
  );
}
