"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDownIcon } from "./Icons";
import { SORT_OPTIONS } from "@/lib/products";

export default function SortDropdown({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = SORT_OPTIONS.find((o) => o.key === value) ?? SORT_OPTIONS[0];

  /* Close on outside click / Escape */
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex h-11 items-center gap-3 border border-line px-4 text-sm font-light transition-colors hover:border-ink"
      >
        <span className="text-taupe">ترتيب حسب</span>
        <span className="font-medium">{current.label}</span>
        <ChevronDownIcon
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute end-0 top-full z-30 mt-1 w-64 border border-line bg-white py-1 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)]"
          >
            {SORT_OPTIONS.map((o) => (
              <li key={o.key} role="option" aria-selected={o.key === value}>
                <button
                  onClick={() => {
                    onChange(o.key);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-3 text-start text-sm transition-colors hover:bg-cream ${
                    o.key === value ? "font-medium" : "font-light"
                  }`}
                >
                  {o.label}
                  {o.key === value && <span className="h-1.5 w-1.5 bg-ink" aria-hidden />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
