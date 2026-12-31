"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { BRAND, CurrencyCode } from "@/config/brand";
import { Product, ProductColour } from "@/config/products";

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  colourName: string;
  colourHex: string;
  image: string;
  size: string;
  unitPriceBase: number;
  qty: number;
  bundleTag?: string;
}

export interface CartToastData {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export interface StoredOrder {
  orderNo: string;
  dateLabel: string;
  statusStep: 0 | 1 | 2 | 3; // 0=Confirmed, 1=Quality Check, 2=Packed, 3=Dispatched
  trackingCode: string;
  items: CartItem[];
  subtotalBase: number;
  discountBase: number;
  shippingBase: number;
  totalBase: number;
  promoCode: string | null;
  shippingMethod: "standard" | "express";
  paymentMethod: "card" | "transfer" | "whatsapp";
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
}

export const FREE_SHIPPING_THRESHOLD_BASE = 300000; // ₦300,000
export const STANDARD_SHIPPING_BASE = 15000;
export const EXPRESS_SHIPPING_BASE = 28000;

const VALID_PROMOS: Record<string, number> = {
  JOURNEY10: 0.1,
  DROP01: 0.1,
  ATELIER15: 0.15,
};

const SEEDED_ORDERS: StoredOrder[] = [
  {
    orderNo: "JB-01048",
    dateLabel: "14 DEC 2026 · LAGOS ATELIER",
    statusStep: 3,
    trackingCode: "DHL-NG-88492014",
    items: [
      {
        key: "obsidian-hoodie-set__OBSIDIAN__L",
        productId: "obsidian-hoodie-set",
        title: "OBSIDIAN HEAVYWEIGHT HOODIE SET",
        colourName: "OBSIDIAN",
        colourHex: "#141414",
        image: "/assets/outfits/obsidian-hoodie-front.webp",
        size: "L",
        unitPriceBase: 185000,
        qty: 1,
      },
      {
        key: "cocoa-crewneck-set__COCOA__L",
        productId: "cocoa-crewneck-set",
        title: "COCOA CREWNECK SWEAT SET",
        colourName: "COCOA",
        colourHex: "#4C2F2B",
        image: "/assets/outfits/cocoa-crewneck-front.webp",
        size: "L",
        unitPriceBase: 165000,
        qty: 1,
      },
    ],
    subtotalBase: 350000,
    discountBase: 0,
    shippingBase: 0,
    totalBase: 350000,
    promoCode: null,
    shippingMethod: "express",
    paymentMethod: "card",
    customer: {
      name: "Tobi Adeyemi",
      email: "tobi@journeybegins.store",
      phone: "+234 801 000 0048",
      address: "14 Akin Adesola Street, Victoria Island",
      city: "Lagos",
      country: "Nigeria",
    },
  },
  {
    orderNo: "JB-01072",
    dateLabel: "18 DEC 2026 · LAGOS ATELIER",
    statusStep: 2,
    trackingCode: "DHL-UK-44109283",
    items: [
      {
        key: "powder-blue-zip-set__POWDER BLUE__M",
        productId: "powder-blue-zip-set",
        title: "POWDER BLUE ZIP-UP TRACKSUIT",
        colourName: "POWDER BLUE",
        colourHex: "#98ACC4",
        image: "/assets/outfits/powder-blue-zip-front.webp",
        size: "M",
        unitPriceBase: 175000,
        qty: 1,
      },
    ],
    subtotalBase: 175000,
    discountBase: 17500,
    shippingBase: 28000,
    totalBase: 185500,
    promoCode: "JOURNEY10",
    shippingMethod: "express",
    paymentMethod: "card",
    customer: {
      name: "Amara Okafor",
      email: "amara@journeybegins.store",
      phone: "+44 7700 900072",
      address: "28 Redchurch Street, Shoreditch",
      city: "London",
      country: "United Kingdom",
    },
  },
];

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotalBase: number;
  discountBase: number;
  promoCode: string | null;
  discountRate: number;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  expressItem: CartItem | null;
  setExpressBuyItem: (
    product: Product,
    colour: ProductColour,
    size: string,
    qty: number
  ) => void;
  clearExpressItem: () => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  // Wishlist (#6)
  wishlist: string[];
  wishlistCount: number;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  // Orders & Tracking (#8)
  orders: StoredOrder[];
  saveOrder: (order: StoredOrder) => void;
  findOrder: (orderNo: string) => StoredOrder | undefined;
  // Restock Waitlist (#2)
  requestRestock: (productId: string, size: string, email: string) => void;
  hasRequestedRestock: (productId: string, size: string) => boolean;
  // Bundles (#5)
  addBundleToCart: (
    entries: { product: Product; size: string }[],
    discountPercent: number,
    bundleName: string
  ) => void;
  toast: CartToastData | null;
  dismissToast: () => void;
  addToCart: (
    product: Product,
    colour: ProductColour,
    size: string,
    qty: number,
    options?: { openDrawer?: boolean; showToast?: boolean }
  ) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  formatPrice: (baseAmount: number, code?: CurrencyCode) => string;
  buildCheckoutUrl: (items: CartItem[], overrideTotalBase?: number) => string;
}

const CART_STORAGE_KEY = "journey_begins_cart_v1";
const CURRENCY_STORAGE_KEY = "journey_begins_currency_v1";
const EXPRESS_STORAGE_KEY = "journey_begins_express_v1";
const WISHLIST_STORAGE_KEY = "journey_begins_wishlist_v1";
const ORDERS_STORAGE_KEY = "journey_begins_orders_v1";
const RESTOCK_STORAGE_KEY = "journey_begins_restock_v1";

const StoreContext = createContext<StoreContextValue | null>(null);

const LOCALE_MAP: Record<CurrencyCode, string> = {
  NGN: "en-NG",
  USD: "en-US",
  GBP: "en-GB",
  ZAR: "en-ZA",
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [expressItem, setExpressItem] = useState<CartItem | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>(SEEDED_ORDERS);
  const [restockKeys, setRestockKeys] = useState<string[]>([]);
  const [currency, setCurrencyState] = useState<CurrencyCode>(BRAND.currency);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState<CartToastData | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate safely from storage
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // ignore
    }

    try {
      const savedWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWishlist) {
        const parsed = JSON.parse(savedWishlist);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch {
      // ignore
    }

    try {
      const savedOrders = window.localStorage.getItem(ORDERS_STORAGE_KEY);
      if (savedOrders) {
        const parsed = JSON.parse(savedOrders);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const merged = [...parsed];
          SEEDED_ORDERS.forEach((s) => {
            if (!merged.some((o) => o.orderNo === s.orderNo)) merged.push(s);
          });
          setOrders(merged);
        }
      }
    } catch {
      // ignore
    }

    try {
      const savedRestock = window.localStorage.getItem(RESTOCK_STORAGE_KEY);
      if (savedRestock) {
        const parsed = JSON.parse(savedRestock);
        if (Array.isArray(parsed)) setRestockKeys(parsed);
      }
    } catch {
      // ignore
    }

    try {
      const savedExpress = window.sessionStorage.getItem(EXPRESS_STORAGE_KEY);
      if (savedExpress) {
        const parsed = JSON.parse(savedExpress);
        if (parsed && typeof parsed === "object" && parsed.productId) {
          setExpressItem(parsed);
        }
      }
    } catch {
      // ignore
    }

    try {
      const savedCurrency = window.localStorage.getItem(
        CURRENCY_STORAGE_KEY
      ) as CurrencyCode | null;
      if (savedCurrency && savedCurrency in BRAND.currencies) {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // ignore
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlist)
      );
    } catch {
      // ignore
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        RESTOCK_STORAGE_KEY,
        JSON.stringify(restockKeys)
      );
    } catch {
      // ignore
    }
  }, [restockKeys, hydrated]);

  // Auto-dismiss toast after 3.2s
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const setCurrency = useCallback((code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    } catch {
      // ignore
    }
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      colour: ProductColour,
      size: string,
      qty: number,
      options?: { openDrawer?: boolean; showToast?: boolean }
    ) => {
      const key = `${product.id}__${colour.name}__${size}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + qty } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            title: product.title,
            colourName: colour.name,
            colourHex: colour.hex,
            image: colour.front,
            size,
            unitPriceBase: product.price,
            qty,
          },
        ];
      });

      if (options?.openDrawer) {
        setIsCartOpen(true);
      }
      if (options?.showToast) {
        setToast({
          id: Date.now(),
          title: product.title,
          subtitle: `${colour.name} · SIZE ${size} × ${qty}`,
          image: colour.front,
        });
      }
    },
    []
  );

  const addBundleToCart = useCallback(
    (
      entries: { product: Product; size: string }[],
      discountPercent: number,
      bundleName: string
    ) => {
      const multiplier = 1 - discountPercent / 100;
      setCart((prev) => {
        const next = [...prev];
        entries.forEach(({ product, size }) => {
          const colour = product.colours[0];
          const discountedPrice = Math.round(product.price * multiplier);
          const key = `${product.id}__${colour.name}__${size}__bundle`;
          const existing = next.find((item) => item.key === key);
          if (existing) {
            existing.qty += 1;
          } else {
            next.push({
              key,
              productId: product.id,
              title: product.title,
              colourName: colour.name,
              colourHex: colour.hex,
              image: colour.front,
              size,
              unitPriceBase: discountedPrice,
              qty: 1,
              bundleTag: `${bundleName} (−${discountPercent}%)`,
            });
          }
        });
        return next;
      });
      setIsCartOpen(true);
    },
    []
  );

  const setExpressBuyItem = useCallback(
    (product: Product, colour: ProductColour, size: string, qty: number) => {
      const item: CartItem = {
        key: `${product.id}__${colour.name}__${size}`,
        productId: product.id,
        title: product.title,
        colourName: colour.name,
        colourHex: colour.hex,
        image: colour.front,
        size,
        unitPriceBase: product.price,
        qty,
      };
      setExpressItem(item);
      try {
        window.sessionStorage.setItem(
          EXPRESS_STORAGE_KEY,
          JSON.stringify(item)
        );
      } catch {
        // ignore
      }
    },
    []
  );

  const clearExpressItem = useCallback(() => {
    setExpressItem(null);
    try {
      window.sessionStorage.removeItem(EXPRESS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [productId, ...prev]
    );
  }, []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const saveOrder = useCallback((order: StoredOrder) => {
    setOrders((prev) => [
      order,
      ...prev.filter((o) => o.orderNo !== order.orderNo),
    ]);
  }, []);

  const findOrder = useCallback(
    (orderNo: string) => {
      const normalized = orderNo.trim().toUpperCase();
      return orders.find((o) => o.orderNo.toUpperCase() === normalized);
    },
    [orders]
  );

  const requestRestock = useCallback(
    (productId: string, size: string, _email: string) => {
      const k = `${productId}__${size}`;
      setRestockKeys((prev) => (prev.includes(k) ? prev : [...prev, k]));
    },
    []
  );

  const hasRequestedRestock = useCallback(
    (productId: string, size: string) =>
      restockKeys.includes(`${productId}__${size}`),
    [restockKeys]
  );

  const applyPromoCode = useCallback((rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      return { ok: false, message: "Enter a promo code (try JOURNEY10)." };
    }
    const rate = VALID_PROMOS[clean];
    if (!rate) {
      return {
        ok: false,
        message: `"${clean}" is not valid. Try JOURNEY10 or DROP01.`,
      };
    }
    setPromoCode(clean);
    return {
      ok: true,
      message: `${clean} applied — ${Math.round(rate * 100)}% off your order.`,
    };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode(null);
  }, []);

  const formatPrice = useCallback(
    (baseAmount: number, code: CurrencyCode = currency) => {
      const rate = BRAND.currencies[code] ?? 1;
      const converted = baseAmount * rate;
      try {
        return new Intl.NumberFormat(LOCALE_MAP[code] || BRAND.locale, {
          style: "currency",
          currency: code,
          maximumFractionDigits: code === "NGN" ? 0 : 2,
        }).format(converted);
      } catch {
        return `${code} ${converted.toFixed(2)}`;
      }
    },
    [currency]
  );

  const discountRate = promoCode ? VALID_PROMOS[promoCode] ?? 0 : 0;

  const subtotalBase = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceBase * item.qty, 0),
    [cart]
  );

  const discountBase = useMemo(
    () => Math.round(subtotalBase * discountRate),
    [discountRate, subtotalBase]
  );

  const buildCheckoutUrl = useCallback(
    (items: CartItem[], overrideTotalBase?: number) => {
      if (BRAND.checkout === "store") {
        return BRAND.storeBaseUrl;
      }
      const rawTotal = items.reduce(
        (sum, item) => sum + item.unitPriceBase * item.qty,
        0
      );
      const finalTotal = overrideTotalBase ?? rawTotal;
      const lines = items.map(
        (item) =>
          `• ${item.title} (${item.colourName}, Size ${item.size}) × ${item.qty} — ${formatPrice(
            item.unitPriceBase * item.qty
          )}`
      );
      const message = [
        `Hello ${BRAND.name}, I'd like to place an order:`,
        "",
        ...lines,
        ...(promoCode ? [`Promo Code: ${promoCode}`] : []),
        "",
        `Total: ${formatPrice(finalTotal)}`,
      ].join("\n");
      return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
    },
    [formatPrice, promoCode]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      subtotalBase,
      discountBase,
      promoCode,
      discountRate,
      applyPromoCode,
      removePromoCode,
      expressItem,
      setExpressBuyItem,
      clearExpressItem,
      currency,
      setCurrency,
      isCartOpen,
      openCart: () => {
        setIsWishlistOpen(false);
        setIsCartOpen(true);
      },
      closeCart: () => setIsCartOpen(false),
      wishlist,
      wishlistCount: wishlist.length,
      isWishlistOpen,
      openWishlist: () => {
        setIsCartOpen(false);
        setIsWishlistOpen(true);
      },
      closeWishlist: () => setIsWishlistOpen(false),
      toggleWishlist,
      isWishlisted,
      orders,
      saveOrder,
      findOrder,
      requestRestock,
      hasRequestedRestock,
      addBundleToCart,
      toast,
      dismissToast: () => setToast(null),
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      formatPrice,
      buildCheckoutUrl,
    }),
    [
      cart,
      cartCount,
      subtotalBase,
      discountBase,
      promoCode,
      discountRate,
      applyPromoCode,
      removePromoCode,
      expressItem,
      setExpressBuyItem,
      clearExpressItem,
      currency,
      setCurrency,
      isCartOpen,
      wishlist,
      isWishlistOpen,
      toggleWishlist,
      isWishlisted,
      orders,
      saveOrder,
      findOrder,
      requestRestock,
      hasRequestedRestock,
      addBundleToCart,
      toast,
      addToCart,
      updateQty,
      removeItem,
      clearCart,
      formatPrice,
      buildCheckoutUrl,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
