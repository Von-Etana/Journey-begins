"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/config/products";
import { ProductCard } from "@/components/ProductCard";

export function NewInRack() {
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 8);

  return (
    <section
      aria-labelledby="new-in-heading"
      className="border-t border-black/10 bg-[#ededea] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui-micro inline-flex items-center gap-2 text-[#111111]">
              <span className="h-2 w-2 rounded-full bg-[#111111]" />
              02 · FRESH ON THE RAIL
            </p>
            <h2
              id="new-in-heading"
              className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
            >
              NEW IN — DROP 01
            </h2>
          </div>

          <Link
            href="/new-in"
            className="font-ui-micro inline-flex items-center gap-1.5 rounded-full border border-black/25 px-5 py-2.5 text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
          >
            VIEW ALL NEW ARRIVALS <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Continuous horizontal chrome rail line */}
        <div className="chrome-rail mb-4 w-full" aria-hidden="true" />

        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {newArrivals.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="hanger"
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
