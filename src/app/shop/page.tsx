import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { ShopView } from "@/components/ShopView";

export const metadata: Metadata = {
  title: `SHOP — ${BRAND.name}`,
  description: "Browse the complete Journey Begins Drop 01 & Archive collection.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#ededea]" />}>
      <ShopView />
    </Suspense>
  );
}
