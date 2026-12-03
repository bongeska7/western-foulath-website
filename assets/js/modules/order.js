/* Order panel: request type, product selection (synced with the product cards),
   live summary, validation and sending the order through WhatsApp. */

import { PRODUCTS } from "../data/products.js";
import { L, productCount } from "../i18n.js";
import { basket } from "./basket.js";
import { validateForm, enableLiveValidation, sendViaWhatsApp } from "./forms.js";

const TYPE_LABELS = {
  quote: L("عرض سعر", "Quotation"),
  purchase: L("طلب شراء", "Purchase order"),
  documents: L("مستندات الجودة", "Quality documents"),
};

export function initOrder() {
  const form = document.querySelector("[data-order-form]");
  if (!form) return;

  const chips = form.querySelector("[data-order-products]");
  const productsError = form.querySelector("[data-products-error]");
  const summary = document.querySelector(".order__summary");
  const summaryList = summary.querySelector("[data-summary-list]");
  const summaryEmpty = summary.querySelector("[data-summary-empty]");
  const summaryType = summary.querySelector("[data-summary-type]");
  const status = summary.querySelector("[data-form-status]");
  const badges = document.querySelectorAll("[data-basket-count]");

  chips.innerHTML = PRODUCTS.map(
    (p) => `<button type="button" class="chip" aria-pressed="false" data-product="${p.id}">${p.name}</button>`
  ).join("");

  const requestType = () => form.elements.type.value;
  // Products are optional only when asking for quality documents.
  const productsRequired = () => requestType() !== "documents";

  function showProductsError(show) {
    productsError.hidden = !show;
  }

  chips.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-product]");
    if (chip) basket.toggle(chip.dataset.product);
  });

  summaryList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove]");
    if (btn) basket.remove(btn.dataset.remove);
  });

  basket.subscribe(() => {
    chips.querySelectorAll("[data-product]").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(basket.has(chip.dataset.product)));
    });

    summaryList.innerHTML = basket
      .list()
      .map(
        (p) => `
        <li>
          <span>${p.name}</span>
          <button type="button" class="summary__remove" data-remove="${p.id}" aria-label="${L(`إزالة ${p.name} من الطلب`, `Remove ${p.name} from order`)}">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </li>`
      )
      .join("");
    summaryEmpty.hidden = basket.size > 0;

    badges.forEach((badge) => {
      badge.hidden = basket.size === 0;
      badge.textContent = basket.size;
      badge.setAttribute("aria-label", L(`في الطلب ${productCount(basket.size)}`, `${productCount(basket.size)} in order`));
    });

    if (basket.size > 0) showProductsError(false);
  });

  function syncType() {
    summaryType.textContent = TYPE_LABELS[requestType()];
    if (!productsRequired()) showProductsError(false);
  }
  form.addEventListener("change", (e) => {
    if (e.target.name === "type") syncType();
  });

  // "Request quality documents" in the compliance panel preselects the type.
  document.addEventListener("hub:change", (e) => {
    const request = e.detail.trigger?.dataset.request;
    if (e.detail.tab !== "order" || !request) return;
    const radio = form.querySelector(`input[name="type"][value="${request}"]`);
    if (radio) {
      radio.checked = true;
      syncType();
    }
  });

  enableLiveValidation(form);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    const missingProducts = productsRequired() && basket.size === 0;
    showProductsError(missingProducts);
    const firstInvalid = validateForm(form);

    if (missingProducts) {
      chips.querySelector("[data-product]").focus();
      return;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const f = form.elements;
    const value = (name) => f[name].value.trim();
    const products = basket.list().map((p) => `- ${p.name}`);

    sendViaWhatsApp([
      L("طلب جديد من موقع فولاذ الغربية", "New request from the Western Foulath website"),
      `${L("نوع الطلب", "Request type")}: ${TYPE_LABELS[requestType()]}`,
      products.length ? `${L("المنتجات", "Products")}:\n${products.join("\n")}` : "",
      value("quantity") ? `${L("الكمية التقريبية", "Approx. quantity")}: ${value("quantity")} ${value("unit")}` : "",
      value("specs") ? `${L("المواصفات", "Specifications")}: ${value("specs")}` : "",
      `${L("مدينة التسليم", "Delivery city")}: ${value("city")}`,
      "",
      `${L("الاسم", "Name")}: ${value("name")}`,
      value("company") ? `${L("الشركة", "Company")}: ${value("company")}` : "",
      `${L("الجوال", "Mobile")}: ${value("phone")}`,
      value("email") ? `${L("البريد", "Email")}: ${value("email")}` : "",
      value("notes") ? `${L("ملاحظات", "Notes")}: ${value("notes")}` : "",
    ]);

    status.textContent = L(
      "فتحنا واتساب برسالة طلبك. اضغط «إرسال» في المحادثة لإتمام الطلب.",
      "WhatsApp is open with your request. Press Send in the chat to complete it."
    );
  });

  syncType();
}
