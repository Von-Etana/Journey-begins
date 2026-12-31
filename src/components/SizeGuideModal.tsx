"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProductCategory } from "@/config/products";

interface SizeGuideModalProps {
  open: boolean;
  category: ProductCategory;
  onClose: () => void;
}

const ADULT_SET_ROWS = [
  { size: "S", chestCm: "112", topLenCm: "66", waistCm: "76", inseamCm: "78" },
  { size: "M", chestCm: "118", topLenCm: "69", waistCm: "81", inseamCm: "80" },
  { size: "L", chestCm: "124", topLenCm: "72", waistCm: "86", inseamCm: "81" },
  { size: "XL", chestCm: "130", topLenCm: "75", waistCm: "92", inseamCm: "82" },
];

const KIDS_ROWS = [
  { size: "2Y", age: "2–3 yrs", heightCm: "92–98", chestCm: "64" },
  { size: "4Y", age: "4–5 yrs", heightCm: "104–110", chestCm: "68" },
  { size: "6Y", age: "6–7 yrs", heightCm: "116–122", chestCm: "72" },
  { size: "8Y", age: "8–9 yrs", heightCm: "128–134", chestCm: "76" },
  { size: "10Y", age: "10–11 yrs", heightCm: "140–146", chestCm: "80" },
];

function convertVal(cmStr: string, unit: "cm" | "in") {
  if (unit === "cm") return `${cmStr} cm`;
  const inches = Number(cmStr) / 2.54;
  return `${inches.toFixed(1)}"`;
}

export function SizeGuideModal({
  open,
  category,
  onClose,
}: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-black/15 bg-[#FBFBF8] p-7 text-[#111111] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.35)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-ui-micro text-[10px] text-[#8A8A87]">
                  ATELIER FIT REFERENCE
                </p>
                <h2
                  id="size-guide-title"
                  className="font-title-expanded mt-1 text-xl tracking-wide"
                >
                  SIZE GUIDE
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="font-ui-micro min-h-[36px] cursor-pointer text-[#111111]/70 hover:text-[#111111]"
              >
                CLOSE ✕
              </button>
            </div>

            {/* Fit Scale Bar */}
            <div className="mt-5 border border-black/10 bg-[#EDEDEA]/70 p-4">
              <div className="flex justify-between font-mono text-[10px] text-[#8A8A87]">
                <span>FITTED</span>
                <span>RELAXED</span>
                <span className="font-bold text-[#111111]">
                  BOXY / OVERSIZED
                </span>
              </div>
              <div className="relative mt-2 h-1.5 w-full bg-black/15">
                <div
                  className="absolute top-0 h-full bg-[#111111]"
                  style={{
                    left: category === "kids" ? "42%" : "64%",
                    width: "32%",
                  }}
                />
                <span
                  className="absolute -top-1 h-3.5 w-3.5 rounded-full border-2 border-[#111111] bg-[#FFFFFF]"
                  style={{
                    left: category === "kids" ? "58%" : "78%",
                  }}
                />
              </div>
              <p className="mt-2.5 text-[11px] text-[#1D1D1F]/75">
                {category === "kids"
                  ? "Relaxed everyday fit designed with extra comfort room for growing kids."
                  : "Cut with generous dropped shoulders and wide-leg drape. Take your true size for the studio look, or size down one for a closer silhouette."}
              </p>
            </div>

            {/* Unit toggle */}
            <div className="mt-5 flex items-center justify-between">
              <span className="font-ui-micro text-[10px] text-[#8A8A87]">
                {category === "kids"
                  ? "KIDS TWO-PIECE MEASUREMENTS"
                  : "TWO-PIECE SET MEASUREMENTS"}
              </span>
              {category !== "kids" && (
                <div className="inline-flex border border-black/15 bg-white p-0.5">
                  {(["cm", "in"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setUnit(u)}
                      className={`font-ui-micro cursor-pointer px-2.5 py-1 text-[10px] ${
                        unit === u
                          ? "bg-[#111111] text-[#FFFFFF]"
                          : "text-[#111111]/65"
                      }`}
                    >
                      {u.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Table */}
            <div className="mt-3 overflow-x-auto border border-black/10 bg-white">
              {category === "kids" ? (
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-black/10 bg-[#F4F4F0]">
                    <tr className="font-ui-micro text-[10px] text-[#8A8A87]">
                      <th className="px-3.5 py-2.5">SIZE</th>
                      <th className="px-3.5 py-2.5">AGE</th>
                      <th className="px-3.5 py-2.5">HEIGHT (CM)</th>
                      <th className="px-3.5 py-2.5">CHEST (CM)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8">
                    {KIDS_ROWS.map((r) => (
                      <tr key={r.size}>
                        <td className="px-3.5 py-2 font-semibold">{r.size}</td>
                        <td className="px-3.5 py-2">{r.age}</td>
                        <td className="px-3.5 py-2">{r.heightCm} cm</td>
                        <td className="px-3.5 py-2">{r.chestCm} cm</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-black/10 bg-[#F4F4F0]">
                    <tr className="font-ui-micro text-[10px] text-[#8A8A87]">
                      <th className="px-3 py-2.5">SIZE</th>
                      <th className="px-3 py-2.5">CHEST</th>
                      <th className="px-3 py-2.5">TOP LEN</th>
                      <th className="px-3 py-2.5">WAIST</th>
                      <th className="px-3 py-2.5">INSEAM</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/8">
                    {ADULT_SET_ROWS.map((r) => (
                      <tr key={r.size}>
                        <td className="px-3 py-2 font-semibold">{r.size}</td>
                        <td className="px-3 py-2">
                          {convertVal(r.chestCm, unit)}
                        </td>
                        <td className="px-3 py-2">
                          {convertVal(r.topLenCm, unit)}
                        </td>
                        <td className="px-3 py-2">
                          {convertVal(r.waistCm, unit)}
                        </td>
                        <td className="px-3 py-2">
                          {convertVal(r.inseamCm, unit)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
