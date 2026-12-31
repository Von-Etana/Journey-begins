export type CurrencyCode = "NGN" | "USD" | "GBP" | "ZAR";

export interface StoreNavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface BrandConfig {
  name: string;
  tagline: string;
  accent: string;
  background: string;
  tickerText: string;
  /** Everything up to and including the first comma renders in soft black; the rest in quiet grey. */
  headline: string;
  instagram: string;
  instagramUrl: string;
  email: string;
  whatsapp: string;
  studioAddress: string;
  studioHours: string;
  about: string;
  currency: CurrencyCode;
  locale: string;
  currencies: Record<CurrencyCode, number>;
  storeBaseUrl: string;
  useBuiltInStore: boolean;
  checkout: "whatsapp" | "store";
  useWebP: boolean;
  storeNav: StoreNavItem[];
  accountUrl: string;
}

/**
 * JOURNEY BEGINS — Brand Configuration
 */
export const BRAND: BrandConfig = {
  name: "JOURNEY BEGINS",
  tagline: "DROP 01 — EDITORIAL STREETWEAR ARCHIVE",
  accent: "#111111",
  background: "#EDEDEA",
  tickerText: "JOURNEY BEGINS • DROP 01 • LAGOS ATELIER • NEW ARRIVALS •",
  headline: "THE JOURNEY BEGINS, NEVER LOOK BACK.",
  instagram: "@journeybegins",
  instagramUrl: "https://instagram.com/journeybegins",
  email: "hello@journeybegins.store",
  whatsapp: "2340000000000",
  studioAddress: "14 Akin Adesola St, Victoria Island, Lagos",
  studioHours: "Tue–Sat · 11:00–19:00 WAT",
  about:
    "Journey Begins is an editorial streetwear house built on heavyweight texture, archival print, and sculptural silhouette. Every piece is cut in numbered small runs and hung on the rail as it drops.",
  currency: "NGN",
  locale: "en-NG",
  currencies: {
    NGN: 1,
    USD: 0.00065,
    GBP: 0.0005,
    ZAR: 0.012,
  },
  storeBaseUrl: "https://journeybegins.store",
  useBuiltInStore: true,
  checkout: "whatsapp",
  useWebP: true,
  storeNav: [
    { label: "SHOP", href: "/shop" },
    { label: "NEW IN", href: "/new-in" },
    { label: "LOOKS", href: "/looks" },
    { label: "SEARCH", href: "/search" },
  ],
  accountUrl: "/search",
};
