"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATEGORIES, PRODUCTS, getProductsByCategory } from "@/config/products";
import { GarmentPicture } from "@/components/GarmentPicture";
import { useMobileAutoFlip } from "@/hooks/useMobileAutoFlip";

gsap.registerPlugin(ScrollTrigger);

export function CategoryShelves() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mobileFlipped = useMobileAutoFlip(2, 3000) === 1;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = el.querySelectorAll<HTMLElement>("[data-shelf-card]");
        cards.forEach((card, idx) => {
          const isEven = idx % 2 === 0;
          gsap.fromTo(
            card,
            { y: isEven ? 22 : -14 },
            {
              y: isEven ? -22 : 14,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="categories-heading"
      className="relative z-10 border-t border-black/10 bg-[#f6f6f3] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui-micro text-[#8a8a87]">
              01 · ARCHIVES BY CATEGORY
            </p>
            <h2
              id="categories-heading"
              className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
            >
              EXPLORE THE WARDROBE
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-ui-micro inline-flex items-center gap-1.5 text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            SHOP ALL {PRODUCTS.length} SETS <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat, idx) => {
            const count = getProductsByCategory(cat.slug).length;
            return (
              <div
                key={cat.slug}
                data-shelf-card
                className="will-change-transform"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    data-cursor="EXPLORE"
                    className="group relative flex h-full flex-col justify-between overflow-hidden border border-black/10 bg-[#ededea] p-6 transition-all duration-300 hover:border-black hover:bg-white hover:shadow-[0_22px_48px_-20px_rgba(0,0,0,0.2)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-ui-micro text-[10px] text-[#8a8a87]">
                        0{idx + 1} · {count} PIECES
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 text-[#111111] transition-colors group-hover:border-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Edge-to-edge 4:5 studio portrait with hover & mobile 3s auto-flip */}
                    <div className="relative my-5 aspect-[4/5] w-full overflow-hidden border border-black/8 bg-[#F4F4F0]">
                      <GarmentPicture
                        src={cat.heroImage}
                        alt={cat.label}
                        className="absolute inset-0 block h-full w-full"
                        imgClassName={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                          mobileFlipped
                            ? "opacity-0 md:opacity-100 md:group-hover:scale-[1.03] md:group-hover:opacity-0"
                            : "opacity-100 md:group-hover:scale-[1.03] md:group-hover:opacity-0"
                        }`}
                      />
                      <GarmentPicture
                        src={cat.hoverImage}
                        alt={`${cat.label} alternate view`}
                        className="absolute inset-0 block h-full w-full"
                        imgClassName={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                          mobileFlipped
                            ? "scale-[1.02] opacity-100 md:scale-[1.05] md:opacity-0 md:group-hover:scale-[1.02] md:group-hover:opacity-100"
                            : "scale-[1.05] opacity-0 md:group-hover:scale-[1.02] md:group-hover:opacity-100"
                        }`}
                      />
                    </div>

                    <div>
                      <h3 className="font-title-expanded text-base tracking-wider text-[#111111]">
                        {cat.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#1d1d1f]/70">
                        {cat.subtitle}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
