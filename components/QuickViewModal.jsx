"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import { ChevronDownIcon, CloseIcon, HeartIcon } from "./Icons";
import { useStore } from "@/context/StoreContext";
import { formatEGP } from "@/lib/format";
import { ONE_SIZE, SIZE_GUIDE } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1];

function QuickViewContent({ product, onClose }) {
  const { addToCart, openCart, toggleWishlist, wishlist } = useStore();

  const [colorId, setColorId] = useState(product.colors[0].id);
  const [size, setSize] = useState(null);
  const [imgIndex, setImgIndex] = useState(0);
  const [showGuide, setShowGuide] = useState(false);
  const [error, setError] = useState(false);

  const color = product.colors.find((c) => c.id === colorId);
  const gallery = [color.image, product.hoverImage].filter((src, i, arr) => arr.indexOf(src) === i);
  const isOneSize = product.sizes === ONE_SIZE || product.sizes.length === 1;
  const wished = wishlist.includes(product.id);

  const handleAdd = () => {
    const chosen = isOneSize ? product.sizes[0] : size;
    if (!chosen) {
      setError(true);
      return;
    }
    addToCart({ productId: product.id, colorId, size: chosen, qty: 1 });
    onClose();
    openCart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-ink/45"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />

      {/* Dialog */}
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="relative grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-white md:grid-cols-2"
      >
        <button
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute end-3 top-3 z-20 bg-white/90 p-2 transition-colors hover:bg-white"
        >
          <CloseIcon />
        </button>

        {/* Gallery */}
        <div className="bg-cream md:sticky md:top-0 md:self-start">
          <div className="relative aspect-[4/5] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={gallery[imgIndex] ?? gallery[0]}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Img
                  src={gallery[imgIndex] ?? gallery[0]}
                  alt={product.name}
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2 p-3">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImgIndex(i)}
                  aria-label={`صورة ${i + 1}`}
                  className={`relative h-20 w-16 overflow-hidden border transition-colors ${
                    i === imgIndex ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Img src={src} alt="" sizes="64px" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col p-6 sm:p-10">
          <p className="label text-taupe">{product.en}</p>
          <h2 className="mt-2 text-2xl font-light sm:text-3xl">{product.name}</h2>
          <p className="mt-3 text-lg font-light">{formatEGP(product.price)}</p>

          {/* Colour */}
          <div className="mt-8">
            <p className="mb-3 text-sm">
              <span className="text-taupe">اللون: </span>
              <span className="font-medium">{color.name}</span>
            </p>
            <ul className="flex gap-3">
              {product.colors.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => {
                      setColorId(c.id);
                      setImgIndex(0);
                    }}
                    aria-label={c.name}
                    aria-pressed={c.id === colorId}
                    className={`h-8 w-8 rounded-full border transition-all ${
                      c.id === colorId
                        ? "border-ink ring-1 ring-ink ring-offset-2"
                        : "border-line hover:border-ink"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Size */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm">
                <span className="text-taupe">المقاس: </span>
                <span className="font-medium">{isOneSize ? product.sizes[0] : size ?? "—"}</span>
              </p>
              {!isOneSize && (
                <button
                  onClick={() => setShowGuide((v) => !v)}
                  aria-expanded={showGuide}
                  className="flex items-center gap-1 text-sm underline underline-offset-4"
                >
                  دليل المقاسات
                  <ChevronDownIcon
                    className={`transition-transform duration-300 ${showGuide ? "rotate-180" : ""}`}
                  />
                </button>
              )}
            </div>

            {!isOneSize && (
              <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="المقاس">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    role="radio"
                    aria-checked={size === s}
                    onClick={() => {
                      setSize(s);
                      setError(false);
                    }}
                    className={`h-12 border font-display text-sm transition-colors ${
                      size === s
                        ? "border-ink bg-ink text-white"
                        : "border-line hover:border-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 text-sm text-[#B3261E]"
                  role="alert"
                >
                  من فضلك اختاري المقاس أولاً.
                </motion.p>
              )}
            </AnimatePresence>

            {/* Size guide */}
            <AnimatePresence initial={false}>
              {showGuide && !isOneSize && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 border border-line">
                    <table className="w-full text-center text-sm">
                      <caption className="sr-only">دليل المقاسات بالسنتيمتر</caption>
                      <thead className="bg-cream text-xs text-taupe">
                        <tr>
                          <th className="py-3 font-normal">المقاس</th>
                          <th className="py-3 font-normal">الصدر (سم)</th>
                          <th className="py-3 font-normal">الطول (سم)</th>
                          <th className="py-3 font-normal">الوزن (كجم)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {SIZE_GUIDE.map((row) => (
                          <tr
                            key={row.size}
                            className={`border-t border-line ${
                              size === row.size ? "bg-cream font-medium" : "font-light"
                            }`}
                          >
                            <td className="py-3 font-display">{row.size}</td>
                            <td className="py-3">{row.chest}</td>
                            <td className="py-3">{row.length}</td>
                            <td className="py-3">{row.weight}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <button
              onClick={handleAdd}
              className="h-14 flex-1 bg-ink text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
            >
              أضف إلى السلة
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wished}
              aria-label={wished ? "إزالة من قائمة الأمنيات" : "إضافة إلى قائمة الأمنيات"}
              className="flex h-14 w-14 items-center justify-center border border-line transition-colors hover:border-ink"
            >
              <HeartIcon filled={wished} />
            </button>
          </div>

          {/* Details */}
          <ul className="mt-8 space-y-2 border-t border-line pt-6 text-sm font-light leading-7 text-ink/75">
            {product.details.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="mt-3 h-px w-3 shrink-0 bg-ink/40" aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function QuickViewModal() {
  const { quickView, closeQuickView } = useStore();

  /* Escape to close + lock page scroll while open */
  useEffect(() => {
    if (!quickView) return;
    const onKey = (e) => e.key === "Escape" && closeQuickView();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [quickView, closeQuickView]);

  return (
    <AnimatePresence>
      {quickView && (
        <QuickViewContent key={quickView.id} product={quickView} onClose={closeQuickView} />
      )}
    </AnimatePresence>
  );
}
