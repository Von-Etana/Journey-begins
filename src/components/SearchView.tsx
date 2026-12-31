"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/config/products";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";

const QUICK_CHIPS = [
  "HOODIE",
  "CREWNECK",
  "OBSIDIAN",
  "NAVY",
  "CORAL",
  "IVORY",
  "ZIP",
  "KIDS",
];

export function SearchView() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.material && p.material.toLowerCase().includes(q)) ||
        p.colours.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="min-h-dvh bg-[#ededea]">
      <SiteHeader />

      {/* Oversized Editorial Search Field */}
      <section className="border-b border-black/10 bg-[#f6f6f3] py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <p className="font-ui-micro text-[#8a8a87]">
            ARCHIVE SEARCH · {PRODUCTS.length} INDEXED PIECES
          </p>

          <div className="relative mt-4 flex items-center border-b-2 border-[#111111] pb-3">
            <Search className="mr-4 h-6 w-6 shrink-0 text-[#111111]/60" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="SEARCH BY SILHOUETTE, FABRIC, OR COLOUR..."
              aria-label="Search garments"
              className="font-title-expanded w-full bg-transparent text-xl tracking-wide text-[#111111] placeholder:text-[#111111]/25 focus:outline-none sm:text-3xl"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="ml-3 flex h-10 w-10 cursor-pointer items-center justify-center text-[#111111]/60 hover:text-[#111111]"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Quick-filter trending chips */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="font-ui-micro mr-1 text-[10px] text-[#8a8a87]">
              TRENDING:
            </span>
            {QUICK_CHIPS.map((chip) => {
              const active = query.toUpperCase() === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(active ? "" : chip)}
                  className={`font-ui-micro cursor-pointer border px-3 py-1.5 text-[10px] transition-colors ${
                    active
                      ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                      : "border-black/15 bg-white text-[#111111] hover:border-black"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Live Results */}
      <main className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16">
        <p className="font-ui-micro mb-6 text-[#8a8a87]" aria-live="polite">
          {query.trim()
            ? `${results.length} RESULT${results.length === 1 ? "" : "S"} FOR "${query.toUpperCase()}"`
            : `SHOWING ALL ${results.length} PIECES`}
        </p>

        {results.length === 0 ? (
          <div className="border border-dashed border-black/20 bg-white/60 px-6 py-16 text-center">
            <p className="font-title-expanded text-lg text-[#111111]">
              NO PIECES MATCHED &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-xs text-[#8a8a87]">
              Try searching for jacket, hoodie, suede, trousers, or loafer.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="font-ui-micro mt-5 cursor-pointer bg-[#111111] px-6 py-3 text-white"
            >
              RESET SEARCH
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {results.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="studio"
                index={idx}
              />
            ))}
          </motion.div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
