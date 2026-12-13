"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import { getProduct } from "@/lib/products";

const StoreContext = createContext(null);

const CART_KEY = "tiraz:cart:v1";
const WISHLIST_KEY = "tiraz:wishlist:v1";
const MAX_QTY = 10;

/* ---------------- Cart reducer ---------------- */
function cartReducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const exists = state.find((i) => i.key === action.item.key);
      if (exists) {
        return state.map((i) =>
          i.key === action.item.key
            ? { ...i, qty: Math.min(MAX_QTY, i.qty + action.item.qty) }
            : i
        );
      }
      return [...state, action.item];
    }
    case "setQty":
      return state.map((i) =>
        i.key === action.key
          ? { ...i, qty: Math.max(1, Math.min(MAX_QTY, action.qty)) }
          : i
      );
    case "remove":
      return state.filter((i) => i.key !== action.key);
    default:
      return state;
  }
}

/* ---------------- Safe storage helpers ---------------- */
const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable – ignore */
  }
};

export function StoreProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [wishlist, setWishlist] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);

  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  /* Hydrate persisted state on the client only. */
  useEffect(() => {
    dispatch({ type: "hydrate", items: read(CART_KEY, []) });
    setWishlist(read(WISHLIST_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) write(CART_KEY, items);
  }, [items, hydrated]);

  useEffect(() => {
    if (hydrated) write(WISHLIST_KEY, wishlist);
  }, [wishlist, hydrated]);

  /* Cart lines enriched with product + colour data. */
  const lines = useMemo(
    () =>
      items
        .map((item) => {
          const product = getProduct(item.productId);
          if (!product) return null;
          const color =
            product.colors.find((c) => c.id === item.colorId) ?? product.colors[0];
          return { ...item, product, color, lineTotal: product.price * item.qty };
        })
        .filter(Boolean),
    [items]
  );

  const count = useMemo(() => lines.reduce((n, l) => n + l.qty, 0), [lines]);
  const subtotal = useMemo(() => lines.reduce((n, l) => n + l.lineTotal, 0), [lines]);

  /* Actions */
  const addToCart = useCallback(({ productId, colorId, size, qty = 1 }) => {
    dispatch({
      type: "add",
      item: { key: `${productId}__${colorId}__${size}`, productId, colorId, size, qty },
    });
  }, []);
  const setQty = useCallback((key, qty) => dispatch({ type: "setQty", key, qty }), []);
  const removeLine = useCallback((key) => dispatch({ type: "remove", key }), []);

  const toggleWishlist = useCallback((id) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }, []);

  const openQuickView = useCallback((product) => setQuickView(product), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);
  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  /** Apply a filter/collection and glide to the catalog section. */
  const goToCollection = useCallback((key) => {
    setFilter(key);
    setQuery("");
    requestAnimationFrame(() => {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
  }, []);

  const value = {
    lines,
    count,
    subtotal,
    addToCart,
    setQty,
    removeLine,
    wishlist,
    toggleWishlist,
    cartOpen,
    openCart,
    closeCart,
    quickView,
    openQuickView,
    closeQuickView,
    filter,
    setFilter,
    query,
    setQuery,
    goToCollection,
    hydrated,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
