import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { LooksView } from "@/components/LooksView";

export const metadata: Metadata = {
  title: `LOOKS — ${BRAND.name}`,
  description: "Shoppable editorial Drop 01 lookbook spreads from Journey Begins.",
};

export default function LooksPage() {
  return <LooksView />;
}
