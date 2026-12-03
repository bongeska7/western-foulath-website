/* Single source of truth for the product catalogue (Arabic + English).
   Used by the products grid, the order form and the photo gallery.
   The list and its order follow the product list in the company profile. */

import { L } from "../i18n.js";

export const CATEGORIES = [
  { id: "all", label: L("الكل", "All") },
  { id: "profiles", label: L("المقاطع والقضبان", "Sections & bars") },
  { id: "sheets", label: L("الصفائح والألواح", "Sheets & plates") },
  { id: "mesh", label: L("الشبك والأسوار", "Mesh & fencing") },
  { id: "fabricated", label: L("منتجات مصنّعة", "Fabricated products") },
];

/* Product photos live in assets/images/products/ named {name}-NN.jpg.
   Paths are resolved from this file, so they work on both / and /en/. */
const photos = (name, count) =>
  Array.from({ length: count }, (_, i) =>
    new URL(`../../images/products/${name}-${String(i + 1).padStart(2, "0")}.jpg`, import.meta.url).href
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
    name: L("الأعمدة والجسور", "Columns & beams"),
    desc: L("أعمدة وجسور حاملة للأسقف والهياكل الإنشائية.", "Load-bearing columns and beams for roofs and structural frames."),
    images: photos("beams", 2),
    icon: svg('<path d="M11 8h26v6H27v20h10v6H11v-6h10V14H11z"/>'),
  },
  {
    id: "angles-flats",
    category: "profiles",
    name: L("الزوايا والمبسطات", "Angles & flat bars"),
    desc: L("زوايا ومبسطات فولاذية لأعمال التصنيع والتثبيت.", "Steel angles and flat bars for fabrication and fixing."),
    images: photos("angles-flats", 1),
    icon: svg('<path d="M10 8h6v24h22v6H10z"/><path d="M26 12h14v4H26z"/>'),
  },
  {
    id: "solid-bars",
    category: "profiles",
    name: L("القضبان الصماء", "Solid bars"),
    desc: L("قضبان فولاذية مصمتة لأعمال التصنيع والتشكيل.", "Solid steel bars for fabrication and forming."),
    images: photos("solid-bars", 1),
    icon: svg('<circle cx="24" cy="24" r="14" fill="currentColor" fill-opacity=".12"/><circle cx="24" cy="24" r="14"/>'),
  },
  {
    id: "plates",
    category: "sheets",
    name: L("الشرائط والصفائح والألواح", "Strips, sheets & plates"),
    desc: L(
      "شرائط وصفائح وألواح فولاذية بسماكات ومقاسات متعددة، مقصوصة أو على شكل لفائف.",
      "Steel strip, sheets and plates in a range of thicknesses and sizes, cut to length or in coils."
    ),
    images: [...photos("plates", 2), ...photos("coils", 3)],
    icon: svg('<path d="M6 32l12-8h24l-12 8z"/><path d="M6 25l12-8h24l-12 8z"/><path d="M6 18l12-8h24l-12 8z"/>'),
  },
  {
    id: "fencing",
    category: "mesh",
    name: L("شبك الأسلاك والأسوار", "Wire mesh & fencing"),
    desc: L("شبك أسلاك وأنظمة أسوار متكاملة مع القوائم والملحقات.", "Wire mesh and complete fencing systems with posts and accessories."),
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
    id: "purlins-frames",
    category: "profiles",
    name: L("المداد والحلوق", "Purlins & frames"),
    desc: L("مدادات فولاذية لهياكل الأسقف والجدران، وحلوق للأبواب.", "Steel purlins for roof and wall framing, and door frames."),
    images: photos("purlins-frames", 1),
    icon: svg('<path d="M34 9H14v30h20"/><path d="M34 9v6M34 39v-6"/>'),
  },
  {
    id: "corrugated",
    category: "sheets",
    name: L("الألواح المعرّجة", "Corrugated sheets"),
    desc: L("ألواح للأسقف والجدران والمستودعات.", "Sheets for roofing, cladding and warehouses."),
    images: photos("corrugated", 1),
    icon: svg('<path d="M5 28c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0"/><path d="M5 34c3.2-8 6.4-8 9.6 0s6.4 8 9.6 0 6.4-8 9.6 0 6.4 8 9.6 0" stroke-opacity=".4"/>'),
  },
  {
    id: "steel-structures",
    category: "fabricated",
    name: L("مجمّعات الهياكل الحديدية", "Steel fabricated assemblies"),
    desc: L("هياكل فولاذية مجمّعة حسب المخططات الهندسية.", "Steel structures assembled to engineering drawings."),
    images: photos("steel-structures", 2),
    icon: svg('<path d="M6 38h36M8 38V20l16-10 16 10v18"/><path d="M8 20h32M8 20l8 18 8-28 8 28 8-18" stroke-width="1.5"/>'),
  },
  {
    id: "emergency-stairs",
    category: "fabricated",
    name: L("سلالم الطوارئ", "Emergency stairs"),
    desc: L("سلالم فولاذية للإخلاء والوصول الآمن.", "Steel stairs for evacuation and safe access."),
    images: photos("emergency-stairs", 2),
    icon: svg('<path d="M6 42h8v-8h8v-8h8v-8h8v-8h4"/><path d="M10 34l28-28" stroke-opacity=".4"/>'),
  },
];

export const productById = (id) => PRODUCTS.find((p) => p.id === id);
