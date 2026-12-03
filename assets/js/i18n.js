/* Language helpers. The page language comes from <html lang>:
   index.html is Arabic (rtl), en/index.html is English (ltr).
   Strings stay next to the code that uses them: L("عربي", "English"). */

export const lang = document.documentElement.lang === "en" ? "en" : "ar";
export const isRTL = document.documentElement.dir === "rtl";

/** Picks the Arabic or English text for the current page. */
export const L = (ar, en) => (lang === "en" ? en : ar);

/** Arrow keys that move "forward" and "back" in this page's reading direction. */
export const forwardKey = isRTL ? "ArrowLeft" : "ArrowRight";
export const backKey = isRTL ? "ArrowRight" : "ArrowLeft";
