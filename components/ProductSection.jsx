"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { FILTER_LABELS, FILTER_TABS, PRODUCTS } from "@/lib/products";
import { num } from "@/lib/format";
import ProductCard from "./ProductCard";
import SortDropdown from "./SortDropdown";
import { CloseIcon } from "./Icons";

const normalize = (s) => s.toLowerCase().trim();
export const AVAILABLE_SIZES = ["S", "M", "L", "XL", "XXL"];

// ===== SizeModal - جوه نفس الملف =====
function SizeModal({ isOpen, onClose, selectedSize, onSelectSize }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div dir="rtl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: "easeOut" }} onClick={onClose} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <motion.div role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} initial={{ opacity: 0, y: 28, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: 0.96 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-md border border-neutral-200 bg-white p-7 text-center text-neutral-900 shadow-2xl sm:p-9">
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.35 }} className="text-xs tracking-[0.22em] text-neutral-500 mb-2">طِراز • TRAZ</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.4 }} className="text-2xl font-light tracking-tight mb-2 sm:text-3xl">أهلاً بك، إنت مقاس كام؟</motion.h2>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }} className="text-sm font-light text-neutral-600 mb-7">اختار مقاسك وهنطلعلك القطع المتاحة ليه فوراً</motion.p>
            <div className="grid grid-cols-5 gap-2 mb-7">
              {AVAILABLE_SIZES.map((size, idx) => {
                const active = selectedSize === size;
                return (
                  <motion.button key={size} type="button" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + idx * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }} whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.95 }} onClick={() => onSelectSize(size)} className={`py-3 text-sm font-medium border transition-colors ${active ? "bg-neutral-950 text-white border-neutral-950" : "bg-white text-neutral-900 border-neutral-300 hover:border-neutral-950"}`}>{size}</motion.button>
                );
              })}
            </div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.62, duration: 0.35 }} className="flex flex-col gap-2">
              {selectedSize && (<button type="button" onClick={() => onSelectSize(null)} className="py-1.5 text-xs underline text-neutral-700 hover:text-black">إلغاء المقاس ({selectedSize}) وعرض الكل</button>)}
              <button type="button" onClick={onClose} className="py-2 text-xs font-light text-neutral-500 hover:text-neutral-900 transition-colors">تصفح جميع المقاسات المتاحة</button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ===== ProductSection =====
export default function ProductSection() {
  const { filter, setFilter, query, setQuery, wishlist } = useStore();
  const [sort, setSort] = useState("featured");
  const [selectedSize, setSelectedSizeState] = useState(null);
  const [isSizeModalOpen, setIsSizeModalOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("tiraz_selected_size");
      const skipped = sessionStorage.getItem("tiraz_size_skipped");
      if (saved && AVAILABLE_SIZES.includes(saved)) {
        setSelectedSizeState(saved);
      } else if (!skipped) {
        const timer = setTimeout(() => setIsSizeModalOpen(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  const handleSelectSize = (size) => {
    setSelectedSizeState(size);
    try {
      if (size) {
        localStorage.setItem("tiraz_selected_size", size);
        sessionStorage.removeItem("tiraz_size_skipped");
      } else {
        localStorage.removeItem("tiraz_selected_size");
      }
    } catch {}
    setIsSizeModalOpen(false);
  };

  const handleCloseModal = () => {
    try { sessionStorage.setItem("tiraz_size_skipped", "1"); } catch {}
    setIsSizeModalOpen(false);
  };

  const products = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (filter === "wishlist") return wishlist.includes(p.id);
      if (filter !== "all" && p.category !== filter && !p.collections?.includes(filter)) return false;
      if (selectedSize && Array.isArray(p.sizes) && p.sizes.length > 0) return p.sizes.includes(selectedSize);
      return true;
    });
    if (query.trim()) {
      const q = normalize(query);
      list = list.filter((p) => normalize(`${p.name ?? ""} ${p.en ?? ""}`).includes(q));
    }
    const sorted = [...list];
    switch (sort) {
      case "bestselling": sorted.sort((a, b) => (b.sales ?? 0) - (a.sales ?? 0)); break;
      case "price-asc": sorted.sort((a, b) => (a.price ?? 0) - (b.price ?? 0)); break;
      case "price-desc": sorted.sort((a, b) => (b.price ?? 0) - (a.price ?? 0)); break;
      default: sorted.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    }
    return sorted;
  }, [filter, query, sort, wishlist, selectedSize]);

  const isTab = FILTER_TABS.some((t) => t.key === filter);

  return (
    <section id="catalog" className="scroll-mt-24 border-t border-line bg-white" aria-labelledby="catalog-title">
      <SizeModal isOpen={isSizeModalOpen} onClose={handleCloseModal} selectedSize={selectedSize} onSelectSize={handleSelectSize} />
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label mb-2 text-taupe">The Collection</p>
            <h2 id="catalog-title" className="text-2xl font-light sm:text-3xl">المجموعة<span className="ms-3 text-base text-taupe">({num(products.length)} قطعة)</span></h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-neutral-500">مقاسك:</span>
            {AVAILABLE_SIZES.map((sz) => {
              const active = selectedSize === sz;
              return (<button key={sz} type="button" onClick={() => handleSelectSize(active ? null : sz)} className={`h-8 w-9 text-xs border transition-colors ${active ? "bg-neutral-950 text-white border-neutral-950" : "bg-white text-neutral-800 border-neutral-300 hover:border-neutral-950"}`}>{sz}</button>);
            })}
            <button type="button" onClick={() => setIsSizeModalOpen(true)} className="ms-1 border border-neutral-300 px-3 h-8 text-xs hover:border-neutral-950">تغيير</button>
          </div>
        </div>
        <div className="mb-10 flex flex-col gap-4 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
          <LayoutGroup id="filter-tabs">
            <div role="tablist" aria-label="تصفية المنتجات" className="no-scrollbar -mx-4 flex gap-8 overflow-x-auto px-4 md:mx-0 md:px-0">
              {FILTER_TABS.map((tab) => {
                const active = filter === tab.key;
                return (<button key={tab.key} role="tab" aria-selected={active} onClick={() => setFilter(tab.key)} className={`relative shrink-0 py-2 text-[15px] transition-colors ${active ? "font-medium text-ink" : "font-light text-ink/55 hover:text-ink"}`}>{tab.label}{active && (<motion.span layoutId="tab-underline" className="absolute inset-x-0 -bottom-px h-px bg-ink" />)}</button>);
              })}
            </div>
          </LayoutGroup>
          <SortDropdown value={sort} onChange={setSort} />
        </div>
        {(!isTab || query.trim() || selectedSize) && (
          <div className="mb-8 flex flex-wrap items-center gap-2">
            {selectedSize && (<button type="button" onClick={() => handleSelectSize(null)} className="flex items-center gap-2 border border-ink px-3 py-1.5 text-xs">المقاس: {selectedSize}<CloseIcon width={12} height={12} /></button>)}
            {!isTab && (<button type="button" onClick={() => setFilter("all")} className="flex items-center gap-2 border border-ink px-3 py-1.5 text-xs">{FILTER_LABELS[filter] ?? filter}<CloseIcon width={12} height={12} /></button>)}
            {query.trim() && (<button type="button" onClick={() => setQuery("")} className="flex items-center gap-2 border border-ink px-3 py-1.5 text-xs">بحث: {query}<CloseIcon width={12} height={12} /></button>)}
          </div>
        )}
        {products.length > 0 ? (
          <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
            <AnimatePresence mode="popLayout">{products.map((p) => (<ProductCard key={p.id} product={p} />))}</AnimatePresence>
          </motion.div>
        ) : (
          <div className="flex flex-col items-center py-24 text-center">
            <p className="text-lg font-light">لا توجد قطع مطابقة حالياً</p>
            <p className="mt-2 text-sm font-light text-taupe">جرّب تغيير المقاس أو التصفية أو كلمة البحث.</p>
            <button type="button" onClick={() => { setFilter("all"); setQuery(""); handleSelectSize(null); }} className="mt-8 h-12 border border-ink px-8 text-sm font-medium transition-colors hover:bg-ink hover:text-white">عرض كل المنتجات</button>
          </div>
        )}
      </div>
    </section>
  );
}