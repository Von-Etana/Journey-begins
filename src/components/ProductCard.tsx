"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { Product, getSizeStock } from "@/config/products";
import { useStore } from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";
import { useMobileAutoFlip } from "@/hooks/useMobileAutoFlip";

interface ProductCardProps {
  product: Product;
  variant?: "studio" | "hanger";
  index?: number;
}

export function ProductCard({
  product,
  variant = "studio",
  index = 0,
}: ProductCardProps) {
  const { formatPrice, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [justAddedSize, setJustAddedSize] = useState<string | null>(null);
  const primaryColour = product.colours[0];
  const secondarySrc =
    primaryColour.gallery[1]?.src || primaryColour.back || null;
  const mobileFlipped = useMobileAutoFlip(secondarySrc ? 2 : 1, 3000) === 1;
  const saved = isWishlisted(product.id);

  // Check if any size is low stock (1-3) for subtle scarcity cue
  const totalStock = product.sizes.reduce(
    (sum, s) => sum + getSizeStock(product, s),
    0
  );
  const hasLowStock = product.sizes.some((s) => {
    const qty = getSizeStock(product, s);
    return qty > 0 && qty <= 2;
  });

  const handleQuickAdd = (e: React.MouseEvent, size: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (getSizeStock(product, size) <= 0) return;
    addToCart(product, primaryColour, size, 1, { showToast: true });
    setJustAddedSize(size);
    window.setTimeout(() => setJustAddedSize(null), 900);
  };

  const quickAddBar = (
    <div className="pointer-events-auto absolute inset-x-2.5 bottom-2.5 z-10 translate-y-2 border border-black/15 bg-white/95 p-2 opacity-0 shadow-md backdrop-blur-xs transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
      <p className="font-ui-micro mb-1.5 text-center text-[9px] text-[#8A8A87]">
        QUICK ADD
      </p>
      <div className="flex flex-wrap items-center justify-center gap-1">
        {product.sizes.slice(0, 5).map((size) => {
          const stock = getSizeStock(product, size);
          const isSoldOut = stock <= 0;
          const isAdded = justAddedSize === size;
          return (
            <button
              key={size}
              type="button"
              disabled={isSoldOut}
              onClick={(e) => handleQuickAdd(e, size)}
              aria-label={
                isSoldOut
                  ? `${product.title} size ${size} sold out`
                  : `Quick add ${product.title} size ${size}`
              }
              className={`font-ui-micro flex h-7 min-w-7 items-center justify-center border px-1.5 text-[10px] transition-colors ${
                isSoldOut
                  ? "cursor-not-allowed border-black/10 bg-[#F4F4F0] text-[#8A8A87] line-through opacity-55"
                  : isAdded
                  ? "cursor-pointer border-[#111111] bg-[#111111] text-[#FFFFFF]"
                  : "cursor-pointer border-black/15 bg-[#F6F6F3] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              }`}
            >
              {isAdded ? <Check className="h-3 w-3" /> : size}
            </button>
          );
        })}
      </div>
    </div>
  );

  const imageStack = (
    <>
      <GarmentPicture
        src={primaryColour.front}
        alt={product.title}
        priority={index < 4}
        className="absolute inset-0 block h-full w-full"
        imgClassName={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
          secondarySrc
            ? mobileFlipped
              ? "opacity-0 md:opacity-100 md:group-hover:scale-[1.03] md:group-hover:opacity-0"
              : "opacity-100 md:group-hover:scale-[1.03] md:group-hover:opacity-0"
            : "group-hover:scale-[1.04]"
        }`}
      />
      {secondarySrc && (
        <GarmentPicture
          src={secondarySrc}
          alt={`${product.title} alternate view`}
          className="absolute inset-0 block h-full w-full"
          imgClassName={`h-full w-full object-cover object-top transition-all duration-700 ease-out ${
            mobileFlipped
              ? "scale-[1.02] opacity-100 md:scale-[1.05] md:opacity-0 md:group-hover:scale-[1.02] md:group-hover:opacity-100"
              : "scale-[1.05] opacity-0 md:group-hover:scale-[1.02] md:group-hover:opacity-100"
          }`}
        />
      )}
    </>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
      className="group flex flex-col"
    >
      {variant === "hanger" && (
        <div className="flex flex-col items-center">
          <span
            aria-hidden="true"
            className="h-3 w-px bg-black/30 transition-colors group-hover:bg-[#111111]"
          />
          <span
            aria-hidden="true"
            className="-mb-1.5 z-10 h-2.5 w-2.5 rounded-full border border-black/35 bg-[#EDEDEA]"
          />
        </div>
      )}

      <div className="relative">
        {/* Wishlist Heart Button */}
        <button
          type="button"
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-[#FFFFFF]/90 text-[#111111] backdrop-blur-xs transition-all hover:border-[#111111] hover:bg-[#FFFFFF]"
        >
          <Heart
            className={`h-3.5 w-3.5 transition-transform ${
              saved ? "scale-110 fill-[#111111]" : ""
            }`}
          />
        </button>

        <Link href={`/product/${product.id}`} className="block">
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-black/10 bg-[#F4F4F0] transition-all duration-300 group-hover:border-black/30 group-hover:shadow-[0_18px_38px_-18px_rgba(0,0,0,0.18)]">
            <div className="absolute top-3 left-3 z-10 flex flex-col items-start gap-1">
              {product.isRailDrop && (
                <span className="font-ui-micro bg-[#111111] px-2 py-0.5 text-[9px] text-[#FFFFFF]">
                  DROP 01
                </span>
              )}
              {product.isNew && !product.isRailDrop && (
                <span className="font-ui-micro border border-[#111111] bg-[#FFFFFF]/90 px-2 py-0.5 text-[9px] font-bold text-[#111111]">
                  NEW
                </span>
              )}
              {hasLowStock && totalStock > 0 && (
                <span className="font-ui-micro bg-[#F6F6F3]/95 px-2 py-0.5 text-[8px] text-[#111111]">
                  LOW STOCK
                </span>
              )}
            </div>

            {imageStack}
            {quickAddBar}
          </div>

          <div className="mt-3 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-title-condensed truncate text-sm tracking-wide text-[#111111]">
                {product.title}
              </h3>
              <div className="mt-1 flex items-center gap-1.5">
                {product.colours.map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="h-2.5 w-2.5 rounded-full border border-black/25"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
                <p className="font-ui-micro truncate text-[10px] text-[#8A8A87]">
                  {product.material || primaryColour.name}
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#111111]">
              {formatPrice(product.price)}
            </span>
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
