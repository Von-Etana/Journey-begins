"use client";

import React from "react";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Custom minimalist architectural hanger + JOURNEY BEGINS wordmark.
 * Crisp vector SVG at any display density.
 */
export function BrandLogo({ className = "", compact = false }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label="Journey Begins"
    >
      <svg
        viewBox="0 0 180 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={compact ? "h-9 w-auto" : "h-[clamp(44px,7.2vh,68px)] w-auto"}
        aria-hidden="true"
      >
        {/* Minimalist steel hook */}
        <path
          d="M90 19C90 13.5 94.5 9 99 10.5C102.5 11.7 103 16 100 18.2L90 24.5"
          stroke="#111111"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Architectural hanger shoulders */}
        <path
          d="M90 24.5L36 44.5C32.5 45.8 33.4 49 37 49H143C146.6 49 147.5 45.8 144 44.5L90 24.5Z"
          fill="#111111"
        />
        {/* Precision accent rivet */}
        <circle cx="90" cy="34.5" r="2.1" fill="#EDEDEA" />
        {/* Wordmark */}
        <text
          x="90"
          y="64"
          textAnchor="middle"
          fill="#111111"
          style={{
            fontFamily: "var(--font-archivo), Helvetica Neue, Arial, sans-serif",
            fontWeight: 800,
            fontSize: "13.5px",
            letterSpacing: "0.24em",
          }}
        >
          JOURNEY BEGINS
        </text>
      </svg>
    </span>
  );
}
