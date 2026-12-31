"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Bell, Check, Heart, Minus, Plus, Ruler, ShieldCheck, Truck, Zap } from "lucide-react";
import { PRODUCTS, Product, getSizeStock } from "@/config/products";
import {
  FREE_SHIPPING_THRESHOLD_BASE,
  useStore,
} from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GarmentPicture } from "@/components/GarmentPicture";
import { SizeGuideModal } from "@/components/SizeGuideModal";

interface StoreProductViewProps {
  product: Product;
}

export function StoreProductView({ product }: StoreProductViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialColour = Number(searchParams.get("colour") ?? 0);

  const {
    addToCart,
    setExpressBuyItem,
    formatPrice,
    toggleWishlist,
    isWishlisted,
    requestRestock,
    hasRequestedRestock,
  } = useStore();

  const [colourIdx, setColourIdx] = useState(
    initialColour >= 0 && initialColour < product.colours.length
      ? initialColour
      : 0
  );
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [shakeTick, setShakeTick] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("Select a size to add to bag or buy now.");
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const saved = isWishlisted(product.id);
  const selectedStock = selectedSize
    ? getSizeStock(product, selectedSize)
    : null;
  const isSelectedSoldOut = selectedStock !== null && selectedStock <= 0;
  const isSelectedLowStock =
    selectedStock !== null && selectedStock > 0 && selectedStock <= 3;
  const alreadyNotified =
    selectedSize ? hasRequestedRestock(product.id, selectedSize) : false;

  // Gallery state
  const [activeSlide, setActiveSlide] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const sizeBlockRef = useRef<HTMLDivElement | null>(null);

  const colour = product.colours[colourIdx] || product.colours[0];
  const slides = useMemo(() => {
    if (colour.gallery && colour.gallery.length > 0) {
      return colour.gallery;
    }
    const list = [{ label: "FRONT", src: colour.front }];
    if (colour.back) list.push({ label: "BACK", src: colour.back });
    return list;
  }, [colour]);

  const relatedProducts = useMemo(() => {
    const sameCat = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    if (sameCat.length >= 4) return sameCat.slice(0, 4);
    const others = PRODUCTS.filter(
      (p) => p.id !== product.id && !sameCat.some((s) => s.id === p.id)
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [product.category, product.id]);

  const handleGalleryScroll = () => {
    const el = galleryRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
    if (idx !== activeSlide) setActiveSlide(idx);
  };

  const scrollToSlide = (idx: number) => {
    setActiveSlide(idx);
    setIsZoomed(false);
    const el = galleryRef.current;
    if (el) {
      el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    }
  };

  const handleZoomMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  const requireSize = () => {
    if (selectedSize) return true;
    setSizeError(true);
    setShakeTick((t) => t + 1);
    setNote("Please choose a size to continue.");
    sizeBlockRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    return false;
  };

  const handleAddToCart = () => {
    if (!requireSize() || !selectedSize) return;
    addToCart(product, colour, selectedSize, qty, { openDrawer: true });
    setNote(`Added ${qty} × Size ${selectedSize} to your bag.`);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1400);
  };

  const handleBuyNow = () => {
    if (!requireSize() || !selectedSize) return;
    setExpressBuyItem(product, colour, selectedSize, qty);
    router.push("/checkout?mode=express");
  };

  return (
    <div className="min-h-dvh bg-white pb-20 text-[#111111] lg:pb-0">
      <SiteHeader />

      {/* Split Layout: 60% Warm Alabaster Studio Gallery / 40% White Buying Panel */}
      <main className="grid min-h-[calc(100dvh-90px)] grid-cols-1 lg:grid-cols-10">
        {/* LEFT 60%: Seamless Warm Alabaster Studio Stage */}
        <section
          data-cursor={isZoomed ? "RESET ZOOM" : "ZOOM 1.9×"}
          className="relative flex flex-col items-center justify-between overflow-hidden border-b border-black/8 bg-[#F4F4F0] lg:sticky lg:top-[62px] lg:col-span-6 lg:h-[calc(100dvh-90px)] lg:border-r lg:border-b-0"
        >
          {/* Desktop Vertical Thumbnail Rail */}
          {slides.length > 1 && (
            <div className="absolute top-6 left-5 z-20 hidden flex-col gap-2.5 lg:flex">
              {slides.map((slide, idx) => (
                <button
                  key={`thumb-${slide.label}`}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`View ${slide.label}`}
                  className={`relative h-16 w-13 cursor-pointer overflow-hidden border bg-[#FFFFFF] transition-all ${
                    activeSlide === idx
                      ? "border-[#111111] ring-1 ring-[#111111]"
                      : "border-black/15 opacity-65 hover:opacity-100"
                  }`}
                >
                  <GarmentPicture
                    src={slide.src}
                    alt={slide.label}
                    priority
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Main Swipeable / Zoomable Studio Portrait */}
          <div
            ref={galleryRef}
            onScroll={handleGalleryScroll}
            className="no-scrollbar flex w-full flex-1 snap-x snap-mandatory overflow-x-auto scroll-smooth"
          >
            {slides.map((slide, idx) => (
              <div
                key={slide.label}
                onClick={() => {
                  if (window.innerWidth >= 1024) setIsZoomed((z) => !z);
                }}
                onMouseMove={handleZoomMove}
                onMouseLeave={() => setIsZoomed(false)}
                className={`relative flex min-h-[58vh] w-full shrink-0 snap-center items-center justify-center p-5 lg:min-h-0 lg:p-8 ${
                  isZoomed ? "lg:cursor-zoom-out" : "lg:cursor-zoom-in"
                }`}
              >
                <div className="relative h-[min(68vh,640px)] max-w-full overflow-hidden border border-black/8 bg-[#FFFFFF] shadow-[0_24px_54px_-28px_rgba(0,0,0,0.2)] aspect-[4/5]">
                  <motion.div
                    animate={{
                      scale: isZoomed && activeSlide === idx ? 1.9 : 1,
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }}
                    className="h-full w-full will-change-transform"
                  >
                    <GarmentPicture
                      src={slide.src}
                      alt={`${product.title} — ${slide.label}`}
                      priority={idx === 0}
                      className="block h-full w-full"
                      imgClassName="h-full w-full object-cover object-top"
                    />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          {/* Angle Switcher Pills */}
          {slides.length > 1 && (
            <div className="mb-5 flex flex-wrap items-center justify-center gap-2 px-4">
              {slides.map((slide, idx) => (
                <button
                  key={slide.label}
                  type="button"
                  aria-label={`View ${slide.label}`}
                  aria-pressed={activeSlide === idx}
                  onClick={() => scrollToSlide(idx)}
                  className={`font-ui-micro flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[10px] transition-all ${
                    activeSlide === idx
                      ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                      : "border-black/20 bg-[#FFFFFF]/80 text-[#111111]/75 hover:border-[#111111]"
                  }`}
                >
                  {slide.label}
                </button>
              ))}
            </div>
          )}

          <span className="font-ui-micro pointer-events-none absolute right-5 bottom-4 hidden text-[10px] text-[#8A8A87] lg:block">
            {isZoomed ? "CLICK TO RESET ZOOM" : "CLICK TO ZOOM 1.9×"}
          </span>
        </section>

        {/* RIGHT 40%: White Editorial Buying Panel */}
        <section className="flex flex-col justify-between bg-white px-6 py-8 sm:px-10 lg:col-span-4 lg:px-12 lg:py-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-md"
          >
            {/* Breadcrumb */}
            <div className="mb-5 flex items-center gap-2">
              <Link
                href="/shop"
                className="font-ui-micro text-[#8A8A87] transition-colors hover:text-[#111111]"
              >
                SHOP
              </Link>
              <span className="text-xs text-black/30">/</span>
              <Link
                href={`/shop?category=${product.category}`}
                className="font-ui-micro text-[#8A8A87] transition-colors hover:text-[#111111]"
              >
                {product.category.toUpperCase()}
              </Link>
            </div>

            {/* Title + Save to Wishlist Heart */}
            <div className="flex items-start justify-between gap-3">
              <h1 className="font-title-condensed text-3xl leading-[1.02] tracking-wide text-[#111111] sm:text-4xl">
                {product.title}
              </h1>
              <button
                type="button"
                aria-pressed={saved}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                onClick={() => toggleWishlist(product.id)}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border border-black/15 bg-white text-[#111111] transition-colors hover:border-[#111111]"
              >
                <Heart
                  className={`h-4 w-4 ${saved ? "fill-[#111111]" : ""}`}
                />
              </button>
            </div>

            {/* Formatted Price + Live Scarcity Indicator */}
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-lg font-semibold tracking-tight text-[#111111]">
                {formatPrice(product.price)}
              </p>
              <span className="font-ui-micro inline-flex items-center gap-1.5 bg-[#F4F4F0] px-2.5 py-1 text-[9px] text-[#111111]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                {isSelectedSoldOut
                  ? `SIZE ${selectedSize} SOLD OUT`
                  : isSelectedLowStock
                  ? `ONLY ${selectedStock} LEFT IN ${selectedSize}`
                  : "IN STOCK · SMALL BATCH"}
              </span>
            </div>

            {/* COLOUR selector */}
            <div className="mt-7">
              <p className="font-ui-micro mb-2.5 text-[#8A8A87]">
                COLOUR — <span className="text-[#111111]">{colour.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colours.map((c, idx) => {
                  const selected = idx === colourIdx;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setColourIdx(idx);
                        setActiveSlide(0);
                      }}
                      className={`font-ui-micro flex min-h-[40px] cursor-pointer items-center gap-2 border px-4 transition-colors ${
                        selected
                          ? "border-[#111111] bg-[#111111] text-white"
                          : "border-black/20 bg-white text-[#111111] hover:border-black"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full border border-white/40"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SIZE selector with tactile shake validation & Size Guide */}
            <motion.div
              ref={sizeBlockRef}
              key={shakeTick}
              animate={
                shakeTick > 0 ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }
              }
              transition={{ duration: 0.36 }}
              className={`mt-6 transition-colors ${
                sizeError
                  ? "-mx-3 border border-[#111111] bg-[#F4F4F0] p-3"
                  : ""
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between">
                <p
                  className={`font-ui-micro ${
                    sizeError ? "font-bold text-[#111111]" : "text-[#8A8A87]"
                  }`}
                >
                  {sizeError
                    ? "SELECT A SIZE *"
                    : selectedSize
                    ? `SIZE — ${selectedSize}`
                    : "SIZE"}
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="font-ui-micro inline-flex cursor-pointer items-center gap-1 text-[10px] text-[#111111]/70 underline underline-offset-4 hover:text-[#111111]"
                >
                  <Ruler className="h-3 w-3" /> SIZE GUIDE
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const stock = getSizeStock(product, size);
                  const soldOut = stock <= 0;
                  const selected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                        setWaitlistSubmitted(false);
                        setNote(
                          soldOut
                            ? `Size ${size} is currently sold out — join the restock waitlist below.`
                            : stock <= 3
                            ? `Size ${size} selected — only ${stock} piece${stock === 1 ? "" : "s"} remaining.`
                            : `Size ${size} selected — ready for dispatch.`
                        );
                      }}
                      className={`font-ui-micro relative flex h-11 min-w-11 cursor-pointer items-center justify-center border px-2.5 transition-colors ${
                        selected
                          ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                          : soldOut
                          ? "border-black/15 bg-[#F6F6F3] text-[#8A8A87] line-through hover:border-black/40"
                          : "border-black/20 bg-white text-[#111111] hover:border-black"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Quantity Stepper */}
            <div className="mt-6">
              <p className="font-ui-micro mb-2.5 text-[#8A8A87]">QUANTITY</p>
              <div className="inline-flex items-center border border-black/20">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors hover:bg-black/5"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-12 text-center text-sm font-medium">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center transition-colors hover:bg-black/5"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Primary Add to Cart / Express Buy Now OR Sold-Out Restock Waitlist */}
            {isSelectedSoldOut && selectedSize ? (
              <div className="mt-7 border border-[#111111] bg-[#F6F6F3] p-4">
                <p className="font-ui-micro flex items-center gap-2 text-[10px] font-bold text-[#111111]">
                  <Bell className="h-3.5 w-3.5" />
                  SIZE {selectedSize} SOLD OUT · RESTOCK WAITLIST
                </p>
                {waitlistSubmitted || alreadyNotified ? (
                  <p className="mt-2.5 flex items-center gap-2 text-xs font-medium text-[#111111]">
                    <Check className="h-4 w-4" />
                    You&apos;re on the priority restock list for Size{" "}
                    {selectedSize}. We&apos;ll notify you first.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!waitlistEmail.trim()) return;
                      requestRestock(product.id, selectedSize, waitlistEmail);
                      setWaitlistSubmitted(true);
                      setWaitlistEmail("");
                    }}
                    className="mt-3 flex flex-col gap-2 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      placeholder="Enter email for restock alert"
                      className="h-10 flex-1 border border-black/20 bg-white px-3 text-xs focus:border-black focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="font-ui-micro h-10 cursor-pointer bg-[#111111] px-4 text-[10px] text-white hover:opacity-85"
                    >
                      NOTIFY ME
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="mt-7 space-y-2.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={handleAddToCart}
                  className="font-ui-micro flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 bg-[#111111] text-white transition-opacity hover:opacity-88"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4 text-[#FFFFFF]" />
                      ADDED TO BAG
                    </>
                  ) : (
                    <>ADD TO CART — {formatPrice(product.price * qty)}</>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={handleBuyNow}
                  className="font-ui-micro flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 border border-[#111111] bg-[#FFFFFF] font-bold text-[#111111] transition-all hover:bg-[#111111] hover:text-[#FFFFFF]"
                >
                  <Zap className="h-3.5 w-3.5" />
                  BUY IT NOW · EXPRESS CHECKOUT
                </motion.button>
              </div>
            )}

            {/* Status / Validation note */}
            <p
              aria-live="polite"
              className={`mt-3 text-xs ${
                sizeError ? "font-semibold text-[#111111]" : "text-[#8A8A87]"
              }`}
            >
              {note}
            </p>

            {/* Trust / Dispatch Micro-badges */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 border border-black/10 bg-[#F6F6F3] p-3.5 text-[11px] text-[#1D1D1F]/80">
              <div className="flex items-start gap-2">
                <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                <span>
                  Free express shipping over{" "}
                  {formatPrice(FREE_SHIPPING_THRESHOLD_BASE)}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                <span>Authentic embroidered JB crest &amp; atelier tag</span>
              </div>
            </div>

            {/* Thin divider + description + bullets */}
            <hr className="my-7 border-black/10" />

            <p className="text-sm leading-relaxed text-[#1D1D1F]/85">
              {product.description}
            </p>

            <ul className="mt-4 space-y-2 text-xs text-[#1D1D1F]/80">
              {product.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#111111]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Related pieces in same category */}
            <div className="mt-9 border-t border-black/10 pt-6">
              <p className="font-ui-micro mb-3 text-[#8A8A87]">
                MORE IN {product.category.toUpperCase()}
              </p>
              <div className="grid grid-cols-4 gap-2.5">
                {relatedProducts.map((other) => (
                  <Link
                    key={other.id}
                    href={`/product/${other.id}`}
                    title={other.title}
                    className="group flex flex-col items-center gap-1.5"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden border border-black/10 bg-[#F4F4F0] transition-transform group-hover:-translate-y-0.5">
                      <GarmentPicture
                        src={other.colours[0].front}
                        alt={other.title}
                        className="block h-full w-full"
                        imgClassName="h-full w-full object-cover object-top"
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Sticky Mobile Bottom Action Bar (above 28px ticker) */}
      <div className="fixed inset-x-0 bottom-[28px] z-30 flex items-center gap-2 border-t border-black/15 bg-white/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
        <div className="min-w-0 flex-1">
          <p className="font-title-condensed truncate text-xs text-[#111111]">
            {product.title}
          </p>
          <p className="text-xs font-bold text-[#111111]">
            {formatPrice(product.price * qty)}
            {selectedSize ? ` · ${selectedSize}` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="font-ui-micro h-10 cursor-pointer bg-[#111111] px-3.5 text-[10px] text-white"
        >
          ADD
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          className="font-ui-micro h-10 cursor-pointer border border-[#111111] bg-[#FFFFFF] px-3.5 text-[10px] font-bold text-[#111111]"
        >
          BUY NOW
        </button>
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        category={product.category}
        onClose={() => setSizeGuideOpen(false)}
      />

      <SiteFooter />
    </div>
  );
}
