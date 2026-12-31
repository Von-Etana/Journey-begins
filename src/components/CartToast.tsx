"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { GarmentPicture } from "@/components/GarmentPicture";

export function CartToast() {
  const { toast, dismissToast, openCart } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 360, damping: 28 }}
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-[42px] z-[55] flex w-[calc(100vw-32px)] max-w-sm items-center gap-3.5 border border-black/15 bg-[#111111] p-3.5 text-white shadow-[0_20px_48px_rgba(0,0,0,0.35)] sm:right-6"
        >
          <div className="h-14 w-12 shrink-0 overflow-hidden bg-[#F4F4F0]">
            <GarmentPicture
              src={toast.image}
              alt={toast.title}
              priority
              className="block h-full w-full"
              imgClassName="h-full w-full object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-ui-micro flex items-center gap-1.5 text-[10px] text-[#EDEDEA]">
              <Check className="h-3 w-3" /> ADDED TO BAG
            </p>
            <p className="font-title-condensed mt-0.5 truncate text-sm tracking-wide text-white">
              {toast.title}
            </p>
            <p className="font-ui-micro text-[9px] text-white/55">
              {toast.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="cursor-pointer p-0.5 text-white/45 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                dismissToast();
                openCart();
              }}
              className="font-ui-micro inline-flex cursor-pointer items-center gap-1 bg-[#FFFFFF] px-2.5 py-1 text-[9px] font-bold text-[#111111] transition-opacity hover:opacity-85"
            >
              <ShoppingBag className="h-2.5 w-2.5" /> VIEW BAG
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
