"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * Fill-parent image with a graceful, on-brand fallback tile
 * in case a placeholder photo ever fails to load.
 * The parent must be `relative` and have a defined size / aspect ratio.
 */
export default function Img({ src, alt, sizes, priority = false, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#F1EFEA]"
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-xs tracking-brand text-taupe">TIRAZ</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
