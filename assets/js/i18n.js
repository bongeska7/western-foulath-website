/* Language helpers. The page language comes from <html lang>:
   index.html is Arabic (rtl), en/index.html is English (ltr).
   Strings stay next to the code that uses them: L("عربي", "English"). */

export const lang = document.documentElement.lang === "en" ? "en" : "ar";
export const isRTL = document.documentElement.dir === "rtl";

/** Picks the Arabic or English text for the current page. */
export const L = (ar, en) => (lang === "en" ? en : ar);

/** Number of products with correct agreement in each language. */
export function productCount(n) {
  if (lang === "en") return n === 1 ? "1 product" : `${n} products`;
  if (n === 1) return "منتج واحد";
  if (n === 2) return "منتجان";
  if (n >= 3 && n <= 10) return `${n} منتجات`;
  return `${n} منتجاً`;
}

/** Keyboard/swipe direction: +1 for the "forward" arrow key in this script direction. */
export const forwardKey = isRTL ? "ArrowLeft" : "ArrowRight";
export const backKey = isRTL ? "ArrowRight" : "ArrowLeft";
