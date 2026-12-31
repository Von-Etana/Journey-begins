import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { PRODUCTS } from "@/config/products";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProductCard } from "@/components/ProductCard";
import { GarmentPicture } from "@/components/GarmentPicture";

export const metadata: Metadata = {
  title: `NEW IN — ${BRAND.name}`,
  description: "Latest Drop 01 pieces fresh on the Journey Begins clothes rail.",
};

export default function NewInPage() {
  const newProducts = PRODUCTS.filter((p) => p.isNew);

  return (
    <div className="min-h-dvh bg-[#ededea]">
      <SiteHeader />

      {/* Editorial Header */}
      <section className="border-b border-black/10 bg-[#f6f6f3]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-5 py-12 md:px-10 lg:grid-cols-12 lg:py-16">
          <div className="lg:col-span-7">
            <p className="font-ui-micro inline-flex items-center gap-2 text-[#111111]">
              <span className="h-2 w-2 rounded-full bg-[#111111]" />
              DROP 01 · {newProducts.length} FRESH ARRIVALS
            </p>
            <h1 className="font-title-expanded mt-3 text-3xl tracking-wide text-[#111111] sm:text-5xl">
              NEW ON THE RAIL
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#1d1d1f]/75">
              Every piece arrives in a numbered batch straight from our studio
              rail. Hover each hanger to inspect its swing, or click through for
              full studio zoom and sizing.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden border border-black/10 bg-[#111111]">
              <GarmentPicture
                src="/assets/outfits/campaign-navy-trio.webp"
                alt="Journey Begins Drop 01 Campaign"
                priority
                className="block h-full w-full"
                imgClassName="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hanger Grid */}
      <main className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20">
        <div className="chrome-rail mb-5 w-full" aria-hidden="true" />
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {newProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="hanger"
              index={idx}
            />
          ))}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
