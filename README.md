# طراز | TIRAZ — Storefront

Luxury-minimalist Arabic (RTL) e-commerce storefront.
Next.js 14 (App Router) · Tailwind CSS 3 · Framer Motion 11.

## Run

```bash
npm install
npm run dev
# open http://localhost:3000
```

Requires Node 18.17+.

## Structure

```
app/
  layout.jsx            RTL html, Cairo + Jost fonts, StoreProvider
  page.jsx              Page composition
  globals.css           Tailwind + base styles
components/
  AnnouncementBar       Slim top bar
  Header                Sticky header: wordmark, nav, search, wishlist/account/cart
  Hero                  Editorial hero
  CategoryGrid          6-up category rail (scroll-snap on mobile, grid on desktop)
  ProductSection        Filter tabs + sort + 4-column grid
  ProductCard           Hover zoom, second-angle crossfade, swatch preview
  SortDropdown          Minimal custom dropdown
  QuickViewModal        Colour, size (S–XL), size guide, add to cart
  CartDrawer            Slide-over cart, qty stepper, remove, subtotal, shipping progress
  Footer, Icons, Img
context/StoreContext    Cart, wishlist, filters, modals (cart/wishlist persist in localStorage)
lib/products.js         Catalog, categories, sizes, sort options  ← edit your products here
lib/format.js           EGP formatting + free-shipping threshold
```

## Notes

- **Images:** all photos are Unsplash placeholders defined in `lib/products.js`.
  If any photo ID is unavailable, the `Img` component shows a neutral "TIRAZ" tile
  instead of a broken image. Replace the IDs (or the `u()` helper) with your own photography.
- **Checkout:** the "إتمام الطلب" button is a placeholder — connect it to your checkout route / payment provider.
- **Colours:** palette lives in `tailwind.config.js` (`ink`, `cream`, `line`, `taupe`).
