"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { BRAND } from "@/config/brand";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-black/12 bg-[#111111] pb-[56px] text-[#ededea]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-20">
        {/* Top Row: Newsletter & Brand Statement */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-ui-micro inline-flex items-center gap-2 text-[#EDEDEA]/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EDEDEA]" />
              DROP LIST DISPATCH
            </span>
            <h2 className="font-title-expanded mt-3 text-2xl leading-tight tracking-wide text-white sm:text-3xl">
              FIRST ACCESS WHEN THE NEXT RAIL DROPS.
            </h2>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-white/60">
              Private lookbook previews, numbered small-run releases, and Lagos
              atelier pop-ups. Zero noise.
            </p>
          </div>

          <div className="flex flex-col justify-end lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 border border-white/30 bg-white/10 px-5 py-4 text-xs text-[#FFFFFF]">
                <Check className="h-4 w-4 shrink-0" />
                <span className="font-ui-micro">
                  YOU&apos;RE ON THE DROP 02 PRIORITY LIST.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <label className="sr-only" htmlFor="newsletter-email">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ENTER YOUR EMAIL ADDRESS"
                  className="font-ui-micro h-12 flex-1 border border-white/25 bg-white/5 px-4 text-[#FFFFFF] placeholder:text-[#8A8A87] focus:border-[#FFFFFF] focus:outline-none"
                />
                <button
                  type="submit"
                  className="font-ui-micro h-12 cursor-pointer bg-[#FFFFFF] px-7 font-bold text-[#111111] transition-opacity hover:opacity-85"
                >
                  JOIN LIST ↗
                </button>
              </form>
            )}
          </div>
        </div>

        {/* 4-Column Directory */}
        <div className="grid grid-cols-2 gap-8 py-14 md:grid-cols-4">
          <div>
            <p className="font-ui-micro mb-4 text-white/45">SHOP</p>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <Link href="/shop" className="hover:text-[#FFFFFF]">
                  All Pieces
                </Link>
              </li>
              <li>
                <Link href="/new-in" className="hover:text-[#FFFFFF]">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=hoodies"
                  className="hover:text-[#FFFFFF]"
                >
                  Hoodies &amp; Zip-Ups
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=crewnecks"
                  className="hover:text-[#FFFFFF]"
                >
                  Crewneck Sets
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=lounge"
                  className="hover:text-[#FFFFFF]"
                >
                  Tee &amp; Lounge Sets
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=kids"
                  className="hover:text-[#FFFFFF]"
                >
                  Kids Archive
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-ui-micro mb-4 text-white/45">EXPLORE</p>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <Link href="/" className="hover:text-[#FFFFFF]">
                  Hanging Rail Showcase
                </Link>
              </li>
              <li>
                <Link href="/looks" className="hover:text-[#FFFFFF]">
                  Drop 01 Lookbook
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-[#FFFFFF]">
                  Archive Search
                </Link>
              </li>
              <li>
                <Link href="/#bundles" className="hover:text-[#FFFFFF]">
                  Duo &amp; Family Packs
                </Link>
              </li>
              <li>
                <Link href="/track" className="hover:text-[#FFFFFF]">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/#care-labels" className="hover:text-[#FFFFFF]">
                  Craft &amp; Care Guide
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-ui-micro mb-4 text-white/45">ATELIER</p>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li>{BRAND.studioAddress}</li>
              <li className="text-white/50">{BRAND.studioHours}</li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="underline underline-offset-4 hover:text-[#FFFFFF]"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                >
                  WhatsApp Concierge <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-ui-micro mb-4 text-white/45">FOLLOW</p>
            <ul className="space-y-2.5 text-xs text-white/80">
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                >
                  Instagram ({BRAND.instagram}) <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                >
                  TikTok <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#FFFFFF]"
                >
                  Pinterest <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Payment Badges */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            <span className="rounded-xs bg-[#ededea] px-2.5 py-1">
              <BrandLogo compact />
            </span>
            <p className="font-ui-micro text-white/45">
              © 2026 {BRAND.name}. ALL RIGHTS RESERVED.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["VISA", "MASTERCARD", "APPLE PAY", "WHATSAPP PAY"].map((pay) => (
              <span
                key={pay}
                className="font-ui-micro border border-white/15 px-2.5 py-1 text-[10px] text-white/60"
              >
                {pay}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
