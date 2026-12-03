/* The visitor's order list, shared by the product cards and the order form.
   Remembered in this browser so a reload does not lose the selection. */

import { PRODUCTS, productById } from "../data/products.js";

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

/** Arabic count of products with the correct number agreement. */
export function productCount(n) {
  if (n === 1) return "منتج واحد";
  if (n === 2) return "منتجان";
  if (n >= 3 && n <= 10) return `${n} منتجات`;
  return `${n} منتجاً`;
}
