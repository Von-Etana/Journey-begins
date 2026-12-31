"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GarmentPicture } from "@/components/GarmentPicture";

gsap.registerPlugin(ScrollTrigger);

export function CampaignManifesto() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Split-line masked kinetic typography reveal
      gsap.fromTo(
        el.querySelectorAll("[data-split-line]"),
        { yPercent: 108, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 78%",
            once: true,
          },
        }
      );

      // Inner image parallax on both campaign photographs
      el.querySelectorAll<HTMLElement>("[data-parallax-img]").forEach(
        (imgWrap) => {
          gsap.fromTo(
            imgWrap,
            { yPercent: -8, scale: 1.14 },
            {
              yPercent: 8,
              scale: 1.14,
              ease: "none",
              scrollTrigger: {
                trigger: imgWrap.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="manifesto-heading"
      className="border-t border-black/10 bg-[#111111] py-20 text-[#EDEDEA] md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Editorial Kinetic Statement */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-ui-micro text-[#EDEDEA]/65">
              03 · ATELIER MANIFESTO
            </p>
            <h2
              id="manifesto-heading"
              className="font-title-expanded mt-3 text-3xl leading-[1.04] tracking-wide text-[#FFFFFF] sm:text-5xl lg:text-6xl"
            >
              <span className="block overflow-hidden">
                <span data-split-line className="block will-change-transform">
                  BUILT ON TEXTURE.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  data-split-line
                  className="block text-[#8A8A87] will-change-transform"
                >
                  CUT IN SMALL RUNS.
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#EDEDEA]/75">
              Every silhouette starts with cloth weight and drape—from 480GSM
              brushed paisley fleece to woven jacquard tapestry and supple calf
              suede. Numbered small batches, hung as they drop.
            </p>
            <Link
              href="/looks"
              data-cursor="LOOKBOOK"
              className="font-ui-micro mt-5 inline-flex items-center gap-1.5 text-[#FFFFFF] underline underline-offset-4 transition-opacity hover:opacity-70"
            >
              EXPLORE THE LOOKBOOK <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Split Editorial Campaign Photography with GSAP Scrubbed Parallax */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div
            data-cursor="SHOP KNITS"
            className="group relative aspect-[16/10] overflow-hidden border border-white/15 bg-[#0B0B0C]"
          >
            <div
              data-parallax-img
              className="h-full w-full will-change-transform"
            >
              <GarmentPicture
                src="/assets/outfits/campaign-collective.webp"
                alt="Journey Begins Drop 01 collective studio campaign"
                priority
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-ui-micro text-[10px] text-[#EDEDEA]/80">
                  CAMPAIGN 01 · THE COLLECTIVE
                </p>
                <p className="font-title-condensed mt-1 text-xl tracking-wide text-[#FFFFFF]">
                  FOUR SIGNATURE COLOURWAYS
                </p>
              </div>
              <Link
                href="/shop?category=hoodies"
                className="font-ui-micro shrink-0 border border-white/40 bg-[#111111]/60 px-3.5 py-2 text-[10px] text-[#FFFFFF] backdrop-blur-xs transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#111111]"
              >
                SHOP HOODIES ↗
              </Link>
            </div>
          </div>

          <div
            data-cursor="SEE LOOKS"
            className="group relative aspect-[16/10] overflow-hidden border border-white/15 bg-[#0B0B0C]"
          >
            <div
              data-parallax-img
              className="h-full w-full will-change-transform"
            >
              <GarmentPicture
                src="/assets/outfits/campaign-navy-trio.webp"
                alt="Journey Begins Midnight Navy trio editorial campaign"
                priority
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/20 to-transparent" />
            <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-ui-micro text-[10px] text-[#EDEDEA]/80">
                  CAMPAIGN 02 · MIDNIGHT NAVY
                </p>
                <p className="font-title-condensed mt-1 text-xl tracking-wide text-[#FFFFFF]">
                  HEAVY FLEECE, STUDIO DRAPE
                </p>
              </div>
              <Link
                href="/looks"
                className="font-ui-micro shrink-0 border border-white/40 bg-[#111111]/60 px-3.5 py-2 text-[10px] text-[#FFFFFF] backdrop-blur-xs transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#111111]"
              >
                SEE LOOKS ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
