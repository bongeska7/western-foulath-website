/* Company hub: five tab panels that open in place instead of separate pages.
   - Any link to #about, #products, #compliance, #careers or #order opens its tab.
   - The URL hash updates, so tabs can be shared and the back button works.
   - Each change fires a "hub:change" event with the tab name and the link
     that triggered it, so other modules can react (e.g. preselect a filter). */

const TABS = ["about", "products", "compliance", "careers", "order"];
import { L, isRTL, forwardKey, backKey } from "../i18n.js";

const SITE_NAME = L("فولاذ الغربية للصناعات المعدنية", "Western Foulath for Metals Industries");

export function initHub() {
  const hub = document.getElementById("hub");
  if (!hub) return;

  const tabs = [...hub.querySelectorAll('[role="tab"]')];
  const panels = [...hub.querySelectorAll('[role="tabpanel"]')];
  const heading = document.querySelector("[data-hub-heading]");
  const crumb = document.querySelector("[data-hub-crumb]");
  const navLinks = document.querySelectorAll("[data-nav]");
  const header = document.querySelector(".site-header");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let current = null;

  function scrollToHub() {
    const top = hub.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0);
    window.scrollTo({ top, behavior: reduceMotion.matches ? "auto" : "smooth" });
  }

  // True once the reader has scrolled past the top of the hub (rail is pinned).
  function isPastHubTop() {
    const headerH = header ? header.offsetHeight : 0;
    return hub.getBoundingClientRect().top < headerH - 1;
  }

  // On small screens the rail scrolls sideways: keep the active tab in view.
  const rail = hub.querySelector('[role="tablist"]');
  function revealInRail(tab) {
    if (rail.scrollWidth <= rail.clientWidth) return;
    const railBox = rail.getBoundingClientRect();
    const tabBox = tab.getBoundingClientRect();
    if (tabBox.left < railBox.left) rail.scrollBy({ left: tabBox.left - railBox.left, behavior: "smooth" });
    else if (tabBox.right > railBox.right) rail.scrollBy({ left: tabBox.right - railBox.right, behavior: "smooth" });
  }

  /* Make the sideways scrolling obvious: fades with arrows on the side that
     has more tabs, a thin progress line, and one gentle peek on first visit. */
  function setupRailScroll() {
    const wrap = rail.closest(".hub__rail-wrap");
    const holder = rail.parentElement;
    const endSign = isRTL ? -1 : 1; // scrollLeft direction towards the last tab
    const chevron = (towardsEnd) => (towardsEnd !== isRTL ? "right" : "left");

    holder.insertAdjacentHTML(
      "beforeend",
      `<button type="button" class="hub__rail-arrow hub__rail-arrow--start" data-rail-step="-1" tabindex="-1" aria-hidden="true">
         <span><i class="fa-solid fa-chevron-${chevron(false)}"></i></span>
       </button>
       <button type="button" class="hub__rail-arrow hub__rail-arrow--end" data-rail-step="1" tabindex="-1" aria-hidden="true">
         <span><i class="fa-solid fa-chevron-${chevron(true)}"></i></span>
       </button>
       <div class="hub__rail-progress" aria-hidden="true"><span></span></div>`
    );
    const thumb = holder.querySelector(".hub__rail-progress span");

    function update() {
      const max = rail.scrollWidth - rail.clientWidth;
      const pos = Math.min(max, Math.abs(rail.scrollLeft)); // RTL scrollLeft is negative
      wrap.classList.toggle("is-scrollable", max > 2);
      wrap.classList.toggle("can-scroll-start", pos > 2);
      wrap.classList.toggle("can-scroll-end", pos < max - 2);
      if (max <= 2) return;
      const width = (rail.clientWidth * rail.clientWidth) / rail.scrollWidth;
      thumb.style.width = `${width}px`;
      thumb.style.marginInlineStart = `${(pos / max) * (rail.clientWidth - width)}px`;
    }

    holder.addEventListener("click", (e) => {
      const arrow = e.target.closest("[data-rail-step]");
      if (!arrow) return;
      const distance = Number(arrow.dataset.railStep) * endSign * rail.clientWidth * 0.6;
      rail.scrollBy({ left: distance, behavior: reduceMotion.matches ? "auto" : "smooth" });
    });
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    // First visit on a small screen: slide the rail a little and back.
    let seen = false;
    try {
      seen = sessionStorage.getItem("wf-rail-peek") === "1";
      sessionStorage.setItem("wf-rail-peek", "1");
    } catch {
      /* storage unavailable: peek every time */
    }
    if (seen || reduceMotion.matches) return;
    setTimeout(() => {
      if (!wrap.classList.contains("can-scroll-end") || Math.abs(rail.scrollLeft) > 2) return;
      rail.scrollBy({ left: endSign * 90, behavior: "smooth" });
      setTimeout(() => rail.scrollBy({ left: -endSign * 90, behavior: "smooth" }), 700);
    }, 900);
  }
  setupRailScroll();

  function activate(name, { push = false, scroll = false, focusTab = false, trigger = null } = {}) {
    if (!TABS.includes(name)) return;

    tabs.forEach((tab) => {
      const on = tab.dataset.tab === name;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on && focusTab) tab.focus();
      if (on) revealInRail(tab);
    });

    let title = "";
    panels.forEach((panel) => {
      const on = panel.id === `panel-${name}`;
      panel.classList.toggle("is-active", on);
      panel.hidden = !on;
      if (on) title = panel.dataset.title;
    });

    if (heading) heading.textContent = title;
    if (crumb) crumb.textContent = title;
    document.title = `${title} | ${SITE_NAME}`;
    navLinks.forEach((link) => link.classList.toggle("is-active", link.dataset.nav === name));
    // Switching language keeps the visitor on the same section.
    document.querySelectorAll("[data-lang-switch]").forEach((link) => { link.hash = name; });

    if (push && location.hash !== `#${name}`) history.pushState({ tab: name }, "", `#${name}`);
    if (scroll) scrollToHub();

    current = name;
    document.dispatchEvent(new CustomEvent("hub:change", { detail: { tab: name, trigger } }));
  }

  // Once the rail pins under the header it widens into a full-bleed bar.
  const railWrap = hub.querySelector(".hub__rail-wrap");
  const headerH = header ? header.offsetHeight : 0;
  new IntersectionObserver(
    ([entry]) => {
      railWrap.classList.toggle("is-stuck", entry.intersectionRatio < 1 && entry.boundingClientRect.top <= headerH + 1);
    },
    { threshold: [1], rootMargin: `-${headerH + 1}px 0px 0px 0px` }
  ).observe(railWrap);

  // Tab clicks
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activate(tab.dataset.tab, { push: true, scroll: isPastHubTop() });
    });
  });

  // Arrow-key navigation along the rail, following the reading direction
  hub.querySelector('[role="tablist"]').addEventListener("keydown", (e) => {
    const i = tabs.findIndex((t) => t.dataset.tab === current);
    let next = null;
    if (e.key === forwardKey) next = (i + 1) % tabs.length;
    if (e.key === backKey) next = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    if (next === null) return;
    e.preventDefault();
    activate(tabs[next].dataset.tab, { push: true, focusTab: true });
  });

  // Any in-page link to a tab (header, footer, buttons inside panels)
  document.addEventListener("click", (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const name = link.hash.slice(1);
    if (!TABS.includes(name)) return;
    e.preventDefault();
    activate(name, { push: true, scroll: true, trigger: link });
  });

  // Back / forward buttons
  window.addEventListener("popstate", () => {
    const name = location.hash.slice(1);
    activate(TABS.includes(name) ? name : "about", { scroll: TABS.includes(name) });
  });

  // Initial state, honouring a shared link such as /#order
  const initial = location.hash.slice(1);
  if (TABS.includes(initial)) {
    activate(initial);
    requestAnimationFrame(() => {
      const top = hub.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0);
      window.scrollTo({ top, behavior: "auto" });
    });
  } else {
    activate("about");
  }
}
