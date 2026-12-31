"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKS, Product, getProductById } from "@/config/products";
import { useStore } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GarmentPicture } from "@/components/GarmentPicture";
import { MagneticButton } from "@/components/cinematic/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function LooksView() {
  const { formatPrice, addToCart, openCart } = useStore();
  const [addedLookId, setAddedLookId] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-spread-frame]").forEach(
        (frame) => {
          gsap.fromTo(
            frame,
            { clipPath: "inset(10% 0% 10% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 85%",
                once: true,
              },
            }
          );

          const inner = frame.querySelector<HTMLElement>("[data-spread-img]");
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -7, scale: 1.14 },
              {
                yPercent: 7,
                scale: 1.14,
                ease: "none",
                scrollTrigger: {
                  trigger: frame,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
          }
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const handleAddFullLook = (lookId: string, items: Product[]) => {
    items.forEach((product) => {
      const defaultColour = product.colours[0];
      const defaultSize = product.sizes.includes("M")
        ? "M"
        : product.sizes[Math.floor(product.sizes.length / 2)] ||
          product.sizes[0];
      addToCart(product, defaultColour, defaultSize, 1);
    });
    setAddedLookId(lookId);
    window.setTimeout(() => setAddedLookId(null), 1600);
    openCart();
  };

  return (
    <div className="min-h-dvh bg-[#ededea]">
      <SiteHeader />

      {/* Header */}
      <section className="border-b border-black/10 bg-[#f6f6f3] py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="font-ui-micro text-[#8a8a87]">
            JOURNEY BEGINS · LOOKBOOK 01
          </p>
          <h1 className="font-title-expanded mt-2 text-3xl tracking-wide text-[#111111] sm:text-5xl">
            SHOPPABLE EDITORIAL LOOKS
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1d1d1f]/75">
            Four complete Drop 01 silhouettes styled in our Lagos atelier.
            Inspect individual garments or add an entire look to your bag in one
            click.
          </p>
        </div>
      </section>

      {/* Editorial Look Spreads */}
      <main
        ref={mainRef}
        className="mx-auto max-w-[1440px] divide-y divide-black/10 px-5 md:px-10"
      >
        {LOOKS.map((look, idx) => {
          const items = look.productIds
            .map((id) => getProductById(id))
            .filter((p): p is Product => Boolean(p));
          const lookTotal = items.reduce((s, p) => s + p.price, 0);
          const isReversed = idx % 2 === 1;
          const isAdded = addedLookId === look.id;

          return (
            <section
              key={look.id}
              id={look.id}
              className="grid scroll-mt-20 grid-cols-1 gap-10 py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:py-24"
            >
              {/* Full-Body Look Photo with GSAP Clip-Path & Parallax */}
              <div
                className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}
              >
                <div
                  data-spread-frame
                  data-cursor={`LOOK ${look.number}`}
                  className="relative aspect-[3/4] overflow-hidden border border-black/10 bg-[#e2e2de]"
                >
                  <div
                    data-spread-img
                    className="h-full w-full will-change-transform"
                  >
                    <GarmentPicture
                      src={look.image}
                      alt={`Look ${look.number} — ${look.title}`}
                      priority={idx === 0}
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-ui-micro absolute top-4 left-4 bg-[#111111] px-3 py-1.5 text-[10px] text-[#FFFFFF]">
                    LOOK {look.number} · {look.season}
                  </span>
                </div>
              </div>

              {/* Piece Breakdown & One-Click Magnetic Add Full Look */}
              <div
                className={`lg:col-span-6 ${isReversed ? "lg:order-1" : ""}`}
              >
                <p className="font-ui-micro text-[#8a8a87]">
                  SILHOUETTE {look.number} / 0{LOOKS.length}
                </p>
                <h2 className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl">
                  {look.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#1d1d1f]/75">
                  {look.subtitle}
                </p>

                <div className="mt-8 space-y-3">
                  {items.map((item) => (
                    <Link
                      key={item.id}
                      href={`/product/${item.id}`}
                      data-cursor="INSPECT"
                      className="group flex items-center gap-4 border border-black/10 bg-white p-3.5 transition-all hover:border-black"
                    >
                      <div className="h-20 w-16 shrink-0 overflow-hidden border border-black/10 bg-[#F4F4F0]">
                        <GarmentPicture
                          src={item.colours[0].front}
                          alt={item.title}
                          className="block h-full w-full"
                          imgClassName="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-ui-micro text-[10px] text-[#8a8a87]">
                          {item.category.toUpperCase()} · {item.colours[0].name}
                        </p>
                        <h3 className="font-title-condensed mt-0.5 truncate text-base tracking-wide text-[#111111]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold text-[#111111]">
                          {formatPrice(item.price)}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-black/40 transition-colors group-hover:text-black" />
                    </Link>
                  ))}
                </div>

                <div className="mt-7 flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-ui-micro text-[10px] text-[#8a8a87]">
                      COMPLETE LOOK ({items.length} PIECES)
                    </p>
                    <p className="text-lg font-bold text-[#111111]">
                      {formatPrice(lookTotal)}
                    </p>
                  </div>

                  <MagneticButton>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddFullLook(look.id, items)}
                      data-cursor="ADD ALL"
                      className="font-ui-micro inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 bg-[#111111] px-7 text-white transition-opacity hover:opacity-88"
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-4 w-4 text-[#FFFFFF]" />
                          FULL LOOK ADDED
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-4 w-4" />
                          ADD FULL LOOK TO BAG
                        </>
                      )}
                    </motion.button>
                  </MagneticButton>
                </div>
              </div>
            </section>
          );
        })}
      </main>

      <SiteFooter />
    </div>
  );
}
