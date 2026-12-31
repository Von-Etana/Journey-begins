"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { PRODUCTS, getSizeStock } from "@/config/products";
import { useStore } from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";

export function WishlistDrawer() {
  const {
    wishlist,
    isWishlistOpen,
    closeWishlist,
    toggleWishlist,
    addToCart,
    formatPrice,
  } = useStore();

  useEffect(() => {
    if (!isWishlistOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWishlist();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeWishlist, isWishlistOpen]);

  const savedProducts = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <>
          <motion.div
            key="wishlist-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeWishlist}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.aside
            key="wishlist-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            aria-label="Saved wishlist"
            role="dialog"
            aria-modal="true"
            className="fixed top-0 right-0 bottom-[28px] z-50 flex w-full max-w-[420px] flex-col bg-white text-[#111111] shadow-[-16px_0_48px_rgba(0,0,0,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <h2 className="font-title-condensed flex items-center gap-2 text-lg tracking-wider">
                <Heart className="h-4 w-4 fill-[#111111]" />
                MY ROTATION ({savedProducts.length})
              </h2>
              <button
                type="button"
                onClick={closeWishlist}
                className="font-ui-micro min-h-[44px] min-w-[44px] cursor-pointer text-right text-[#111111]/70 transition-opacity hover:opacity-100"
              >
                CLOSE ✕
              </button>
            </div>

            {/* Saved Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <Heart className="mb-3 h-7 w-7 text-black/20" />
                  <p className="font-ui-micro mb-2 text-[#8A8A87]">
                    NO SAVED OUTFITS YET
                  </p>
                  <p className="mb-6 max-w-xs text-xs text-[#111111]/60">
                    Tap the heart icon on any piece to shortlist your Drop 01
                    rotation and come back anytime.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeWishlist}
                    className="font-ui-micro bg-[#111111] px-6 py-3 text-white transition-opacity hover:opacity-85"
                  >
                    EXPLORE DROP 01 ↗
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-black/10">
                  {savedProducts.map((product) => {
                    const colour = product.colours[0];
                    const defaultSize =
                      product.sizes.find((s) => getSizeStock(product, s) > 0) ||
                      product.sizes[0];
                    return (
                      <li key={product.id} className="flex gap-4 py-4">
                        <Link
                          href={`/product/${product.id}`}
                          onClick={closeWishlist}
                          className="h-24 w-20 shrink-0 overflow-hidden border border-black/10 bg-[#F4F4F0]"
                        >
                          <GarmentPicture
                            src={colour.front}
                            alt={product.title}
                            className="block h-full w-full"
                            imgClassName="h-full w-full object-cover object-top"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/product/${product.id}`}
                                onClick={closeWishlist}
                                className="font-title-condensed text-sm leading-tight tracking-wide hover:underline"
                              >
                                {product.title}
                              </Link>
                              <p className="font-ui-micro mt-1 text-[10px] text-[#8A8A87]">
                                {colour.name} · {formatPrice(product.price)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              aria-label={`Remove ${product.title} from wishlist`}
                              className="cursor-pointer p-1 text-black/40 transition-colors hover:text-black"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                addToCart(product, colour, defaultSize, 1, {
                                  openDrawer: true,
                                });
                              }}
                              className="font-ui-micro inline-flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 bg-[#111111] px-3 text-[10px] text-white transition-opacity hover:opacity-85"
                            >
                              <ShoppingBag className="h-3 w-3" />
                              ADD SIZE {defaultSize}
                            </button>
                            <Link
                              href={`/product/${product.id}`}
                              onClick={closeWishlist}
                              className="font-ui-micro inline-flex h-8 items-center justify-center border border-black/20 px-3 text-[10px] text-[#111111] hover:border-black"
                            >
                              VIEW
                            </Link>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
