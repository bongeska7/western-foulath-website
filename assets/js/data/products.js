/* Single source of truth for the product catalogue (Arabic + English).
   Used by the products grid, the order form and the photo gallery. */

import { L } from "../i18n.js";

export const CATEGORIES = [
  { id: "all", label: L("الكل", "All") },
  { id: "profiles", label: L("المقاطع والقضبان", "Sections & bars") },
  { id: "sheets", label: L("الصفائح والألواح", "Sheets & plates") },
  { id: "mesh", label: L("الأسلاك والشبك", "Wire & mesh") },
  { id: "fabricated", label: L("منتجات مصنّعة", "Fabricated products") },
];

/* Product photos live in assets/images/products/ named {product-id}-NN.jpg.
   Paths are resolved from this file, so they work on both / and /en/. */
const photos = (id, count) =>
  Array.from({ length: count }, (_, i) =>
    new URL(`../../images/products/${id}-${String(i + 1).padStart(2, "0")}.jpg`, import.meta.url).href
  );

/* Icons are simple steel cross-sections drawn on a 48×48 grid. */
const svg = (body) =>
  `<svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${body}</svg>`;

export const PRODUCTS = [
  {
    id: "hollow-sections",
    category: "profiles",
    name: L("القطاعات الفارغة الملحومة", "Welded hollow sections"),
    desc: L(
      "مقاطع مربعة ومستطيلة ودائرية وبيضاوية مجوّفة للهياكل والإنشاءات.",
      "Square, rectangular, round and oval hollow sections for structures and construction."
    ),
    images: photos("hollow-sections", 11),
    icon: svg('<rect x="9" y="9" width="30" height="30" rx="2"/><rect x="15" y="15" width="18" height="18" rx="1"/>'),
  },
  {
    id: "beams",
    category: "profiles",
    name: L("الجسور الحديدية", "Steel beams"),
    desc: L("كمرات حاملة للأسقف والهياكل الإنشائية.", "Load-bearing beams for roofs and structural frames."),
    icon: svg('<path d="M11 8h26v6H27v20h10v6H11v-6h10V14H11z"/>'),
  },
  {
    id: "angles-flats",
    category: "profiles",
    name: L("الزوايا والمبسطات", "Angles & flat bars"),
    desc: L("زوايا ومبسطات فولاذية لأعمال التصنيع والتثبيت.", "Steel angles and flat bars for fabrication and fixing."),
    icon: svg('<path d="M10 8h6v24h22v6H10z"/><path d="M26 12h14v4H26z"/>'),
  },
  {
    id: "solid-bars",
    category: "profiles",
    name: L("القضبان والأسياخ", "Bars & rods"),
    desc: L("قضبان وأسياخ فولاذية مصمتة لأعمال التصنيع والتشكيل.", "Solid steel bars and rods for fabrication and forming."),
    icon: svg('<circle cx="24" cy="24" r="14" fill="currentColor" fill-opacity=".12"/><circle cx="24" cy="24" r="14"/>'),
  },
  {
    id: "plates",
    category: "sheets",
    name: L("الصفائح والألواح", "Sheets & plates"),
    desc: L("صفائح وألواح فولاذية بسماكات ومقاسات متعددة.", "Steel sheets and plates in a range of thicknesses and sizes."),
    images: photos("plates", 2),
    icon: svg('<path d="M6 32l12-8h24l-12 8z"/><path d="M6 25l12-8h24l-12 8z"/><path d="M6 18l12-8h24l-12 8z"/>'),
  },
  {
    id: "coils",
    category: "sheets",
    name: L("اللفائف الشريطية", "Steel coils & strips"),
    desc: L("لفائف وشرائط فولاذية للتشكيل والتصنيع.", "Steel coils and slit strip for forming and fabrication."),
    images: photos("coils", 3),
    icon: svg('<circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="6"/><path d="M24 8a16 16 0 0 1 16 16M24 13a11 11 0 0 1 11 11" stroke-opacity=".45"/>'),
  },
  {
    id: "corrugated",
    category: "sheets",
    name: L("الألواح المعرّجة", "Corrugated sheets"),
    desc: L("ألواح للأسقف والجدران والمستودعات.", "Sheets for roofing, cladding and warehouses."),
    icon: svg('<path d="M5 28c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0"/><path d="M5 34c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0" stroke-opacity=".4"/>'),
  },
  {
    id: "wire",
    category: "mesh",
    name: L("الأسلاك الفولاذية", "Steel wire"),
    desc: L("أسلاك فولاذية للربط والتصنيع وإنتاج الشبك.", "Steel wire for binding, fabrication and mesh production."),
    icon: svg('<path d="M8 24c0-6 5-10 10-10s8 4 8 10-3 10-8 10-10-4-10-10z" stroke-opacity=".45"/><path d="M16 24c0-6 5-10 10-10s8 4 8 10-3 10-8 10-10-4-10-10z" stroke-opacity=".7"/><path d="M24 24c0-6 5-10 10-10s8 4 8 10-3 10-8 10-10-4-10-10z"/>'),
  },
  {
    id: "fencing",
    category: "mesh",
    name: L("شبك الأسوار وملحقاتها", "Fence mesh & accessories"),
    desc: L("أنظمة أسوار متكاملة مع القوائم والملحقات.", "Complete fencing systems with posts and accessories."),
    images: photos("fencing", 1),
    icon: svg('<path d="M8 8v34M40 8v34"/><path d="M8 14h32M8 22h32M8 30h32M8 38h32M16 14v24M24 14v24M32 14v24" stroke-width="1.5"/>'),
  },
  {
    id: "expanded-mesh",
    category: "mesh",
    name: L("الشبك المدرفل", "Expanded metal mesh"),
    desc: L("شبك معدني ممدّد للواجهات والممرات والحماية والتهوية.", "Expanded mesh for facades, walkways, guarding and ventilation."),
    images: photos("expanded-mesh", 1),
    icon: svg('<path d="M6 16l6-6 6 6 6-6 6 6 6-6 6 6M6 16l6 6 6-6 6 6 6-6 6 6 6-6M6 28l6-6 6 6 6-6 6 6 6-6 6 6M6 28l6 6 6-6 6 6 6-6 6 6 6-6M6 40l6-6 6 6 6-6 6 6 6-6 6 6" stroke-width="1.5"/>'),
  },
  {
    id: "door-frames",
    category: "fabricated",
    name: L("المداد والحلوق", "Door frames"),
    desc: L("إطارات أبواب فولاذية جاهزة للتركيب.", "Steel door frames ready for installation."),
    icon: svg('<path d="M13 42V6h22v36"/><path d="M18 42V11h12v31"/><path d="M8 42h32"/>'),
  },
  {
    id: "emergency-stairs",
    category: "fabricated",
    name: L("سلالم الطوارئ", "Emergency stairs"),
    desc: L("سلالم فولاذية للإخلاء والوصول الآمن.", "Steel stairs for evacuation and safe access."),
    icon: svg('<path d="M6 42h8v-8h8v-8h8v-8h8v-8h4"/><path d="M10 34l28-28" stroke-opacity=".4"/>'),
  },
  {
    id: "steel-structures",
    category: "fabricated",
    name: L("مجمّعات الهياكل الحديدية", "Steel structure assemblies"),
    desc: L("هياكل فولاذية مجمّعة حسب المخططات الهندسية.", "Steel structures assembled to engineering drawings."),
    icon: svg('<path d="M6 38h36M8 38V20l16-10 16 10v18"/><path d="M8 20h32M8 20l8 18 8-28 8 28 8-18" stroke-width="1.5"/>'),
  },
];

export const productById = (id) => PRODUCTS.find((p) => p.id === id);
