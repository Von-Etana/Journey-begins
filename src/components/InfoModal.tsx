"use client";

import React, { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BRAND } from "@/config/brand";

interface InfoModalProps {
  mode: "about" | "contact" | null;
  onClose: () => void;
}

export function InfoModal({ mode, onClose }: InfoModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!mode) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, onClose]);

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          key="info-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#ededea]/70 p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-black/10 bg-[#f6f6f3]/95 p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.2)]"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="font-ui-micro absolute top-6 right-6 min-h-[44px] min-w-[44px] cursor-pointer text-right text-[#111111]/70 transition-opacity hover:opacity-100"
            >
              CLOSE ✕
            </button>

            <h2
              id="info-modal-title"
              className="font-title-expanded mb-5 text-lg tracking-wide text-[#111111]"
            >
              {mode === "about" ? `ABOUT ${BRAND.name}` : "CONTACT"}
            </h2>

            <p className="mb-6 text-sm leading-relaxed text-[#1d1d1f]/85">
              {BRAND.about}
            </p>

            <div className="space-y-3 border-t border-black/10 pt-5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-ui-micro text-[#8a8a87]">INSTAGRAM</span>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-65"
                >
                  {BRAND.instagram}
                </a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-ui-micro text-[#8a8a87]">EMAIL</span>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="font-medium text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-65"
                >
                  {BRAND.email}
                </a>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-ui-micro text-[#8a8a87]">WHATSAPP</span>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111111] underline underline-offset-4 transition-opacity hover:opacity-65"
                >
                  Message Concierge ↗
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
