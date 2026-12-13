"use client";

import { motion } from "framer-motion";
import Img from "./Img";
import { HERO_IMAGE } from "@/lib/products";
import { useStore } from "@/context/StoreContext";

export default function Hero() {
  const { goToCollection } = useStore();

  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1440px] items-stretch lg:grid-cols-2">
        {/* Copy */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="label mb-6 text-taupe"
          >
            Winter Collection 2026
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl font-light leading-[1.25] sm:text-6xl xl:text-7xl"
          >
            أناقة هادئة،
            <br />
            لكل يوم.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-md text-[15px] font-light leading-8 text-ink/70"
          >
            قطع أساسية بخامات فاخرة وقصّات مدروسة، صُمّمت لتدوم وتناسب كل إطلالة.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <button
              onClick={() => goToCollection("all")}
              className="h-12 bg-ink px-10 text-sm font-medium text-white transition-colors hover:bg-ink/85"
            >
              تسوّقي الآن
            </button>
            <button
              onClick={() => goToCollection("gifts")}
              className="h-12 border border-ink px-10 text-sm font-medium transition-colors hover:bg-ink hover:text-white"
            >
              دليل الهدايا
            </button>
          </motion.div>
        </div>

        {/* Image */}
        <div className="relative min-h-[420px] lg:min-h-[640px]">
          <Img
            src={HERO_IMAGE}
            alt="مجموعة الشتاء من طراز"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
