/**
 * Catalog data for Tiraz.
 *
 * All images are Unsplash placeholders. Swap the photo IDs below (or replace
 * `u()` with your own CDN helper) when you have real studio photography.
 * Any image that fails to load falls back to a neutral placeholder tile.
 */

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/* ---------- Placeholder photo pool ---------- */
const PHOTO = {
  tee1: "photo-1521572163474-6864f9cf17ab",
  tee2: "photo-1583743814966-8936f5b7be1a",
  tee3: "photo-1503342217505-b0a15ec3261c",
  tee4: "photo-1576566588028-4147f3842f27",
  hoodie1: "photo-1556821840-3a63f95609a7",
  hoodie2: "photo-1578587018452-892bacefd3f2",
  hoodie3: "photo-1620799140408-edc6dcb6d633",
  woman1: "photo-1515886657613-9f3515b0c78f",
  woman2: "photo-1509631179647-0177331693ae",
  woman3: "photo-1529139574466-a303027c1d8b",
  woman4: "photo-1490481651871-ab68de25d43d",
  rack: "photo-1434389677669-e08b4cac3105",
  folded: "photo-1489987707025-afc232f7ea0f",
  shirt: "photo-1618354691373-d851c5c3a990",
  cap: "photo-1588850561407-ed78c282e89b",
  tote: "photo-1544816155-12df9643f363",
  fashion: "photo-1445205170230-053b83016050",
  style: "photo-1469334031218-e382a71b716b",
};

export const HERO_IMAGE = u(PHOTO.woman3, 1600);

/* ---------- Categories (SKIMS-style editorial grid) ---------- */
export const CATEGORIES = [
  { key: "gifts-men", title: "هدايا للرجال", en: "Gifts for Him", image: u(PHOTO.tee3, 700) },
  { key: "gifts-women", title: "هدايا للنساء", en: "Gifts for Her", image: u(PHOTO.woman1, 700) },
  { key: "summer", title: "أساسيات الصيف", en: "Summer Essentials", image: u(PHOTO.woman2, 700) },
  { key: "hoodies", title: "هوديز", en: "Hoodies", image: u(PHOTO.hoodie1, 700) },
  { key: "sets", title: "أطقم كاملة", en: "Matching Sets", image: u(PHOTO.fashion, 700) },
  { key: "bestsellers", title: "الأكثر مبيعاً", en: "Best Sellers", image: u(PHOTO.tee1, 700) },
];

/* ---------- Filter tabs ---------- */
export const FILTER_TABS = [
  { key: "all", label: "الكل" },
  { key: "tshirts", label: "تيشيرتات" },
  { key: "hoodies", label: "هوديز" },
  { key: "sets", label: "أطقم" },
  { key: "accessories", label: "إكسسوارات" },
];

/** Human readable labels for every filter key (tabs + collections + specials). */
export const FILTER_LABELS = {
  all: "الكل",
  tshirts: "تيشيرتات",
  hoodies: "هوديز",
  sets: "أطقم كاملة",
  accessories: "إكسسوارات",
  gifts: "دليل الهدايا",
  bestsellers: "الأكثر مبيعاً",
  "gifts-men": "هدايا للرجال",
  "gifts-women": "هدايا للنساء",
  summer: "أساسيات الصيف",
  wishlist: "قائمة الأمنيات",
};

export const SORT_OPTIONS = [
  { key: "featured", label: "الأحدث" },
  { key: "bestselling", label: "الأكثر مبيعاً" },
  { key: "price-asc", label: "السعر: من الأقل للأعلى" },
  { key: "price-desc", label: "السعر: من الأعلى للأقل" },
];

/* ---------- Sizes ---------- */
export const CLOTHING_SIZES = ["S", "M", "L", "XL"];
export const ONE_SIZE = ["مقاس واحد"];

export const SIZE_GUIDE = [
  { size: "S", chest: "92 – 96", length: "67", weight: "55 – 65" },
  { size: "M", chest: "98 – 102", length: "70", weight: "65 – 75" },
  { size: "L", chest: "104 – 108", length: "72", weight: "75 – 85" },
  { size: "XL", chest: "110 – 114", length: "74", weight: "85 – 95" },
];

/* ---------- Products ---------- */
export const PRODUCTS = [
  {
    id: "tee-premium-cotton",
    name: "تيشيرت قطن فاخر",
    en: "Premium Cotton Tee",
    price: 650,
    category: "tshirts",
    collections: ["gifts", "gifts-men", "summer", "bestsellers"],
    badge: "الأكثر مبيعاً",
    sales: 940,
    order: 8,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.tee1),
    hoverImage: u(PHOTO.tee2),
    colors: [
      { id: "ivory", name: "عاجي", hex: "#F3EFE6", image: u(PHOTO.tee1) },
      { id: "black", name: "أسود", hex: "#111111", image: u(PHOTO.tee3) },
    ],
    details: ["قطن بيما مصري 100%", "قصّة مريحة بخامة ثقيلة 220 جم", "غسيل عادي على 30 درجة"],
  },
  {
    id: "hoodie-oversized-heavy",
    name: "هودي أوفرسايز ثقيل",
    en: "Heavyweight Oversized Hoodie",
    price: 1450,
    category: "hoodies",
    collections: ["gifts", "gifts-men", "gifts-women", "hoodies", "bestsellers"],
    badge: "جديد",
    sales: 870,
    order: 7,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.hoodie1),
    hoverImage: u(PHOTO.hoodie2),
    colors: [
      { id: "stone", name: "حجري", hex: "#CFC8BA", image: u(PHOTO.hoodie1) },
      { id: "charcoal", name: "فحمي", hex: "#2B2B2B", image: u(PHOTO.hoodie3) },
    ],
    details: ["فليس قطني ثقيل 400 جم", "قصّة أوفرسايز بأكتاف منخفضة", "جيب كنغر وكيب مزدوج"],
  },
  {
    id: "set-casual-comfort",
    name: "طقم كاجوال مريح",
    en: "Casual Comfort Set",
    price: 1850,
    category: "sets",
    collections: ["gifts", "gifts-women", "sets", "bestsellers"],
    badge: "الأكثر مبيعاً",
    sales: 760,
    order: 6,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.fashion),
    hoverImage: u(PHOTO.style),
    colors: [
      { id: "sand", name: "رملي", hex: "#D9CDB8", image: u(PHOTO.fashion) },
      { id: "taupe", name: "توبي", hex: "#8C8A82", image: u(PHOTO.woman4) },
    ],
    details: ["قطعتان: سويت شيرت وبنطلون", "قطن مُمشّط ناعم مع نسبة إيلاستين", "خصر مطاطي بحبل قابل للتعديل"],
  },
  {
    id: "polo-classic",
    name: "بولو كلاسيك",
    en: "Classic Polo",
    price: 780,
    category: "tshirts",
    collections: ["gifts", "gifts-men", "summer"],
    badge: null,
    sales: 410,
    order: 5,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.shirt),
    hoverImage: u(PHOTO.tee4),
    colors: [
      { id: "white", name: "أبيض", hex: "#FFFFFF", image: u(PHOTO.shirt) },
      { id: "sage", name: "زيتي فاتح", hex: "#B7BBA3", image: u(PHOTO.tee4) },
    ],
    details: ["بيكيه قطني بنسيج مسامي", "ياقة بحافة مطوية وأزرار صدف", "مناسب للصيف والمناسبات الخفيفة"],
  },
  {
    id: "hoodie-zip-essential",
    name: "هودي بسحّاب أساسي",
    en: "Essential Zip Hoodie",
    price: 1350,
    category: "hoodies",
    collections: ["gifts", "gifts-men", "hoodies"],
    badge: null,
    sales: 520,
    order: 4,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.hoodie2),
    hoverImage: u(PHOTO.hoodie3),
    colors: [
      { id: "oat", name: "شوفان", hex: "#E3DAC9", image: u(PHOTO.hoodie2) },
      { id: "ink", name: "أسود", hex: "#111111", image: u(PHOTO.hoodie3) },
    ],
    details: ["سحّاب معدني بطول كامل", "فليس متوسط الوزن 330 جم", "حواف ريب مطاطية"],
  },
  {
    id: "set-linen-summer",
    name: "طقم كتان صيفي",
    en: "Summer Linen Set",
    price: 2100,
    category: "sets",
    collections: ["gifts", "gifts-women", "summer", "sets"],
    badge: "جديد",
    sales: 330,
    order: 3,
    sizes: CLOTHING_SIZES,
    image: u(PHOTO.woman2),
    hoverImage: u(PHOTO.woman1),
    colors: [
      { id: "natural", name: "طبيعي", hex: "#E8E0CF", image: u(PHOTO.woman2) },
      { id: "clay", name: "طيني", hex: "#B79F8A", image: u(PHOTO.woman1) },
    ],
    details: ["كتان أوروبي مُغسول", "قميص وبنطلون واسع الساق", "خامة تنفّس مثالية للأجواء الحارة"],
  },
  {
    id: "cap-embroidered",
    name: "كاب قطن مطرّز",
    en: "Embroidered Cotton Cap",
    price: 420,
    category: "accessories",
    collections: ["gifts", "gifts-men", "gifts-women", "summer"],
    badge: null,
    sales: 280,
    order: 2,
    sizes: ONE_SIZE,
    image: u(PHOTO.cap),
    hoverImage: u(PHOTO.style),
    colors: [
      { id: "cream", name: "كريمي", hex: "#EFE9DC", image: u(PHOTO.cap) },
      { id: "black", name: "أسود", hex: "#111111", image: u(PHOTO.style) },
    ],
    details: ["تطريز «طراز» على الواجهة", "سوستة معدنية قابلة للتعديل", "قطن تويل مقاوم للتجعّد"],
  },
  {
    id: "tote-canvas-large",
    name: "حقيبة قماش كبيرة",
    en: "Large Canvas Tote",
    price: 560,
    category: "accessories",
    collections: ["gifts", "gifts-women", "summer"],
    badge: null,
    sales: 215,
    order: 1,
    sizes: ONE_SIZE,
    image: u(PHOTO.tote),
    hoverImage: u(PHOTO.rack),
    colors: [
      { id: "natural", name: "طبيعي", hex: "#E6DFD0", image: u(PHOTO.tote) },
      { id: "black", name: "أسود", hex: "#111111", image: u(PHOTO.rack) },
    ],
    details: ["كانفاس قطني سميك 12 أونصة", "جيب داخلي بسحّاب", "حمل مريح على الكتف"],
  },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
