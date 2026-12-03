/* Shared form helpers: inline validation and sending through WhatsApp. */

import { L } from "../i18n.js";

export const WHATSAPP_NUMBER = "966559354781";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SKIP_TYPES = ["radio", "checkbox", "button", "submit", "hidden"];

function checkField(el) {
  const value = el.value.trim();
  if (el.required && !value) return el.dataset.error || L("هذا الحقل مطلوب.", "This field is required.");
  if (el.type === "tel" && value && value.replace(/\D/g, "").length < 9) return el.dataset.error;
  if (el.type === "email" && value && !EMAIL_RE.test(value)) return el.dataset.error;
  return "";
}

function setFieldError(el, message) {
  const field = el.closest(".field");
  if (!field) return;
  let error = field.querySelector(".field__error");
  if (!error) {
    error = document.createElement("p");
    error.className = "field__error";
    error.id = `${el.id}-error`;
    field.appendChild(error);
  }
  error.textContent = message;
  error.hidden = !message;
  el.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) el.setAttribute("aria-describedby", error.id);
  else el.removeAttribute("aria-describedby");
}

/** Validates every field; returns the first invalid element, or null. */
export function validateForm(form) {
  let firstInvalid = null;
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    if (SKIP_TYPES.includes(el.type)) return;
    const message = checkField(el);
    setFieldError(el, message);
    if (message && !firstInvalid) firstInvalid = el;
  });
  return firstInvalid;
}

/** Clears an error as soon as the visitor fixes the field. */
export function enableLiveValidation(form) {
  const recheck = (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") setFieldError(e.target, checkField(e.target));
  };
  form.addEventListener("input", recheck);
  form.addEventListener("change", recheck);
}

/** Opens a WhatsApp chat with the company, pre-filled with the given lines. */
export function sendViaWhatsApp(lines) {
  const text = lines.filter(Boolean).join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, "_blank");
  if (win) win.opener = null;
  else window.location.href = url; // popup blocked: open in this tab
}
