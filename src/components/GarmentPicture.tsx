"use client";

import React from "react";

interface GarmentPictureProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function GarmentPicture({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: GarmentPictureProps) {
  return (
    <picture className={className}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        decoding="async"
        loading={priority ? "eager" : "lazy"}
        className={imgClassName}
      />
    </picture>
  );
}
