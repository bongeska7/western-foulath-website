/* Products panel: category filter and product cards.
   Each card links to a WhatsApp chat that already names the product. */

import { CATEGORIES, PRODUCTS, productById } from "../data/products.js";
import { L } from "../i18n.js";
import { openGallery } from "./gallery.js";
import { productEnquiryLink } from "./whatsapp.js";

/* Photo (opens the gallery) when the product has images, otherwise a large icon. */
function mediaTemplate(p) {
  const count = p.images?.length || 0;
  if (!count) return `<span class="product-card__media product-card__media--icon">${p.icon}</span>`;
  return `
    <button type="button" class="product-card__media" data-gallery="${p.id}" aria-label="${L(`عرض صور ${p.name}`, `View photos of ${p.name}`)} (${count})">
      <img src="${p.images[0]}" alt="" loading="lazy">
      <span class="product-card__count"><i class="fa-regular fa-images" aria-hidden="true"></i>${count}</span>
    </button>`;
}

function cardTemplate(p) {
  return `
    <li class="product-card" data-category="${p.category}">
      ${mediaTemplate(p)}
      <h3 class="product-card__name">${p.name}</h3>
      <p class="product-card__desc">${p.desc}</p>
      <a class="product-card__ask" href="${productEnquiryLink(p)}" target="_blank" rel="noopener"
         aria-label="${L(`اسأل عن ${p.name} عبر واتساب`, `Ask about ${p.name} on WhatsApp`)}">
        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>${L("اسأل عبر واتساب", "Ask on WhatsApp")}
      </a>
    </li>`;
}

export function initCatalog() {
  const grid = document.querySelector("[data-product-grid]");
  const filters = document.querySelector("[data-product-filters]");
  if (!grid || !filters) return;

  filters.innerHTML = CATEGORIES.map(
    (c) => `<button type="button" class="chip" aria-pressed="${c.id === "all"}" data-filter="${c.id}">${c.label}</button>`
  ).join("");
  grid.innerHTML = PRODUCTS.map(cardTemplate).join("");

  function setFilter(id) {
    filters.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === id));
    });
    grid.querySelectorAll(".product-card").forEach((card) => {
      card.hidden = id !== "all" && card.dataset.category !== id;
    });
  }

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (btn) setFilter(btn.dataset.filter);
  });

  grid.addEventListener("click", (e) => {
    const photoBtn = e.target.closest("[data-gallery]");
    if (photoBtn) openGallery(productById(photoBtn.dataset.gallery));
  });

  // A header dropdown link can open this panel already filtered.
  document.addEventListener("hub:change", (e) => {
    const filter = e.detail.trigger?.dataset.filter;
    if (e.detail.tab === "products" && filter) setFilter(filter);
  });
}
