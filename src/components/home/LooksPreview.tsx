"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LOOKS, getProductById } from "@/config/products";
import { GarmentPicture } from "@/components/GarmentPicture";

gsap.registerPlugin(ScrollTrigger);

export function LooksPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Clip-path curtain reveal on each look card image
      el.querySelectorAll<HTMLElement>("[data-look-frame]").forEach(
        (frame, idx) => {
          gsap.fromTo(
            frame,
            { clipPath: "inset(12% 0% 12% 0%)", opacity: 0.4 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 0.9,
              delay: idx * 0.08,
              ease: "power3.out",
              scrollTrigger: {
                trigger: frame,
                start: "top 86%",
                once: true,
              },
            }
          );

          const inner = frame.querySelector<HTMLElement>("[data-look-img]");
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -6, scale: 1.12 },
              {
                yPercent: 6,
                scale: 1.12,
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

  return (
    <section
      ref={sectionRef}
      aria-labelledby="looks-heading"
      className="border-t border-black/10 bg-[#f6f6f3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui-micro text-[#8a8a87]">
              04 · SHOPPABLE EDITORIAL LOOKBOOK
            </p>
            <h2
              id="looks-heading"
              className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
            >
              STYLED FULL LOOKS
            </h2>
          </div>

          <Link
            href="/looks"
            className="font-ui-micro inline-flex items-center gap-1.5 text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            OPEN FULL LOOKBOOK <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LOOKS.map((look) => {
            const lookProducts = look.productIds
              .map((id) => getProductById(id))
              .filter(Boolean);

            return (
              <div
                key={look.id}
                className="group flex flex-col border border-black/10 bg-white"
              >
                <Link
                  href={`/looks#${look.id}`}
                  data-look-frame
                  data-cursor="SHOP LOOK"
                  className="relative aspect-[3/4] w-full overflow-hidden bg-[#e5e5e1]"
                >
                  <div
                    data-look-img
                    className="h-full w-full will-change-transform"
                  >
                    <GarmentPicture
                      src={look.image}
                      alt={`Look ${look.number} — ${look.title}`}
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-ui-micro absolute top-3 left-3 bg-[#111111]/85 px-2.5 py-1 text-[10px] text-white backdrop-blur-xs">
                    LOOK {look.number}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-title-condensed text-base tracking-wide text-[#111111]">
                      {look.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8a8a87]">
                      {look.subtitle}
                    </p>
                  </div>

                  {/* Mini piece thumbnails */}
                  <div className="mt-4 flex items-center justify-between border-t border-black/8 pt-4">
                    <div className="flex -space-x-2">
                      {lookProducts.map(
                        (p) =>
                          p && (
                            <span
                              key={p.id}
                              title={p.title}
                              className="h-10 w-10 overflow-hidden rounded-full border border-black/15 bg-[#F4F4F0]"
                            >
                              <GarmentPicture
                                src={p.colours[0].front}
                                alt={p.title}
                                priority
                                className="block h-full w-full"
                                imgClassName="h-full w-full object-cover object-top"
                              />
                            </span>
                          )
                      )}
                    </div>

                    <Link
                      href={`/looks#${look.id}`}
                      className="font-ui-micro inline-flex items-center gap-1 text-[10px] text-[#111111] transition-opacity hover:opacity-60"
                    >
                      SHOP LOOK <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
