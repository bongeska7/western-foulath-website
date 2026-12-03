/* Mobile navigation: hamburger toggle and tap-to-open dropdown. */

import { L } from "../i18n.js";

export function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  const mobile = window.matchMedia("(max-width: 860px)");

  function setOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? L("إغلاق القائمة", "Close menu") : L("فتح القائمة", "Open menu"));
  }

  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));

  // On small screens the dropdown parent opens its submenu instead of navigating.
  nav.querySelectorAll(".has-dropdown > a").forEach((link) => {
    link.addEventListener("click", (e) => {
      if (!mobile.matches) return;
      e.preventDefault();
      link.parentElement.classList.toggle("is-open");
    });
  });

  // Close the menu after picking a destination.
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mobile.matches && link.parentElement.classList.contains("has-dropdown")) return;
      setOpen(false);
    });
  });
}
