"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  CreditCard,
  Landmark,
  Lock,
  MessageCircle,
  Tag,
  Truck,
  X,
  Zap,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import {
  CartItem,
  EXPRESS_SHIPPING_BASE,
  FREE_SHIPPING_THRESHOLD_BASE,
  STANDARD_SHIPPING_BASE,
  useStore,
} from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GarmentPicture } from "@/components/GarmentPicture";

type ShippingMethod = "standard" | "express";
type PaymentMethod = "card" | "transfer" | "whatsapp";

interface PlacedOrder {
  orderNo: string;
  dateLabel: string;
  items: CartItem[];
  subtotalBase: number;
  discountBase: number;
  shippingBase: number;
  totalBase: number;
  promoCode: string | null;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
}

export function CheckoutView() {
  const searchParams = useSearchParams();
  const isExpressMode = searchParams.get("mode") === "express";

  const {
    cart,
    cartCount,
    expressItem,
    clearExpressItem,
    clearCart,
    saveOrder,
    promoCode,
    discountRate,
    applyPromoCode,
    removePromoCode,
    formatPrice,
    buildCheckoutUrl,
  } = useStore();

  const [includeSavedBag, setIncludeSavedBag] = useState(false);
  const [shippingMethod, setShippingMethod] =
    useState<ShippingMethod>("express");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Lagos");
  const [country, setCountry] = useState("Nigeria");

  // Promo input
  const [promoInput, setPromoInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  // Submission state
  const [submitting, setSubmitting] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  const checkoutItems = useMemo<CartItem[]>(() => {
    if (isExpressMode && expressItem) {
      if (!includeSavedBag) return [expressItem];
      const merged = [expressItem];
      cart.forEach((c) => {
        if (!merged.some((m) => m.key === c.key)) merged.push(c);
      });
      return merged;
    }
    return cart;
  }, [cart, expressItem, includeSavedBag, isExpressMode]);

  const subtotalBase = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + item.unitPriceBase * item.qty,
        0
      ),
    [checkoutItems]
  );

  const discountBase = Math.round(subtotalBase * discountRate);
  const qualifiesFreeShipping = subtotalBase >= FREE_SHIPPING_THRESHOLD_BASE;
  const shippingBase = qualifiesFreeShipping
    ? 0
    : shippingMethod === "express"
    ? EXPRESS_SHIPPING_BASE
    : STANDARD_SHIPPING_BASE;
  const totalBase = Math.max(0, subtotalBase - discountBase + shippingBase);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoMsg(res);
    if (res.ok) setPromoInput("");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutItems.length === 0 || submitting) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const randomNum = Math.floor(10000 + Math.random() * 89999);
      const order: PlacedOrder = {
        orderNo: `JB-${randomNum}`,
        dateLabel: "TODAY · LAGOS ATELIER",
        items: checkoutItems,
        subtotalBase,
        discountBase,
        shippingBase,
        totalBase,
        promoCode,
        shippingMethod,
        paymentMethod,
        customer: { name, email, phone, address, city, country },
      };

      setPlacedOrder(order);
      saveOrder({
        ...order,
        statusStep: 1,
        trackingCode: `DHL-NG-${randomNum}08`,
      });
      setSubmitting(false);

      if (isExpressMode) {
        clearExpressItem();
        if (includeSavedBag) clearCart();
      } else {
        clearCart();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 650);
  };

  // Thermal Order Confirmation Screen
  if (placedOrder) {
    const whatsappUrl = buildCheckoutUrl(
      placedOrder.items,
      placedOrder.totalBase
    );
    return (
      <div className="min-h-dvh bg-[#ededea]">
        <SiteHeader />
        <main className="mx-auto max-w-2xl px-5 py-14 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="font-ui-micro inline-flex items-center gap-2 bg-[#111111] px-4 py-1.5 text-[10px] text-[#FFFFFF]">
              <Check className="h-3.5 w-3.5" /> ORDER CONFIRMED ·{" "}
              {placedOrder.orderNo}
            </span>
            <h1 className="font-title-expanded mt-4 text-3xl tracking-wide text-[#111111] sm:text-4xl">
              THANK YOU, {placedOrder.customer.name.split(" ")[0].toUpperCase()}.
            </h1>
            <p className="mt-2 text-sm text-[#1d1d1f]/75">
              Your pieces have been reserved off the rail. A dispatch receipt
              has been generated for{" "}
              <strong>{placedOrder.customer.email}</strong>.
            </p>
          </motion.div>

          {/* Animated Thermal Dispatch Receipt */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="receipt-tear mx-auto mt-10 max-w-md bg-[#fbfbf8] p-7 font-mono text-xs text-[#111111] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.22)]"
          >
            <div className="flex items-center justify-between border-b border-dashed border-black/25 pb-3">
              <span className="font-bold tracking-wider">{BRAND.name}</span>
              <span className="text-[#8a8a87]">{placedOrder.orderNo}</span>
            </div>

            <div className="flex justify-between py-2.5 text-[10px] text-[#8a8a87]">
              <span>{placedOrder.dateLabel}</span>
              <span>
                {placedOrder.customer.city.toUpperCase()},{" "}
                {placedOrder.customer.country.toUpperCase()}
              </span>
            </div>

            <div className="space-y-2.5 border-y border-dashed border-black/25 py-4">
              {placedOrder.items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-[10px] text-[#8a8a87]">
                      {item.colourName} · SIZE {item.size} × {item.qty}
                    </p>
                  </div>
                  <span className="shrink-0 font-semibold">
                    {formatPrice(item.unitPriceBase * item.qty)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 border-b border-dashed border-black/25 py-3.5 text-[11px]">
              <div className="flex justify-between text-[#8a8a87]">
                <span>SUBTOTAL</span>
                <span>{formatPrice(placedOrder.subtotalBase)}</span>
              </div>
              {placedOrder.discountBase > 0 && (
                <div className="flex justify-between font-medium text-[#111111]">
                  <span>PROMO ({placedOrder.promoCode})</span>
                  <span>−{formatPrice(placedOrder.discountBase)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#8a8a87]">
                <span>
                  {placedOrder.shippingMethod === "express"
                    ? "EXPRESS DISPATCH"
                    : "STANDARD DISPATCH"}
                </span>
                <span>
                  {placedOrder.shippingBase === 0
                    ? "FREE"
                    : formatPrice(placedOrder.shippingBase)}
                </span>
              </div>
              <div className="flex justify-between pt-2 text-sm font-bold text-[#111111]">
                <span>TOTAL PAID</span>
                <span>{formatPrice(placedOrder.totalBase)}</span>
              </div>
            </div>

            <div className="pt-4 text-[10px] text-[#8a8a87]">
              <p className="font-bold text-[#111111]">DELIVERING TO</p>
              <p className="mt-1">
                {placedOrder.customer.name} · {placedOrder.customer.phone}
              </p>
              <p>
                {placedOrder.customer.address}, {placedOrder.customer.city},{" "}
                {placedOrder.customer.country}
              </p>
            </div>
          </motion.div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={`/track?order=${placedOrder.orderNo}`}
              className="font-ui-micro inline-flex min-h-[46px] items-center justify-center bg-[#111111] px-6 text-white transition-opacity hover:opacity-85"
            >
              TRACK THIS ORDER →
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-ui-micro inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#111111] bg-[#FFFFFF] px-6 font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4" />
              SEND RECEIPT TO WHATSAPP ↗
            </a>
          </div>
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#ededea]">
      <SiteHeader />

      <main className="mx-auto max-w-[1360px] px-5 py-10 md:px-10 md:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/shop"
              className="font-ui-micro inline-flex items-center gap-1.5 text-[#8a8a87] hover:text-[#111111]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> BACK TO ARCHIVE
            </Link>
            <h1 className="font-title-expanded mt-2 flex items-center gap-3 text-2xl tracking-wide text-[#111111] sm:text-4xl">
              {isExpressMode ? (
                <>
                  <Zap className="h-6 w-6 fill-[#111111] text-[#111111]" />
                  EXPRESS CHECKOUT
                </>
              ) : (
                "ATELIER CHECKOUT"
              )}
            </h1>
          </div>

          <span className="font-ui-micro inline-flex items-center gap-1.5 text-[10px] text-[#8a8a87]">
            <Lock className="h-3.5 w-3.5" /> ENCRYPTED CHECKOUT
          </span>
        </div>

        {checkoutItems.length === 0 ? (
          <div className="border border-black/10 bg-white p-12 text-center">
            <p className="font-title-expanded text-lg text-[#111111]">
              YOUR CHECKOUT BAG IS EMPTY
            </p>
            <p className="mt-2 text-xs text-[#8a8a87]">
              Add a piece from Drop 01 or click Buy It Now on any product page.
            </p>
            <Link
              href="/shop"
              className="font-ui-micro mt-6 inline-block bg-[#111111] px-7 py-3.5 text-white"
            >
              SHOP FULL ARCHIVE ↗
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT 7 COLS: Shipping, Contact & Payment Form */}
            <form
              id="checkout-form"
              onSubmit={handlePlaceOrder}
              className="space-y-6 lg:col-span-7"
            >
              {/* Express mode notice if user also has saved bag items */}
              {isExpressMode && expressItem && cart.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-3 border border-black/15 bg-[#f7f7f4] px-5 py-3.5 text-xs">
                  <span>
                    Express Buy Now for <strong>{expressItem.title}</strong>.
                    You also have {cartCount} item(s) saved in your bag.
                  </span>
                  <button
                    type="button"
                    onClick={() => setIncludeSavedBag((v) => !v)}
                    className="font-ui-micro cursor-pointer text-[10px] underline underline-offset-4"
                  >
                    {includeSavedBag
                      ? "ONLY BUY THIS ITEM"
                      : "INCLUDE SAVED BAG"}
                  </button>
                </div>
              )}

              {/* 1. Contact */}
              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-title-condensed text-base tracking-wider text-[#111111]">
                  01 · CONTACT DETAILS
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="co-name"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Adaeze Okafor"
                      className="h-11 w-full border border-black/20 px-3.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-email"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="co-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="adaeze@example.com"
                      className="h-11 w-full border border-black/20 px-3.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-phone"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      PHONE / WHATSAPP NUMBER *
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="h-11 w-full border border-black/20 px-3.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Delivery Address & Speed */}
              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-title-condensed text-base tracking-wider text-[#111111]">
                  02 · DELIVERY ADDRESS
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="co-address"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      STREET ADDRESS *
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Akin Adesola Street, Victoria Island"
                      className="h-11 w-full border border-black/20 px-3.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-city"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      CITY *
                    </label>
                    <input
                      id="co-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="h-11 w-full border border-black/20 px-3.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="co-country"
                      className="font-ui-micro mb-1.5 block text-[10px] text-[#8a8a87]"
                    >
                      COUNTRY *
                    </label>
                    <select
                      id="co-country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="h-11 w-full border border-black/20 bg-white px-3.5 text-sm focus:border-black focus:outline-none"
                    >
                      <option value="Nigeria">Nigeria</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="South Africa">South Africa</option>
                      <option value="France">France</option>
                      <option value="Canada">Canada</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Speed Selector */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setShippingMethod("express")}
                    className={`flex cursor-pointer items-start justify-between border p-3.5 text-left transition-colors ${
                      shippingMethod === "express"
                        ? "border-[#111111] bg-[#f7f7f4]"
                        : "border-black/15 hover:border-black/40"
                    }`}
                  >
                    <div>
                      <p className="font-ui-micro flex items-center gap-1.5 text-[10px] font-bold text-[#111111]">
                        <Truck className="h-3.5 w-3.5" /> DHL EXPRESS / SAME-DAY
                      </p>
                      <p className="mt-1 text-[11px] text-[#8a8a87]">
                        Lagos Same-Day · Global 2–4 Days
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#111111]">
                      {qualifiesFreeShipping
                        ? "FREE"
                        : formatPrice(EXPRESS_SHIPPING_BASE)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShippingMethod("standard")}
                    className={`flex cursor-pointer items-start justify-between border p-3.5 text-left transition-colors ${
                      shippingMethod === "standard"
                        ? "border-[#111111] bg-[#f7f7f4]"
                        : "border-black/15 hover:border-black/40"
                    }`}
                  >
                    <div>
                      <p className="font-ui-micro text-[10px] font-bold text-[#111111]">
                        STANDARD COURIER
                      </p>
                      <p className="mt-1 text-[11px] text-[#8a8a87]">
                        3–6 Business Days Tracked
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#111111]">
                      {qualifiesFreeShipping
                        ? "FREE"
                        : formatPrice(STANDARD_SHIPPING_BASE)}
                    </span>
                  </button>
                </div>
              </div>

              {/* 3. Payment Method */}
              <div className="border border-black/10 bg-white p-6">
                <h2 className="font-title-condensed text-base tracking-wider text-[#111111]">
                  03 · PAYMENT METHOD
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      id: "card" as const,
                      label: "CARD / PAYSTACK",
                      icon: CreditCard,
                    },
                    {
                      id: "transfer" as const,
                      label: "BANK TRANSFER",
                      icon: Landmark,
                    },
                    {
                      id: "whatsapp" as const,
                      label: "WHATSAPP PAY",
                      icon: MessageCircle,
                    },
                  ].map((m) => {
                    const Icon = m.icon;
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`font-ui-micro flex cursor-pointer items-center justify-center gap-2 border py-3.5 text-[10px] transition-colors ${
                          active
                            ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                            : "border-black/15 bg-white text-[#111111] hover:border-black"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </form>

            {/* RIGHT 5 COLS: Sticky Order Summary */}
            <aside className="lg:col-span-5">
              <div className="border border-black/10 bg-white p-6 lg:sticky lg:top-[82px]">
                <h2 className="font-title-condensed text-base tracking-wider text-[#111111]">
                  ORDER SUMMARY ({checkoutItems.reduce((s, i) => s + i.qty, 0)})
                </h2>

                <ul className="mt-4 max-h-72 divide-y divide-black/10 overflow-y-auto pr-1">
                  {checkoutItems.map((item) => (
                    <li key={item.key} className="flex gap-3.5 py-3">
                      <div className="h-16 w-14 shrink-0 overflow-hidden border border-black/10 bg-[#F4F4F0]">
                        <GarmentPicture
                          src={item.image}
                          alt={item.title}
                          className="block h-full w-full"
                          imgClassName="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-title-condensed truncate text-sm tracking-wide">
                          {item.title}
                        </p>
                        <p className="font-ui-micro mt-0.5 text-[10px] text-[#8a8a87]">
                          {item.colourName} · SIZE {item.size} × {item.qty}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold">
                        {formatPrice(item.unitPriceBase * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Promo Code */}
                <div className="mt-4 border-t border-black/10 pt-4">
                  {promoCode ? (
                    <div className="flex items-center justify-between border border-black/15 bg-[#f7f7f4] px-3 py-2 text-xs">
                      <span className="font-ui-micro flex items-center gap-1.5 text-[10px]">
                        <Tag className="h-3 w-3 text-[#111111]" />
                        <strong>{promoCode}</strong> APPLIED
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removePromoCode();
                          setPromoMsg(null);
                        }}
                        aria-label="Remove promo code"
                        className="cursor-pointer text-black/45 hover:text-black"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo}>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="PROMO CODE (JOURNEY10)"
                          className="font-ui-micro h-10 flex-1 border border-black/15 px-3 text-[10px] focus:border-black focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="font-ui-micro h-10 cursor-pointer border border-[#111111] px-4 text-[10px] hover:bg-[#111111] hover:text-white"
                        >
                          APPLY
                        </button>
                      </div>
                      {promoMsg && (
                        <p
                          className={`mt-1.5 text-[11px] ${
                            promoMsg.ok ? "font-medium text-[#111111]" : "text-[#1D1D1F] underline underline-offset-2"
                          }`}
                        >
                          {promoMsg.message}
                        </p>
                      )}
                    </form>
                  )}
                </div>

                {/* Totals */}
                <div className="mt-4 space-y-2 border-t border-black/10 pt-4 text-xs">
                  <div className="flex justify-between text-[#8a8a87]">
                    <span className="font-ui-micro text-[10px]">SUBTOTAL</span>
                    <span>{formatPrice(subtotalBase)}</span>
                  </div>
                  {discountBase > 0 && (
                    <div className="flex justify-between font-medium text-[#111111]">
                      <span className="font-ui-micro text-[10px]">
                        DISCOUNT ({promoCode})
                      </span>
                      <span>−{formatPrice(discountBase)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#8a8a87]">
                    <span className="font-ui-micro text-[10px]">SHIPPING</span>
                    <span>
                      {shippingBase === 0 ? "FREE" : formatPrice(shippingBase)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-black/10 pt-3 text-base font-bold text-[#111111]">
                    <span className="font-ui-micro self-center text-xs">
                      TOTAL
                    </span>
                    <span>{formatPrice(totalBase)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="font-ui-micro mt-6 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 bg-[#111111] text-white transition-opacity hover:opacity-88 disabled:opacity-50"
                >
                  {submitting
                    ? "PROCESSING ORDER..."
                    : `PLACE ORDER — ${formatPrice(totalBase)}`}
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
