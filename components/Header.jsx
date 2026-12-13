"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import {
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./Icons";
import { num } from "@/lib/format";

const NAV = [
  { label: "دليل الهدايا", key: "gifts" },
  { label: "الأكثر مبيعاً", key: "bestsellers" },
  { label: "تيشيرتات", key: "tshirts" },
  { label: "هوديز", key: "hoodies" },
  { label: "إكسسوارات", key: "accessories" },
];

function Wordmark() {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="طراز — الصفحة الرئيسية">
      <span className="text-[22px] font-semibold leading-none">طراز</span>
      <span className="h-4 w-px bg-ink/30" aria-hidden />
      <span className="font-display text-[13px] font-medium leading-none tracking-brand">
        TIRAZ
      </span>
    </a>
  );
}

function SearchField({ className = "" }) {
  const { query, setQuery } = useStore();

  const submit = (e) => {
    e.preventDefault();
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <form onSubmit={submit} role="search" className={`relative ${className}`}>
      <SearchIcon
        width={18}
        height={18}
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-taupe"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="ابحثي عن قطعة…"
        aria-label="بحث"
        className="h-10 w-full border border-line bg-cream ps-10 pe-3 text-sm font-light placeholder:text-taupe focus:border-ink focus:bg-white focus:outline-none"
      />
    </form>
  );
}

export default function Header() {
  const { count, wishlist, openCart, goToCollection } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (key) => {
    setMenuOpen(false);
    goToCollection(key);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 sm:px-8">
        {/* Mobile menu toggle */}
        <button
          className="-ms-2 p-2 lg:hidden"
          aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <Wordmark />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="التصنيفات">
          {NAV.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.key)}
              className="group relative py-1 text-[14px] font-light text-ink/80 transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </nav>

        <div className="flex-1" />

        <SearchField className="hidden w-64 md:block xl:w-80" />

        {/* Utility icons */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            onClick={() => go("wishlist")}
            className="relative p-2"
            aria-label={`قائمة الأمنيات (${num(wishlist.length)})`}
          >
            <HeartIcon />
            {wishlist.length > 0 && (
              <span className="absolute -end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-ink px-1 text-[10px] leading-none text-white">
                {num(wishlist.length)}
              </span>
            )}
          </button>
          <button className="hidden p-2 sm:block" aria-label="حسابي">
            <UserIcon />
          </button>
          <button
            onClick={openCart}
            className="relative p-2"
            aria-label={`حقيبة التسوق (${num(count)})`}
          >
            <BagIcon />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="absolute -end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center bg-ink px-1 text-[10px] leading-none text-white"
                >
                  {num(count)}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-3 md:hidden">
        <SearchField />
      </div>

      {/* Mobile nav panel */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
            aria-label="القائمة"
          >
            <ul className="px-4 py-2">
              {NAV.map((item) => (
                <li key={item.key} className="border-b border-line last:border-0">
                  <button
                    onClick={() => go(item.key)}
                    className="w-full py-4 text-start text-[15px] font-light"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
