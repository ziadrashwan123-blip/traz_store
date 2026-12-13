"use client";

import { forwardRef, useState } from "react";
import { motion } from "framer-motion";
import Img from "./Img";
import { HeartIcon } from "./Icons";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1];

/* forwardRef is required so AnimatePresence (popLayout) can measure the card. */
const ProductCard = forwardRef(function ProductCard({ product }, ref) {
  const { openQuickView, toggleWishlist, wishlist } = useStore();
  const [hovered, setHovered] = useState(false);
  const [previewColorId, setPreviewColorId] = useState(null);

  const wished = wishlist.includes(product.id);
  const previewColor = product.colors.find((c) => c.id === previewColorId);

  /* A hovered swatch wins; otherwise hovering the card reveals the second angle. */
  const mainSrc = previewColor ? previewColor.image : product.image;
  const showSecondary = hovered && !previewColor;

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.5, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => {
        setHovered(false);
        setPreviewColorId(null);
      }}
      className="group"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-cream">
        {/* Whole image area opens the quick view */}
        <button
          onClick={() => openQuickView(product)}
          className="absolute inset-0 z-0 block"
          aria-label={`نظرة سريعة: ${product.name}`}
        >
          <motion.div
            className="absolute inset-0"
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <Img
              src={mainSrc}
              alt={product.name}
              sizes="(min-width: 1024px) 25vw, 50vw"
            />
            {/* Secondary angle */}
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: showSecondary ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Img
                src={product.hoverImage}
                alt=""
                sizes="(min-width: 1024px) 25vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </button>

        {/* Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute start-3 top-3 z-10 bg-white px-2.5 py-1 text-[11px] font-medium">
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wished}
          aria-label={wished ? "إزالة من قائمة الأمنيات" : "إضافة إلى قائمة الأمنيات"}
          className="absolute end-2 top-2 z-10 p-2 text-ink transition-transform hover:scale-110"
        >
          <HeartIcon width={20} height={20} filled={wished} />
        </button>

        {/* Quick view bar slides up on hover */}
        <motion.button
          onClick={() => openQuickView(product)}
          initial={false}
          animate={{ y: hovered ? 0 : "100%" }}
          transition={{ duration: 0.45, ease: EASE }}
          className="absolute inset-x-0 bottom-0 z-10 hidden h-12 items-center justify-center bg-white/95 text-sm font-medium backdrop-blur-sm md:flex"
        >
          نظرة سريعة
        </motion.button>
      </div>

      {/* Info */}
      <div className="mt-4 text-center">
        <h3 className="text-[15px] font-medium">{product.name}</h3>
        <p className="label mt-1 text-taupe">{product.en}</p>
        <p className="mt-2 text-[15px] font-light">{formatEGP(product.price)}</p>

        {/* Colour swatches – hover (or tap) previews the colourway */}
        <ul className="mt-3 flex items-center justify-center gap-2" aria-label="الألوان المتاحة">
          {product.colors.map((c) => (
            <li key={c.id}>
              <button
                onMouseEnter={() => setPreviewColorId(c.id)}
                onFocus={() => setPreviewColorId(c.id)}
                onClick={() => setPreviewColorId(c.id)}
                aria-label={c.name}
                title={c.name}
                className={`h-4 w-4 rounded-full border transition-all ${
                  previewColorId === c.id
                    ? "border-ink ring-1 ring-ink ring-offset-2"
                    : "border-line"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
});

export default ProductCard;
