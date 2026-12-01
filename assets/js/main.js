/* Western Foulath – site behaviour
   1. Mobile navigation
   2. Partners carousel (infinite loop, autoplay)
   3. Footer year
*/
(function () {
  "use strict";

  /* ---------- 1. Mobile navigation ---------- */
  function initNav() {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    }

    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });

    // On small screens the dropdown parent opens its submenu instead of navigating.
    var mobile = window.matchMedia("(max-width: 860px)");
    nav.querySelectorAll(".has-dropdown > a").forEach(function (link) {
      link.addEventListener("click", function (e) {
        if (!mobile.matches) return;
        e.preventDefault();
        link.parentElement.classList.toggle("is-open");
      });
    });

    // Close the menu after picking a destination.
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (link.parentElement.classList.contains("has-dropdown") && mobile.matches) return;
        setOpen(false);
      });
    });
  }

  /* ---------- 2. Partners carousel ---------- */
  function initCarousel() {
    var root = document.querySelector(".partners");
    if (!root) return;

    var viewport = root.querySelector(".partners__viewport");
    var track = root.querySelector(".partners__track");
    var originals = Array.prototype.slice.call(track.children);
    var count = originals.length;
    var index = 0;
    var timer = null;
    var AUTOPLAY_MS = 3000;

    // Clone the full set once so the loop can wrap seamlessly.
    originals.forEach(function (item) {
      var clone = item.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      track.appendChild(clone);
    });

    function perView() {
      var w = window.innerWidth;
      if (w < 600) return 2;
      if (w < 1024) return 4;
      return 6;
    }

    function render(animate) {
      track.style.transition = animate ? "" : "none";
      track.style.setProperty("--per-view", perView());
      viewport.style.setProperty("--per-view", perView());
      var step = viewport.clientWidth / perView();
      track.style.transform = "translateX(" + -index * step + "px)";
    }

    function next() {
      index += 1;
      render(true);
    }

    function prev() {
      if (index === 0) {
        index = count;
        render(false);
        void track.offsetWidth; // flush so the jump is not animated
      }
      index -= 1;
      render(true);
    }

    // After sliding into the clone set, jump back to the matching original.
    track.addEventListener("transitionend", function () {
      if (index >= count) {
        index -= count;
        render(false);
      }
    });

    function start() {
      stop();
      timer = window.setInterval(next, AUTOPLAY_MS);
    }
    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
    }

    root.querySelector(".partners__arrow--next").addEventListener("click", function () { next(); start(); });
    root.querySelector(".partners__arrow--prev").addEventListener("click", function () { prev(); start(); });
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    window.addEventListener("resize", function () { render(false); });

    render(false);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
  }

  /* ---------- 3. Footer year ---------- */
  function initYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initNav();
    initCarousel();
    initYear();
  });
})();
