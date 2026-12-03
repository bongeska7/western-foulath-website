/* Single source of truth for the product catalogue.
   Used by the products grid, the order form and the header dropdown filter. */

export const CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "profiles", label: "المقاطع والقضبان" },
  { id: "sheets", label: "الصفائح والألواح" },
  { id: "mesh", label: "الشبك والأسوار" },
  { id: "fabricated", label: "منتجات مصنّعة" },
];

/* Icons are simple steel cross-sections drawn on a 48×48 grid. */
const svg = (body) =>
  `<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;

export const PRODUCTS = [
  {
    id: "hollow-sections",
    name: "القطاعات الفارغة الملحومة",
    category: "profiles",
    desc: "مقاطع مربعة ومستطيلة ودائرية مجوّفة للهياكل والإنشاءات.",
    icon: svg('<rect x="9" y="9" width="30" height="30" rx="2"/><rect x="15" y="15" width="18" height="18" rx="1"/>'),
  },
  {
    id: "beams",
    name: "الجسور الحديدية",
    category: "profiles",
    desc: "كمرات حاملة للأسقف والهياكل الإنشائية.",
    icon: svg('<path d="M11 8h26v6H27v20h10v6H11v-6h10V14H11z"/>'),
  },
  {
    id: "angles-flats",
    name: "الزوايا والمبسطات",
    category: "profiles",
    desc: "زوايا ومبسطات فولاذية لأعمال التصنيع والتثبيت.",
    icon: svg('<path d="M10 8h6v24h22v6H10z"/><path d="M26 12h14v4H26z"/>'),
  },
  {
    id: "solid-bars",
    name: "القضبان الصماء",
    category: "profiles",
    desc: "قضبان مصمتة لأعمال التصنيع والتشكيل.",
    icon: svg('<circle cx="24" cy="24" r="14" fill="currentColor" fill-opacity=".12"/><circle cx="24" cy="24" r="14"/>'),
  },
  {
    id: "plates",
    name: "الصفائح والألواح",
    category: "sheets",
    desc: "صفائح فولاذية بسماكات متعددة للتصنيع والإنشاء.",
    icon: svg('<path d="M6 32l12-8h24l-12 8z"/><path d="M6 25l12-8h24l-12 8z"/><path d="M6 18l12-8h24l-12 8z"/>'),
  },
  {
    id: "corrugated",
    name: "الألواح المعرّجة",
    category: "sheets",
    desc: "ألواح للأسقف والجدران والمستودعات.",
    icon: svg('<path d="M5 28c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0"/><path d="M5 34c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0" stroke-opacity=".4"/>'),
  },
  {
    id: "fencing",
    name: "شبك الأسوار وملحقاتها",
    category: "mesh",
    desc: "أنظمة أسوار متكاملة مع القوائم والملحقات.",
    icon: svg('<path d="M8 8v34M40 8v34"/><path d="M8 14h32M8 22h32M8 30h32M8 38h32M16 14v24M24 14v24M32 14v24" stroke-width="1.5"/>'),
  },
  {
    id: "expanded-mesh",
    name: "الشبك المدرفل",
    category: "mesh",
    desc: "شبك معدني ممدّد للممرات والحماية والتهوية.",
    icon: svg('<path d="M6 16l6-6 6 6 6-6 6 6 6-6 6 6M6 16l6 6 6-6 6 6 6-6 6 6 6-6M6 28l6-6 6 6 6-6 6 6 6-6 6 6M6 28l6 6 6-6 6 6 6-6 6 6 6-6M6 40l6-6 6 6 6-6 6 6 6-6 6 6" stroke-width="1.5"/>'),
  },
  {
    id: "door-frames",
    name: "المداد والحلوق",
    category: "fabricated",
    desc: "إطارات أبواب فولاذية جاهزة للتركيب.",
    icon: svg('<path d="M13 42V6h22v36"/><path d="M18 42V11h12v31"/><path d="M8 42h32"/>'),
  },
  {
    id: "emergency-stairs",
    name: "سلالم الطوارئ",
    category: "fabricated",
    desc: "سلالم فولاذية للإخلاء والوصول الآمن.",
    icon: svg('<path d="M6 42h8v-8h8v-8h8v-8h8v-8h4"/><path d="M10 34l28-28" stroke-opacity=".4"/>'),
  },
  {
    id: "steel-structures",
    name: "مجمّعات الهياكل الحديدية",
    category: "fabricated",
    desc: "هياكل فولاذية مجمّعة حسب المخططات الهندسية.",
    icon: svg('<path d="M6 38h36M8 38V20l16-10 16 10v18"/><path d="M8 20h32M8 20l8 18 8-28 8 28 8-18" stroke-width="1.5"/>'),
  },
];

export const productById = (id) => PRODUCTS.find((p) => p.id === id);
