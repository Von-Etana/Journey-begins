"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Tag, Trash2, Truck, X } from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD_BASE,
  useStore,
} from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    isCartOpen,
    closeCart,
    updateQty,
    removeItem,
    subtotalBase,
    discountBase,
    promoCode,
    applyPromoCode,
    removePromoCode,
    formatPrice,
    buildCheckoutUrl,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart, isCartOpen]);

  const remainingForFreeShip = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_BASE - subtotalBase
  );
  const shippingProgress = Math.min(
    100,
    (subtotalBase / FREE_SHIPPING_THRESHOLD_BASE) * 100
  );
  const netTotalBase = Math.max(0, subtotalBase - discountBase);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput("");
  };

  const handleProceedCheckout = () => {
    if (cart.length === 0) return;
    closeCart();
    router.push("/checkout");
  };

  const handleWhatsAppCheckout = () => {
    if (cart.length === 0) return;
    const url = buildCheckoutUrl(cart, netTotalBase);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Scrim */}
          <motion.div
            key="cart-scrim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={closeCart}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-in Drawer */}
          <motion.aside
            key="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            aria-label="Shopping bag"
            role="dialog"
            aria-modal="true"
            className="fixed top-0 right-0 bottom-[28px] z-50 flex w-full max-w-[440px] flex-col bg-white text-[#111111] shadow-[-16px_0_48px_rgba(0,0,0,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-4">
              <h2 className="font-title-condensed text-lg tracking-wider">
                YOUR BAG ({cart.reduce((s, i) => s + i.qty, 0)})
              </h2>
              <button
                type="button"
                onClick={closeCart}
                className="font-ui-micro min-h-[44px] min-w-[44px] cursor-pointer text-right text-[#111111]/70 transition-opacity hover:opacity-100"
              >
                CLOSE ✕
              </button>
            </div>

            {/* Free Express Shipping Progress Bar */}
            {cart.length > 0 && (
              <div className="border-b border-black/8 bg-[#f7f7f4] px-6 py-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="flex items-center gap-1.5 font-medium text-[#111111]">
                    <Truck className="h-3.5 w-3.5" />
                    {remainingForFreeShip === 0 ? (
                      <span>
                        <strong className="underline decoration-[#111111] decoration-2">
                          FREE EXPRESS SHIPPING
                        </strong>{" "}
                        UNLOCKED
                      </span>
                    ) : (
                      <span>
                        Add{" "}
                        <strong>{formatPrice(remainingForFreeShip)}</strong> for
                        free express shipping
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-[10px] text-[#8a8a87]">
                    {Math.round(shippingProgress)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden bg-black/10">
                  <motion.div
                    initial={false}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#111111]"
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <p className="font-ui-micro mb-2 text-[#8a8a87]">
                    YOUR BAG IS EMPTY
                  </p>
                  <p className="mb-6 max-w-xs text-xs text-[#111111]/60">
                    Explore the Drop 01 hanging rail or full archive to start
                    building your rotation.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="font-ui-micro bg-[#111111] px-6 py-3 text-white transition-opacity hover:opacity-85"
                  >
                    BROWSE ARCHIVE ↗
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-black/10">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 py-4"
                      >
                        <Link
                          href={`/product/${item.productId}`}
                          onClick={closeCart}
                          className="h-24 w-20 shrink-0 overflow-hidden border border-black/10 bg-[#F4F4F0]"
                        >
                          <GarmentPicture
                            src={item.image}
                            alt={item.title}
                            className="block h-full w-full"
                            imgClassName="h-full w-full object-cover object-top"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                href={`/product/${item.productId}`}
                                onClick={closeCart}
                                className="font-title-condensed text-sm leading-tight tracking-wide hover:underline"
                              >
                                {item.title}
                              </Link>
                              <p className="font-ui-micro mt-1 text-[#8a8a87]">
                                {item.colourName} · SIZE {item.size}
                              </p>
                              {item.bundleTag && (
                                <p className="font-ui-micro mt-1 inline-block bg-[#F4F4F0] px-1.5 py-0.5 text-[9px] text-[#111111]">
                                  {item.bundleTag}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.title}`}
                              className="cursor-pointer p-1 text-black/40 transition-colors hover:text-black"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-black/20">
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors hover:bg-black/5"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-8 text-center text-xs font-medium">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 cursor-pointer items-center justify-center transition-colors hover:bg-black/5"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-xs font-semibold">
                              {formatPrice(item.unitPriceBase * item.qty)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer: Promo Code + Totals + Dual Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-black/10 bg-[#fafaf8] px-6 py-4">
                {/* Promo Code */}
                {promoCode ? (
                  <div className="mb-3 flex items-center justify-between border border-black/15 bg-white px-3 py-2 text-xs">
                    <span className="font-ui-micro flex items-center gap-1.5 text-[10px] text-[#111111]">
                      <Tag className="h-3 w-3 text-[#111111]" />
                      CODE <strong>{promoCode}</strong> APPLIED
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removePromoCode();
                        setPromoFeedback(null);
                      }}
                      aria-label="Remove promo code"
                      className="cursor-pointer p-0.5 text-black/45 hover:text-black"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="mb-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="PROMO CODE (E.G. JOURNEY10)"
                        aria-label="Promo code"
                        className="font-ui-micro h-9 flex-1 border border-black/15 bg-white px-3 text-[10px] text-[#111111] placeholder:text-black/35 focus:border-black focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="font-ui-micro h-9 cursor-pointer border border-[#111111] px-3.5 text-[10px] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                      >
                        APPLY
                      </button>
                    </div>
                    {promoFeedback && (
                      <p
                        className={`mt-1.5 text-[11px] ${
                          promoFeedback.ok ? "font-medium text-[#111111]" : "text-[#1D1D1F] underline underline-offset-2"
                        }`}
                      >
                        {promoFeedback.message}
                      </p>
                    )}
                  </form>
                )}

                {/* Subtotal & Discount */}
                <div className="space-y-1.5 pb-3 text-xs">
                  <div className="flex items-center justify-between text-[#8a8a87]">
                    <span className="font-ui-micro text-[10px]">SUBTOTAL</span>
                    <span>{formatPrice(subtotalBase)}</span>
                  </div>
                  {discountBase > 0 && (
                    <div className="flex items-center justify-between font-medium text-[#111111]">
                      <span className="font-ui-micro text-[10px]">
                        DISCOUNT ({promoCode})
                      </span>
                      <span>−{formatPrice(discountBase)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-ui-micro text-[#111111]">
                      ESTIMATED TOTAL
                    </span>
                    <strong className="text-base font-bold text-[#111111]">
                      {formatPrice(netTotalBase)}
                    </strong>
                  </div>
                </div>

                {/* Primary + Secondary Checkout Buttons */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleProceedCheckout}
                    className="font-ui-micro flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#111111] text-white transition-opacity hover:opacity-88"
                  >
                    PROCEED TO CHECKOUT <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsAppCheckout}
                    className="font-ui-micro flex min-h-[40px] w-full cursor-pointer items-center justify-center border border-black/20 bg-white text-[10px] text-[#111111] transition-colors hover:border-black"
                  >
                    OR ORDER VIA WHATSAPP CONCIERGE ↗
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
