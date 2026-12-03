/* Products panel: category filter, product cards and "add to order" buttons. */

import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { basket, productCount } from "./basket.js";

function cardTemplate(p) {
  return `
    <li class="product-card" data-category="${p.category}">
      <span class="product-card__icon">${p.icon}</span>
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
    const btn = e.target.closest("[data-add]");
    if (btn) basket.toggle(btn.dataset.add);
  });

  basket.subscribe(() => {
    grid.querySelectorAll("[data-add]").forEach((btn) => {
      const product = PRODUCTS.find((p) => p.id === btn.dataset.add);
      const inOrder = basket.has(product.id);
      btn.classList.toggle("is-added", inOrder);
      btn.innerHTML = inOrder
        ? '<i class="fa-solid fa-check" aria-hidden="true"></i>في طلبك'
        : '<i class="fa-solid fa-plus" aria-hidden="true"></i>أضف إلى الطلب';
      btn.setAttribute("aria-label", inOrder ? `إزالة ${product.name} من الطلب` : `أضف ${product.name} إلى الطلب`);
    });

    if (bar) {
      bar.hidden = basket.size === 0;
      barText.textContent = `في طلبك ${productCount(basket.size)}`;
    }
  });

  // A header dropdown link can open this panel already filtered.
  document.addEventListener("hub:change", (e) => {
    const filter = e.detail.trigger?.dataset.filter;
    if (e.detail.tab === "products" && filter) setFilter(filter);
  });
}
