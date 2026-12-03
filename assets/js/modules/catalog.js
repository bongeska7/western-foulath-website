/* Products panel: category filter, product cards and "add to order" buttons. */

import { CATEGORIES, PRODUCTS, productById } from "../data/products.js";
import { L, productCount } from "../i18n.js";
import { basket, addButtonContent } from "./basket.js";
import { openGallery } from "./gallery.js";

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
      <button type="button" class="product-card__add" data-add="${p.id}"></button>
    </li>`;
}

export function initCatalog() {
  const grid = document.querySelector("[data-product-grid]");
  const filters = document.querySelector("[data-product-filters]");
  if (!grid || !filters) return;

  const bar = document.querySelector("[data-basket-bar]");
  const barText = document.querySelector("[data-basket-text]");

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
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) basket.toggle(addBtn.dataset.add);

    const photoBtn = e.target.closest("[data-gallery]");
    if (photoBtn) openGallery(productById(photoBtn.dataset.gallery));
  });

  basket.subscribe(() => {
    grid.querySelectorAll("[data-add]").forEach((btn) => {
      const { html, label, inOrder } = addButtonContent(productById(btn.dataset.add));
      btn.classList.toggle("is-added", inOrder);
      btn.innerHTML = html;
      btn.setAttribute("aria-label", label);
    });

    if (bar) {
      bar.hidden = basket.size === 0;
      barText.textContent = L(`في طلبك ${productCount(basket.size)}`, `${productCount(basket.size)} in your order`);
    }
  });

  // A header dropdown link can open this panel already filtered.
  document.addEventListener("hub:change", (e) => {
    const filter = e.detail.trigger?.dataset.filter;
    if (e.detail.tab === "products" && filter) setFilter(filter);
  });
}
