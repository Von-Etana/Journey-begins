"use client";

import React from "react";
import { BRAND } from "@/config/brand";

const REPEATS = Array.from({ length: 8 });

export function Ticker() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex h-[28px] items-center overflow-hidden border-t border-white/10 select-none"
      style={{ backgroundColor: BRAND.accent }}
      aria-hidden="true"
    >
      <div className="ticker-track">
        <div className="flex shrink-0 items-center">
          {REPEATS.map((_, i) => (
            <span
              key={`a-${i}`}
              className="font-ui-micro whitespace-nowrap px-3 text-[#EDEDEA]"
            >
              {BRAND.tickerText}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 items-center">
          {REPEATS.map((_, i) => (
            <span
              key={`b-${i}`}
              className="font-ui-micro whitespace-nowrap px-3 text-[#EDEDEA]"
            >
              {BRAND.tickerText}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
