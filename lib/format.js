/** Format a number with Arabic-Indic digits, e.g. 1450 -> ١٬٤٥٠ */
export const num = (n) => Number(n).toLocaleString("ar-EG");

/** Format a price in Egyptian pounds, e.g. 1450 -> ١٬٤٥٠ ج.م */
export const formatEGP = (n) => `${num(n)} ج.م`;

export const FREE_SHIPPING_THRESHOLD = 1500;
