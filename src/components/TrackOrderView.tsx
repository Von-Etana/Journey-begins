"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  Check,
  MessageCircle,
  PackageCheck,
  Printer,
  Search,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { BRAND } from "@/config/brand";
import { StoredOrder, useStore } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GarmentPicture } from "@/components/GarmentPicture";

const STAGES = [
  { label: "ORDER CONFIRMED", sub: "Reserved off Drop 01 rail", icon: Check },
  {
    label: "QUALITY CHECK",
    sub: "JB crest & stitch inspection",
    icon: ShieldCheck,
  },
  {
    label: "PACKED AT ATELIER",
    sub: "Garment bag & thermal slip",
    icon: PackageCheck,
  },
  { label: "DISPATCHED", sub: "In transit via DHL / Courier", icon: Truck },
];

export function TrackOrderView() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("order") || "";
  const { orders, findOrder, formatPrice, buildCheckoutUrl } = useStore();

  const [query, setQuery] = useState(initialQuery);
  const [activeOrder, setActiveOrder] = useState<StoredOrder | null>(null);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      const found = findOrder(initialQuery);
      if (found) {
        setActiveOrder(found);
        setNotFoundError(false);
      }
    }
  }, [findOrder, initialQuery]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const found = findOrder(query);
    if (found) {
      setActiveOrder(found);
      setNotFoundError(false);
    } else {
      setActiveOrder(null);
      setNotFoundError(true);
    }
  };

  const quickLookup = (orderNo: string) => {
    setQuery(orderNo);
    const found = findOrder(orderNo);
    setActiveOrder(found || null);
    setNotFoundError(!found);
  };

  return (
    <div className="min-h-dvh bg-[#EDEDEA]">
      <SiteHeader />

      {/* Lookup Header */}
      <section className="border-b border-black/10 bg-[#F6F6F3] py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <p className="font-ui-micro text-[#8A8A87]">
            ATELIER DISPATCH TRACKER
          </p>
          <h1 className="font-title-expanded mt-2 text-3xl tracking-wide text-[#111111] sm:text-5xl">
            TRACK YOUR ORDER
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#1D1D1F]/75">
            Enter your Journey Begins order number (e.g.{" "}
            <strong className="font-mono">JB-01048</strong>) to view live
            atelier fulfillment status and your printable thermal receipt.
          </p>

          <form
            onSubmit={handleLookup}
            className="mt-7 flex flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A8A87]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ENTER ORDER ID (E.G. JB-01048)"
                aria-label="Order number"
                className="font-ui-micro h-12 w-full border border-black/25 bg-white pr-4 pl-10 text-[#111111] placeholder:text-black/35 focus:border-black focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="font-ui-micro h-12 cursor-pointer bg-[#111111] px-8 text-[#FFFFFF] transition-opacity hover:opacity-85"
            >
              TRACK ORDER
            </button>
          </form>

          {/* Recent / Sample Order Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="font-ui-micro text-[10px] text-[#8A8A87]">
              RECENT ORDERS:
            </span>
            {orders.slice(0, 4).map((o) => (
              <button
                key={o.orderNo}
                type="button"
                onClick={() => quickLookup(o.orderNo)}
                className={`font-ui-micro cursor-pointer border px-2.5 py-1 text-[10px] transition-colors ${
                  activeOrder?.orderNo === o.orderNo
                    ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                    : "border-black/15 bg-white text-[#111111] hover:border-black"
                }`}
              >
                {o.orderNo}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tracking Result */}
      <main className="mx-auto max-w-4xl px-5 py-12 md:px-10 md:py-16">
        {notFoundError && (
          <div className="border border-black/20 bg-white p-8 text-center">
            <p className="font-title-expanded text-base text-[#111111]">
              ORDER &ldquo;{query.toUpperCase()}&rdquo; NOT FOUND
            </p>
            <p className="mt-2 text-xs text-[#8A8A87]">
              Double-check your thermal receipt number or try one of the sample
              orders above.
            </p>
          </div>
        )}

        {activeOrder && (
          <motion.div
            key={activeOrder.orderNo}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-8"
          >
            {/* Status Timeline Card */}
            <div className="border border-black/12 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/10 pb-5">
                <div>
                  <p className="font-ui-micro text-[10px] text-[#8A8A87]">
                    DISPATCH STATUS
                  </p>
                  <h2 className="font-title-expanded mt-1 text-2xl tracking-wide text-[#111111]">
                    {activeOrder.orderNo}
                  </h2>
                  <p className="mt-1 font-mono text-xs text-[#8A8A87]">
                    {activeOrder.dateLabel} · TRACKING{" "}
                    <strong className="text-[#111111]">
                      {activeOrder.trackingCode}
                    </strong>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="font-ui-micro inline-flex h-10 cursor-pointer items-center gap-1.5 border border-black/20 bg-white px-4 text-[10px] text-[#111111] hover:border-black"
                  >
                    <Printer className="h-3.5 w-3.5" /> PRINT RECEIPT
                  </button>
                  <a
                    href={buildCheckoutUrl(
                      activeOrder.items,
                      activeOrder.totalBase
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-ui-micro inline-flex h-10 items-center gap-1.5 bg-[#111111] px-4 text-[10px] text-[#FFFFFF] hover:opacity-85"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> CONCIERGE ↗
                  </a>
                </div>
              </div>

              {/* 4-Step Progress Bar */}
              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-4">
                {STAGES.map((stage, idx) => {
                  const Icon = stage.icon;
                  const completed = idx <= activeOrder.statusStep;
                  return (
                    <div
                      key={stage.label}
                      className={`border p-4 transition-colors ${
                        completed
                          ? "border-[#111111] bg-[#F6F6F3]"
                          : "border-black/10 bg-white opacity-50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-ui-micro text-[10px] text-[#8A8A87]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full ${
                            completed
                              ? "bg-[#111111] text-[#FFFFFF]"
                              : "border border-black/20 text-[#8A8A87]"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <p className="font-ui-micro mt-3 text-[10px] font-bold text-[#111111]">
                        {stage.label}
                      </p>
                      <p className="mt-1 text-[11px] text-[#8A8A87]">
                        {stage.sub}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Items & Destination */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="border border-black/12 bg-white p-6 md:col-span-7">
                <h3 className="font-title-condensed text-base tracking-wider text-[#111111]">
                  ITEMS IN THIS DISPATCH
                </h3>
                <ul className="mt-4 divide-y divide-black/10">
                  {activeOrder.items.map((item) => (
                    <li key={item.key} className="flex gap-3.5 py-3.5">
                      <div className="h-18 w-14 shrink-0 overflow-hidden border border-black/10 bg-[#F4F4F0]">
                        <GarmentPicture
                          src={item.image}
                          alt={item.title}
                          className="block h-full w-full"
                          imgClassName="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${item.productId}`}
                          className="font-title-condensed truncate text-sm tracking-wide hover:underline"
                        >
                          {item.title}
                        </Link>
                        <p className="font-ui-micro mt-0.5 text-[10px] text-[#8A8A87]">
                          {item.colourName} · SIZE {item.size} × {item.qty}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs font-semibold">
                        {formatPrice(item.unitPriceBase * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="receipt-tear bg-[#FBFBF8] p-6 font-mono text-xs text-[#111111] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.18)] md:col-span-5">
                <div className="flex justify-between border-b border-dashed border-black/25 pb-3">
                  <span className="font-bold">{BRAND.name}</span>
                  <span className="text-[#8A8A87]">{activeOrder.orderNo}</span>
                </div>
                <div className="space-y-1.5 border-b border-dashed border-black/25 py-3.5 text-[11px]">
                  <div className="flex justify-between text-[#8A8A87]">
                    <span>SUBTOTAL</span>
                    <span>{formatPrice(activeOrder.subtotalBase)}</span>
                  </div>
                  {activeOrder.discountBase > 0 && (
                    <div className="flex justify-between font-medium">
                      <span>DISCOUNT</span>
                      <span>−{formatPrice(activeOrder.discountBase)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#8A8A87]">
                    <span>SHIPPING</span>
                    <span>
                      {activeOrder.shippingBase === 0
                        ? "FREE"
                        : formatPrice(activeOrder.shippingBase)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-sm font-bold">
                    <span>TOTAL</span>
                    <span>{formatPrice(activeOrder.totalBase)}</span>
                  </div>
                </div>
                <div className="pt-3.5 text-[10px] text-[#8A8A87]">
                  <p className="font-bold text-[#111111]">DESTINATION</p>
                  <p className="mt-1">{activeOrder.customer.name}</p>
                  <p>{activeOrder.customer.address}</p>
                  <p>
                    {activeOrder.customer.city}, {activeOrder.customer.country}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
