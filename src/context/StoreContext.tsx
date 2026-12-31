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
}

export interface CartToastData {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

export const FREE_SHIPPING_THRESHOLD_BASE = 500000; // ₦500,000
export const STANDARD_SHIPPING_BASE = 18000;
export const EXPRESS_SHIPPING_BASE = 35000;

const VALID_PROMOS: Record<string, number> = {
  JOURNEY10: 0.1,
  DROP01: 0.1,
  ATELIER15: 0.15,
};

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
  const [currency, setCurrencyState] = useState<CurrencyCode>(BRAND.currency);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState<CartToastData | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate cart, express item, and currency safely from storage
  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      // ignore storage errors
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
      // ignore storage errors
    }

    try {
      const savedCurrency = window.localStorage.getItem(
        CURRENCY_STORAGE_KEY
      ) as CurrencyCode | null;
      if (savedCurrency && savedCurrency in BRAND.currencies) {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // ignore storage errors
    }

    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart, hydrated]);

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
      // ignore storage errors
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
        window.sessionStorage.setItem(EXPRESS_STORAGE_KEY, JSON.stringify(item));
      } catch {
        // ignore storage errors
      }
    },
    []
  );

  const clearExpressItem = useCallback(() => {
    setExpressItem(null);
    try {
      window.sessionStorage.removeItem(EXPRESS_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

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
      openCart: () => setIsCartOpen(true),
      closeCart: () => setIsCartOpen(false),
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
