"use client";

import { motion } from "framer-motion";
import Img from "./Img";
import { CATEGORIES } from "@/lib/products";
import { useStore } from "@/context/StoreContext";

/**
 * SKIMS-style category rail:
 * horizontally scrollable with snap on mobile / tablet,
 * a crisp 6-column editorial grid on large screens.
 */
export default function CategoryGrid() {
  const { goToCollection } = useStore();

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-24" aria-labelledby="cat-title">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="label mb-2 text-taupe">Shop by category</p>
          <h2 id="cat-title" className="text-2xl font-light sm:text-3xl">
            تسوّقي حسب الفئة
          </h2>
        </div>
      </div>

      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:px-0">
        {CATEGORIES.map((cat, i) => (
          <motion.li
            key={cat.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="w-[44%] shrink-0 snap-start sm:w-[28%] lg:w-auto"
          >
            <motion.button
              onClick={() => goToCollection(cat.key)}
              className="group block w-full text-center"
              initial="rest"
              whileHover="hover"
              whileFocus="hover"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-cream">
                <motion.div
                  className="absolute inset-0"
                  variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Img
                    src={cat.image}
                    alt={cat.title}
                    sizes="(min-width: 1024px) 16vw, 44vw"
                  />
                </motion.div>
              </div>
              <span className="mt-4 block text-[15px] font-medium">{cat.title}</span>
              <span className="label mt-1 block text-taupe">{cat.en}</span>
            </motion.button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
