"use client";

import React from "react";
import { motion } from "framer-motion";
import { CARE_LABELS } from "@/config/products";

export function CareLabels() {
  return (
    <section
      id="care-labels"
      aria-labelledby="care-heading"
      className="border-t border-black/10 bg-[#f6f6f3] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui-micro text-[#8a8a87]">
              06 · GARMENT SPECIFICATIONS
            </p>
            <h2
              id="care-heading"
              className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
            >
              STITCHED IN EVERY SEAM
            </h2>
          </div>
          <span className="font-ui-micro text-[#8a8a87]">
            LAGOS ATELIER STANDARDS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARE_LABELS.map((spec, idx) => (
            <motion.div
              key={spec.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="care-label-stitch relative flex flex-col justify-between border border-dashed border-black/25 bg-[#fbfbf8] p-6"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-ui-micro text-[10px] text-[#8a8a87]">
                    {spec.code}
                  </span>
                  <span className="font-ui-micro flex h-8 min-w-10 items-center justify-center border border-black/20 bg-[#ededea] px-2 text-[10px] font-bold text-[#111111]">
                    {spec.symbol}
                  </span>
                </div>

                <h3 className="font-title-condensed mt-5 text-lg tracking-wide text-[#111111]">
                  {spec.title}
                </h3>
                <p className="font-ui-micro mt-1.5 text-[10px] text-[#111111]/75">
                  {spec.composition}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#1d1d1f]/75">
                  {spec.note}
                </p>
              </div>

              <div className="mt-6 border-t border-dashed border-black/15 pt-3 font-mono text-[10px] tracking-widest text-[#8a8a87]">
                JOURNEY BEGINS · RN-23401
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
