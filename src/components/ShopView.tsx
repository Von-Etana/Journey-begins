"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CATEGORIES,
  PRODUCTS,
  ProductCategory,
} from "@/config/products";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { GarmentPicture } from "@/components/GarmentPicture";

type FilterValue = "all" | "rail" | ProductCategory;
type SortValue = "featured" | "price-asc" | "price-desc" | "new";

export function ShopView() {
  const searchParams = useSearchParams();
  const initialParam = (searchParams.get("category") || "all") as FilterValue;

  const [filter, setFilter] = useState<FilterValue>(initialParam);
  const [sort, setSort] = useState<SortValue>("featured");

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (filter === "rail") {
      list = list.filter((p) => p.isRailDrop);
    } else if (filter !== "all") {
      list = list.filter((p) => p.category === filter);
    }

    if (sort === "price-asc") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === "new") {
      list.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    }
    return list;
  }, [filter, sort]);

  const filterButtons: { value: FilterValue; label: string }[] = [
    { value: "all", label: `ALL (${PRODUCTS.length})` },
    { value: "rail", label: "DROP 01 FEATURED" },
    ...CATEGORIES.map((c) => ({ value: c.slug, label: c.shortLabel })),
  ];

  return (
    <div className="min-h-dvh bg-[#ededea]">
      <SiteHeader />

      {/* Editorial Shop Intro Banner */}
      <section className="relative overflow-hidden border-b border-black/10 bg-[#111111] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-12 md:px-10 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="font-ui-micro text-[#EDEDEA]/65">
              JOURNEY BEGINS · FULL ARCHIVE
            </p>
            <h1 className="font-title-expanded mt-2 text-3xl tracking-wide sm:text-5xl">
              THE COMPLETE COLLECTION
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65">
              Heavyweight streetwear, sculptural wool tailoring, fluid trousers,
              and Italian leather footwear—cut in numbered small batches.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/9] overflow-hidden border border-white/15 bg-[#1b1b1d]">
              <GarmentPicture
                src="/assets/outfits/campaign-collective.webp"
                alt="Journey Begins Drop 01 collective studio campaign"
                priority
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter & Sort Toolbar */}
      <div className="sticky top-[62px] z-20 border-b border-black/10 bg-[#f6f6f3]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-3.5 md:flex-row md:items-center md:justify-between md:px-10">
          <div
            role="group"
            aria-label="Filter by category"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.value;
              return (
                <button
                  key={btn.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(btn.value)}
                  className={`font-ui-micro shrink-0 cursor-pointer border px-3.5 py-2 text-[10px] transition-colors ${
                    active
                      ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                      : "border-black/15 bg-white text-[#111111] hover:border-black"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-4 md:justify-end">
            <span className="font-ui-micro text-[10px] text-[#8a8a87]">
              {filteredProducts.length} PIECES
            </span>
            <label className="sr-only" htmlFor="shop-sort">
              Sort products
            </label>
            <select
              id="shop-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortValue)}
              className="font-ui-micro h-9 cursor-pointer border border-black/15 bg-white px-3 text-[10px] text-[#111111] focus:border-black focus:outline-none"
            >
              <option value="featured">SORT: FEATURED</option>
              <option value="new">SORT: NEWEST</option>
              <option value="price-asc">PRICE: LOW → HIGH</option>
              <option value="price-desc">PRICE: HIGH → LOW</option>
            </select>
          </div>
        </div>
      </div>

      {/* Animated Product Grid */}
      <main className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="studio"
              index={idx}
            />
          ))}
        </motion.div>
      </main>

      <SiteFooter />
    </div>
  );
}
