/* Careers panel: work-area chips synced with the form, and sending the
   application through WhatsApp. */

import { L } from "../i18n.js";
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
      L("طلب توظيف من موقع فولاذ الغربية", "Job application from the Western Foulath website"),
      `${L("الاسم", "Name")}: ${value("name")}`,
      `${L("الجوال", "Mobile")}: ${value("phone")}`,
      value("email") ? `${L("البريد", "Email")}: ${value("email")}` : "",
      `${L("مجال العمل", "Field")}: ${value("area")}`,
      `${L("سنوات الخبرة", "Experience")}: ${value("experience")}`,
      value("about") ? `${L("نبذة", "About me")}: ${value("about")}` : "",
      "",
      L("(سأرفق سيرتي الذاتية في هذه المحادثة)", "(I will attach my CV in this chat)"),
    ]);

    status.textContent = L(
      "فتحنا واتساب برسالة طلبك. أرفق سيرتك الذاتية ثم اضغط «إرسال».",
      "WhatsApp is open with your application. Attach your CV, then press Send."
    );
  });
}
