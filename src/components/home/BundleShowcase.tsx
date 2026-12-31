"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Package, ShoppingBag } from "lucide-react";
import {
  BUNDLES,
  Product,
  getProductById,
  getSizeStock,
} from "@/config/products";
import { useStore } from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";

export function BundleShowcase() {
  const { formatPrice, addBundleToCart } = useStore();
  const [addedId, setAddedId] = useState<string | null>(null);

  // Track per-bundle, per-product selected sizes
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      BUNDLES.forEach((b) => {
        b.productIds.forEach((pid) => {
          const p = getProductById(pid);
          if (p) {
            const avail =
              p.sizes.find((s) => getSizeStock(p, s) > 0) || p.sizes[0];
            init[`${b.id}__${pid}`] = avail;
          }
        });
      });
      return init;
    }
  );

  const handleAddBundle = (
    bundleId: string,
    title: string,
    discountPercent: number,
    items: Product[]
  ) => {
    const entries = items.map((product) => ({
      product,
      size:
        selectedSizes[`${bundleId}__${product.id}`] ||
        product.sizes.find((s) => getSizeStock(product, s) > 0) ||
        product.sizes[0],
    }));
    addBundleToCart(entries, discountPercent, title);
    setAddedId(bundleId);
    window.setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <section
      id="bundles"
      aria-labelledby="bundles-heading"
      className="border-t border-black/10 bg-[#EDEDEA] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-ui-micro inline-flex items-center gap-2 text-[#8A8A87]">
              <Package className="h-3.5 w-3.5 text-[#111111]" />
              CURATED PACKS · SAVE UP TO 12%
            </p>
            <h2
              id="bundles-heading"
              className="font-title-expanded mt-2 text-2xl tracking-wide text-[#111111] sm:text-4xl"
            >
              DUO &amp; FAMILY PACKS
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#1D1D1F]/75">
            Pair matching adult sets or build a Parent &amp; Kids rotation with
            automatic bundle savings applied directly in your bag.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {BUNDLES.map((bundle, idx) => {
            const items = bundle.productIds
              .map((id) => getProductById(id))
              .filter((p): p is Product => Boolean(p));
            const rawTotal = items.reduce((s, p) => s + p.price, 0);
            const bundleTotal = Math.round(
              rawTotal * (1 - bundle.discountPercent / 100)
            );
            const isAdded = addedId === bundle.id;

            return (
              <motion.article
                key={bundle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between border border-black/12 bg-[#FFFFFF]"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-black/8 bg-[#F4F4F0]">
                    <GarmentPicture
                      src={bundle.image}
                      alt={bundle.title}
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover object-top"
                    />
                    <span className="font-ui-micro absolute top-3 left-3 bg-[#111111] px-2.5 py-1 text-[9px] text-[#FFFFFF]">
                      {bundle.badge}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-title-expanded text-base tracking-wide text-[#111111]">
                      {bundle.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#8A8A87]">
                      {bundle.subtitle}
                    </p>

                    {/* Per-item size pickers */}
                    <div className="mt-5 space-y-3 border-t border-black/10 pt-4">
                      {items.map((item) => {
                        const key = `${bundle.id}__${item.id}`;
                        const currentSize = selectedSizes[key];
                        return (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <span className="font-title-condensed truncate text-xs text-[#111111]">
                              {item.title}
                            </span>
                            <div className="flex shrink-0 gap-1">
                              {item.sizes.map((s) => {
                                const soldOut = getSizeStock(item, s) <= 0;
                                const active = currentSize === s;
                                return (
                                  <button
                                    key={s}
                                    type="button"
                                    disabled={soldOut}
                                    onClick={() =>
                                      setSelectedSizes((prev) => ({
                                        ...prev,
                                        [key]: s,
                                      }))
                                    }
                                    className={`font-ui-micro h-7 min-w-7 border px-1 text-[9px] transition-colors ${
                                      soldOut
                                        ? "cursor-not-allowed border-black/10 bg-[#F4F4F0] text-[#8A8A87] line-through opacity-50"
                                        : active
                                        ? "cursor-pointer border-[#111111] bg-[#111111] text-[#FFFFFF]"
                                        : "cursor-pointer border-black/20 bg-white text-[#111111] hover:border-black"
                                    }`}
                                  >
                                    {s}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/10 bg-[#F6F6F3] px-6 py-4">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="font-ui-micro text-[10px] text-[#8A8A87]">
                      PACK PRICE
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-[#8A8A87] line-through">
                        {formatPrice(rawTotal)}
                      </span>
                      <strong className="text-base font-bold text-[#111111]">
                        {formatPrice(bundleTotal)}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleAddBundle(
                        bundle.id,
                        bundle.title,
                        bundle.discountPercent,
                        items
                      )
                    }
                    className="font-ui-micro flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 bg-[#111111] text-[#FFFFFF] transition-opacity hover:opacity-88"
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        PACK ADDED TO BAG
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        ADD PACK TO BAG
                      </>
                    )}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
