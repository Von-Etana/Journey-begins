"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RECEIPTS } from "@/config/products";
import { useStore } from "@/context/StoreContext";

gsap.registerPlugin(ScrollTrigger);

const TILTS = [-1.6, 1.2, -1.1, 1.5];

export function ThermalReceipts() {
  const { formatPrice } = useStore();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        el.querySelectorAll<HTMLElement>("[data-receipt-drift]").forEach(
          (card, idx) => {
            const delta = idx % 2 === 0 ? 18 : -16;
            gsap.fromTo(
              card,
              { y: delta },
              {
                y: -delta,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="receipts-heading"
      className="border-t border-black/10 bg-[#ededea] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 text-center">
          <p className="font-ui-micro text-[#8a8a87]">
            05 · VERIFIED ATELIER DISPATCHES
          </p>
          <h2
            id="receipts-heading"
            className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
          >
            FRESH OFF THE THERMAL PRINTER
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {RECEIPTS.map((receipt, idx) => {
            const total = receipt.items.reduce((s, i) => s + i.price, 0);
            return (
              <div
                key={receipt.id}
                data-receipt-drift
                className="will-change-transform"
              >
                <motion.article
                  initial={{
                    opacity: 0,
                    y: 24,
                    rotate: TILTS[idx % TILTS.length],
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: TILTS[idx % TILTS.length],
                  }}
                  whileHover={{ rotate: 0, y: -8 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 22,
                  }}
                  className="receipt-tear flex h-full flex-col justify-between bg-[#fbfbf8] p-6 font-mono text-[11px] text-[#111111] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-dashed border-black/25 pb-3">
                      <span className="font-bold tracking-wider">
                        JOURNEY BEGINS
                      </span>
                      <span className="text-[#8a8a87]">{receipt.orderNo}</span>
                    </div>

                    <div className="flex justify-between py-2 text-[10px] text-[#8a8a87]">
                      <span>{receipt.date}</span>
                      <span>{receipt.city}</span>
                    </div>

                    <div className="space-y-1.5 border-y border-dashed border-black/25 py-3">
                      {receipt.items.map((item) => (
                        <div
                          key={item.name}
                          className="flex items-start justify-between gap-2"
                        >
                          <span className="leading-tight">{item.name}</span>
                          <span className="shrink-0 font-semibold">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between py-2.5 font-bold">
                      <span>TOTAL</span>
                      <span>{formatPrice(total)}</span>
                    </div>

                    <p className="mt-2 font-sans text-xs leading-relaxed text-[#1d1d1f]/80">
                      &ldquo;{receipt.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-dashed border-black/20 pt-3 text-[10px]">
                    <span className="font-bold tracking-wider">
                      {receipt.customer}
                    </span>
                    <span
                      className="tracking-widest text-[#111111]"
                      aria-label={`${receipt.rating} out of 5 stars`}
                    >
                      {"★".repeat(receipt.rating)}
                    </span>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
