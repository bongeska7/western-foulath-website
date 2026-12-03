/* The visitor's order list, shared by the product cards and the order form.
   Remembered in this browser so a reload does not lose the selection. */

import { PRODUCTS, productById } from "../data/products.js";
import { L } from "../i18n.js";

const STORAGE_KEY = "wf-order-items";
const listeners = new Set();
const items = new Set(load());

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => productById(id)) : [];
  } catch {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...items]));
  } catch {
    /* storage unavailable: keep the list in memory only */
  }
}

function emit() {
  save();
  listeners.forEach((fn) => fn(basket));
}

export const basket = {
  has: (id) => items.has(id),
  /** Products in catalogue order. */
  list: () => PRODUCTS.filter((p) => items.has(p.id)),
  get size() {
    return items.size;
  },
  toggle(id) {
    if (items.has(id)) items.delete(id);
    else items.add(id);
    emit();
  },
  remove(id) {
    items.delete(id);
    emit();
  },
  /** Calls fn now and after every change. */
  subscribe(fn) {
    listeners.add(fn);
    fn(basket);
  },
};

/** Label and aria-label for an "add to order" toggle (product cards, gallery). */
export function addButtonContent(product) {
  const inOrder = basket.has(product.id);
  return {
    html: inOrder
      ? `<i class="fa-solid fa-check" aria-hidden="true"></i>${L("في طلبك", "In your order")}`
      : `<i class="fa-solid fa-plus" aria-hidden="true"></i>${L("أضف إلى الطلب", "Add to order")}`,
    label: inOrder
      ? L(`إزالة ${product.name} من الطلب`, `Remove ${product.name} from order`)
      : L(`أضف ${product.name} إلى الطلب`, `Add ${product.name} to order`),
    inOrder,
  };
}
