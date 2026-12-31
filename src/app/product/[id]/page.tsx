import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import { PRODUCTS, getProductById } from "@/config/products";
import { StoreProductView } from "@/components/StoreProductView";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: `${BRAND.name} — Not Found` };
  }
  return {
    title: `${product.title} — ${BRAND.name}`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    notFound();
  }

  return (
    <Suspense fallback={<div className="min-h-dvh bg-white" />}>
      <StoreProductView product={product} />
    </Suspense>
  );
}
