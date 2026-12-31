import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { CheckoutView } from "@/components/CheckoutView";

export const metadata: Metadata = {
  title: `CHECKOUT — ${BRAND.name}`,
  description: "Complete your Journey Begins Drop 01 order.",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#ededea]" />}>
      <CheckoutView />
    </Suspense>
  );
}
