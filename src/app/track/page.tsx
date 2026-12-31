import React, { Suspense } from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { TrackOrderView } from "@/components/TrackOrderView";

export const metadata: Metadata = {
  title: `TRACK ORDER — ${BRAND.name}`,
  description: "Track your Journey Begins dispatch and print your thermal receipt.",
};

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#EDEDEA]" />}>
      <TrackOrderView />
    </Suspense>
  );
}
