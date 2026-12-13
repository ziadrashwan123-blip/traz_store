"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";

const SHOP = [
  { label: "دليل الهدايا", key: "gifts" },
  { label: "الأكثر مبيعاً", key: "bestsellers" },
  { label: "تيشيرتات", key: "tshirts" },
  { label: "هوديز", key: "hoodies" },
  { label: "إكسسوارات", key: "accessories" },
];

const HELP = ["الشحن والتوصيل", "الاستبدال والاسترجاع", "دليل المقاسات", "تواصلي معنا"];

export default function Footer() {
  const { goToCollection } = useStore();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // TODO: send to your newsletter provider.
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-[22px] font-semibold leading-none">طراز</span>
            <span className="h-4 w-px bg-ink/30" aria-hidden />
            <span className="font-display text-[13px] font-medium tracking-brand">TIRAZ</span>
          </div>
          <p className="mt-5 max-w-xs text-sm font-light leading-7 text-ink/70">
            أزياء مصرية بتصميم هادئ وخامات فاخرة، لإطلالات بسيطة تدوم.
          </p>
        </div>

        <div>
          <h3 className="label mb-5">تسوّقي</h3>
          <ul className="space-y-3 text-sm font-light">
            {SHOP.map((l) => (
              <li key={l.key}>
                <button
                  onClick={() => goToCollection(l.key)}
                  className="transition-colors hover:text-taupe"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label mb-5">خدمة العملاء</h3>
          <ul className="space-y-3 text-sm font-light">
            {HELP.map((l) => (
              <li key={l}>
                <a href="#top" className="transition-colors hover:text-taupe">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="label mb-5">النشرة البريدية</h3>
          <p className="mb-4 text-sm font-light text-ink/70">
            اشتركي لتصلك أحدث المجموعات وعروضنا الحصرية.
          </p>
          {done ? (
            <p className="text-sm font-medium">شكراً لاشتراكك!</p>
          ) : (
            <form onSubmit={subscribe} className="flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                aria-label="البريد الإلكتروني"
                className="h-12 min-w-0 flex-1 border border-line bg-white px-4 text-sm font-light placeholder:text-taupe focus:border-ink focus:outline-none"
              />
              <button className="h-12 bg-ink px-6 text-sm font-medium text-white transition-colors hover:bg-ink/85">
                اشتراك
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-6 text-xs font-light text-taupe sm:flex-row sm:px-8">
          <span>© 2026 طراز — جميع الحقوق محفوظة</span>
          <span className="label">TIRAZ · Cairo, Egypt</span>
        </div>
      </div>
    </footer>
  );
}
