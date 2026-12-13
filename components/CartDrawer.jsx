"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Img from "./Img";
import { CloseIcon, MinusIcon, PlusIcon } from "./Icons";
import { useStore } from "@/context/StoreContext";
import { FREE_SHIPPING_THRESHOLD, formatEGP, num } from "@/lib/format";

const EASE = [0.22, 1, 0.36, 1];

export default function CartDrawer() {
  const { cartOpen, closeCart, lines, count, subtotal, setQty, removeLine, goToCollection } =
    useStore();
  const [checkoutNote, setCheckoutNote] = useState(false);

  /* Escape to close + lock page scroll */
  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e) => e.key === "Escape" && closeCart();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [cartOpen, closeCart]);

  useEffect(() => {
    if (!cartOpen) setCheckoutNote(false);
  }, [cartOpen]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-ink/45"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeCart}
          />

          {/* Panel – slides in from the physical left (the cart icon's side in RTL) */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="حقيبة التسوق"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            className="absolute bottom-0 left-0 top-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-6">
              <h2 className="text-lg font-medium">
                حقيبة التسوق
                <span className="ms-2 text-sm font-light text-taupe">({num(count)})</span>
              </h2>
              <button onClick={closeCart} aria-label="إغلاق" className="-me-2 p-2">
                <CloseIcon />
              </button>
            </div>

            {lines.length === 0 ? (
              /* Empty state */
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="text-lg font-light">حقيبتك فارغة</p>
                <p className="mt-2 text-sm font-light text-taupe">
                  ابدئي باختيار قطعك المفضّلة من المجموعة.
                </p>
                <button
                  onClick={() => {
                    closeCart();
                    goToCollection("all");
                  }}
                  className="mt-8 h-12 bg-ink px-10 text-sm font-medium text-white transition-colors hover:bg-ink/85"
                >
                  تابعي التسوق
                </button>
              </div>
            ) : (
              <>
                {/* Free shipping progress */}
                <div className="shrink-0 border-b border-line bg-cream px-6 py-4">
                  <p className="text-sm font-light">
                    {remaining > 0 ? (
                      <>
                        أضيفي <span className="font-medium">{formatEGP(remaining)}</span> للحصول على
                        شحن مجاني
                      </>
                    ) : (
                      <span className="font-medium">مبروك! طلبك مؤهّل للشحن المجاني</span>
                    )}
                  </p>
                  <div className="mt-3 h-px w-full bg-line">
                    <motion.div
                      className="h-px bg-ink"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  </div>
                </div>

                {/* Lines */}
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.key}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 py-5"
                      >
                        <div className="relative h-28 w-24 shrink-0 overflow-hidden bg-cream">
                          <Img src={l.color.image} alt={l.product.name} sizes="96px" />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="text-[15px] font-medium leading-6">{l.product.name}</h3>
                            <span className="shrink-0 text-sm font-light">
                              {formatEGP(l.lineTotal)}
                            </span>
                          </div>
                          <p className="mt-1 text-xs font-light text-taupe">
                            {l.color.name} · {l.size}
                          </p>
                          <p className="mt-0.5 text-xs font-light text-taupe">
                            {formatEGP(l.product.price)} للقطعة
                          </p>

                          <div className="mt-auto flex items-center justify-between pt-3">
                            {/* Quantity stepper */}
                            <div className="flex h-9 items-center border border-line">
                              <button
                                onClick={() => setQty(l.key, l.qty - 1)}
                                disabled={l.qty <= 1}
                                aria-label="تقليل الكمية"
                                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-cream disabled:opacity-30"
                              >
                                <MinusIcon />
                              </button>
                              <span className="w-8 text-center text-sm" aria-live="polite">
                                {num(l.qty)}
                              </span>
                              <button
                                onClick={() => setQty(l.key, l.qty + 1)}
                                disabled={l.qty >= 10}
                                aria-label="زيادة الكمية"
                                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-cream disabled:opacity-30"
                              >
                                <PlusIcon />
                              </button>
                            </div>

                            <button
                              onClick={() => removeLine(l.key)}
                              className="text-xs font-light underline underline-offset-4 text-ink/60 hover:text-ink"
                            >
                              إزالة
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                {/* Summary */}
                <div className="shrink-0 border-t border-line bg-white px-6 py-6">
                  <dl className="space-y-2 text-sm">
                    <div className="flex justify-between font-light">
                      <dt className="text-ink/70">المجموع الفرعي</dt>
                      <dd>{formatEGP(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between font-light">
                      <dt className="text-ink/70">الشحن</dt>
                      <dd>{remaining === 0 ? "مجاني" : "يُحتسب عند الدفع"}</dd>
                    </div>
                    <div className="flex justify-between border-t border-line pt-4 text-base font-medium">
                      <dt>الإجمالي</dt>
                      <dd>{formatEGP(subtotal)}</dd>
                    </div>
                  </dl>

                  {/* TODO: wire this button to your real checkout route / payment provider. */}
                  <button
                    onClick={() => setCheckoutNote(true)}
                    className="mt-5 h-14 w-full bg-ink text-[15px] font-medium text-white transition-colors hover:bg-ink/85"
                  >
                    إتمام الطلب
                  </button>

                  <AnimatePresence>
                    {checkoutNote && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden pt-3 text-center text-xs font-light text-taupe"
                      >
                        صفحة الدفع غير مفعّلة في النسخة التجريبية.
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <button
                    onClick={closeCart}
                    className="mt-3 w-full py-2 text-sm font-light underline underline-offset-4"
                  >
                    تابعي التسوق
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
