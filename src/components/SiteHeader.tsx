"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND, CurrencyCode } from "@/config/brand";
import { useStore } from "@/context/StoreContext";
import { BrandLogo } from "@/components/BrandLogo";
import { InfoModal } from "@/components/InfoModal";

const CURRENCY_OPTIONS = Object.keys(BRAND.currencies) as CurrencyCode[];

interface SiteHeaderProps {
  transparent?: boolean;
  hidden?: boolean;
}

export function SiteHeader({
  transparent = false,
  hidden = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const {
    currency,
    setCurrency,
    cartCount,
    openCart,
    wishlistCount,
    openWishlist,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<"about" | "contact" | null>(null);

  return (
    <>
      <motion.header
        animate={{ opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.35 }}
        className={`sticky top-0 z-30 w-full transition-colors ${
          transparent
            ? "border-b border-black/8 bg-[#ededea]/85 backdrop-blur-md"
            : "border-b border-black/10 bg-white/95 backdrop-blur-md"
        } ${hidden ? "pointer-events-none" : ""}`}
      >
        <div className="mx-auto flex h-[62px] max-w-[1600px] items-center justify-between px-4 md:px-8">
          {/* Left: Desktop Nav + Mobile Menu Trigger */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#111111] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-5 md:flex"
            >
              {BRAND.storeNav.slice(0, 3).map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="font-ui-micro relative flex items-center gap-1.5 py-2 text-[#111111] transition-opacity hover:opacity-60"
                  >
                    {active && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                    )}
                    {item.label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => setInfoModal("about")}
                className="font-ui-micro cursor-pointer py-2 text-[#111111]/70 transition-opacity hover:opacity-100"
              >
                ABOUT
              </button>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <Link
            href="/"
            aria-label={BRAND.name}
            className="absolute left-1/2 -translate-x-1/2 transition-opacity hover:opacity-75"
          >
            <BrandLogo compact />
          </Link>

          {/* Right: Currency, Search, Contact, Bag */}
          <div className="flex items-center gap-1.5 md:gap-3">
            <label className="sr-only" htmlFor="global-currency">
              Currency
            </label>
            <select
              id="global-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="font-ui-micro hidden h-8 min-w-[82px] cursor-pointer border border-black/15 bg-white/80 px-2.5 py-0 whitespace-nowrap text-[#111111] focus:border-black focus:outline-none sm:inline-block"
            >
              {CURRENCY_OPTIONS.map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>

            <Link
              href="/search"
              aria-label="Search catalog"
              className="flex h-10 w-10 items-center justify-center text-[#111111] transition-opacity hover:opacity-60"
            >
              <Search className="h-4 w-4" />
            </Link>

            <Link
              href="/track"
              className="font-ui-micro hidden py-2 text-[#111111]/75 transition-opacity hover:opacity-100 lg:inline-block"
            >
              TRACK
            </Link>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open wishlist (${wishlistCount} saved)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-[#111111] transition-opacity hover:opacity-60"
            >
              <Heart className="h-4 w-4" />
              <AnimatePresence>
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 text-[9px] font-bold text-[#FFFFFF]"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag (${cartCount} items)`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-[#111111] transition-opacity hover:opacity-60"
            >
              <ShoppingBag className="h-4 w-4" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute top-1 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#111111] px-1 text-[9px] font-bold text-[#FFFFFF]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-label="Mobile navigation"
              className="overflow-hidden border-t border-black/10 bg-[#f7f7f4] md:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {[
                  { label: "HOME RUNWAY", href: "/" },
                  ...BRAND.storeNav,
                  { label: "TRACK ORDER", href: "/track" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-title-expanded py-2.5 text-sm tracking-wider text-[#111111]"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="mt-2 flex items-center justify-between border-t border-black/10 pt-3">
                  <div className="flex gap-6">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setInfoModal("about");
                      }}
                      className="font-ui-micro py-1 text-[#111111]/75"
                    >
                      ABOUT
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setInfoModal("contact");
                      }}
                      className="font-ui-micro py-1 text-[#111111]/75"
                    >
                      CONTACT
                    </button>
                  </div>
                  <select
                    aria-label="Mobile currency"
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                    className="font-ui-micro h-8 border border-black/15 bg-white px-2 text-[#111111]"
                  >
                    {CURRENCY_OPTIONS.map((code) => (
                      <option key={code} value={code}>
                        {code}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <InfoModal mode={infoModal} onClose={() => setInfoModal(null)} />
    </>
  );
}
