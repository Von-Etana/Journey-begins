import React from "react";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { SearchView } from "@/components/SearchView";

export const metadata: Metadata = {
  title: `SEARCH — ${BRAND.name}`,
  description: "Search the Journey Begins streetwear archive.",
};

export default function SearchPage() {
  return <SearchView />;
}
