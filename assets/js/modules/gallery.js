/* Product photo gallery: a full-screen <dialog> with previous/next, thumbnails,
   keyboard arrows (follow the reading direction), swipe, and Esc to close.
   Photos from Wikimedia Commons show their credit under the image. */

import { L, isRTL, forwardKey, backKey } from "../i18n.js";
import { creditFor } from "../data/photo-credits.js";
import { productEnquiryLink } from "./whatsapp.js";

let dialog = null;
let state = { product: null, index: 0 };

function build() {
  dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.setAttribute("aria-labelledby", "lightbox-title");
  dialog.innerHTML = `
    <div class="lightbox__bar">
      <h2 class="lightbox__title" id="lightbox-title"></h2>
      <p class="lightbox__counter" dir="ltr" aria-live="polite"></p>
      <button type="button" class="lightbox__close" data-close aria-label="${L("إغلاق المعرض", "Close gallery")}">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
    </div>
    <div class="lightbox__stage">
      <button type="button" class="lightbox__nav" data-step="-1" aria-label="${L("الصورة السابقة", "Previous photo")}">
        <i class="fa-solid fa-chevron-${isRTL ? "right" : "left"}" aria-hidden="true"></i>
      </button>
      <figure class="lightbox__figure">
        <img class="lightbox__img" alt="">
        <figcaption class="lightbox__credit"></figcaption>
      </figure>
      <button type="button" class="lightbox__nav" data-step="1" aria-label="${L("الصورة التالية", "Next photo")}">
        <i class="fa-solid fa-chevron-${isRTL ? "left" : "right"}" aria-hidden="true"></i>
      </button>
    </div>
    <div class="lightbox__footer">
      <ul class="lightbox__thumbs"></ul>
      <a class="btn btn--whatsapp lightbox__ask" target="_blank" rel="noopener">
        <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>${L("اسأل عبر واتساب", "Ask on WhatsApp")}
      </a>
    </div>`;
  document.body.appendChild(dialog);

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.closest("[data-close]")) dialog.close();
    const step = e.target.closest("[data-step]");
    if (step) show(state.index + Number(step.dataset.step));
    const thumb = e.target.closest("[data-thumb]");
    if (thumb) show(Number(thumb.dataset.thumb));
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === forwardKey) show(state.index + 1);
    if (e.key === backKey) show(state.index - 1);
  });

  // Swipe on touch screens: swiping towards the reading start shows the next photo.
  let startX = null;
  const stage = dialog.querySelector(".lightbox__stage");
  stage.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  stage.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 50) return;
    const forward = isRTL ? dx > 0 : dx < 0;
    show(state.index + (forward ? 1 : -1));
  });

  dialog.addEventListener("close", () => document.body.classList.remove("has-lightbox"));
}

function showCredit(src) {
  const caption = dialog.querySelector(".lightbox__credit");
  const credit = creditFor(src);
  caption.hidden = !credit;
  if (!credit) return;
  caption.innerHTML = `${L("الصورة", "Photo")}: <span dir="ltr"><a href="${credit.source}" target="_blank" rel="noopener">${credit.author}, ${credit.license}</a>, Wikimedia Commons</span>`;
}

function show(index) {
  const { images, name } = state.product;
  state.index = (index + images.length) % images.length;

  const img = dialog.querySelector(".lightbox__img");
  img.src = images[state.index];
  img.alt = L(`${name} – صورة ${state.index + 1}`, `${name} – photo ${state.index + 1}`);
  showCredit(images[state.index]);
  dialog.querySelector(".lightbox__counter").textContent = `${state.index + 1} / ${images.length}`;
  dialog.querySelectorAll("[data-thumb]").forEach((t, i) => {
    t.setAttribute("aria-current", String(i === state.index));
  });
  dialog.querySelector("[aria-current='true']")?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

export function openGallery(product, index = 0) {
  if (!product?.images?.length) return;
  if (!dialog) build();
  state = { product, index };

  dialog.classList.toggle("is-single", product.images.length === 1);
  dialog.querySelector(".lightbox__title").textContent = product.name;
  dialog.querySelector(".lightbox__thumbs").innerHTML = product.images
    .map(
      (src, i) => `
      <li><button type="button" data-thumb="${i}" aria-label="${L("الصورة", "Photo")} ${i + 1}">
        <img src="${src}" alt="" loading="lazy">
      </button></li>`
    )
    .join("");

  dialog.querySelector(".lightbox__ask").href = productEnquiryLink(product);
  show(index);
  document.body.classList.add("has-lightbox");
  dialog.showModal();
}
