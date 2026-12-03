/* Careers panel: work-area chips synced with the form, and sending the
   application through WhatsApp. */

import { validateForm, enableLiveValidation, sendViaWhatsApp } from "./forms.js";

export function initCareers() {
  const form = document.querySelector("[data-career-form]");
  const chips = document.querySelector("[data-career-areas]");
  if (!form || !chips) return;

  const select = form.elements.area;
  const status = form.querySelector("[data-form-status]");

  function selectArea(area) {
    select.value = area;
    chips.querySelectorAll("[data-area]").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.area === area));
    });
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }

  chips.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-area]");
    if (chip) selectArea(chip.dataset.area);
  });

  select.addEventListener("change", () => {
    chips.querySelectorAll("[data-area]").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.area === select.value));
    });
  });

  enableLiveValidation(form);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    const firstInvalid = validateForm(form);
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const value = (name) => form.elements[name].value.trim();
    sendViaWhatsApp([
      "طلب توظيف من موقع فولاذ الغربية",
      `الاسم: ${value("name")}`,
      `الجوال: ${value("phone")}`,
      value("email") ? `البريد: ${value("email")}` : "",
      `مجال العمل: ${value("area")}`,
      `سنوات الخبرة: ${value("experience")}`,
      value("about") ? `نبذة: ${value("about")}` : "",
      "",
      "(سأرفق سيرتي الذاتية في هذه المحادثة)",
    ]);

    status.textContent = "فتحنا واتساب برسالة طلبك. أرفق سيرتك الذاتية ثم اضغط «إرسال».";
  });
}
