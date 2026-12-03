/* Partners carousel: infinite loop with autoplay and arrow controls. */

const AUTOPLAY_MS = 3000;

function perView() {
  const w = window.innerWidth;
  if (w < 600) return 2;
  if (w < 1024) return 4;
  return 6;
}

export function initCarousel() {
  const root = document.querySelector(".partners");
  if (!root) return;

  const viewport = root.querySelector(".partners__viewport");
  const track = root.querySelector(".partners__track");
  const count = track.children.length;
  let index = 0;
  let timer = null;

  // Clone the full set once so the loop can wrap seamlessly.
  [...track.children].forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone);
  });

  function render(animate) {
    track.style.transition = animate ? "" : "none";
    track.style.setProperty("--per-view", perView());
    const step = viewport.clientWidth / perView();
    track.style.transform = `translateX(${-index * step}px)`;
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
  track.addEventListener("transitionend", () => {
    if (index >= count) {
      index -= count;
      render(false);
    }
  });

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    timer = window.setInterval(next, AUTOPLAY_MS);
  };

  root.querySelector(".partners__arrow--next").addEventListener("click", () => { next(); start(); });
  root.querySelector(".partners__arrow--prev").addEventListener("click", () => { prev(); start(); });
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);
  window.addEventListener("resize", () => render(false));

  render(false);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) start();
}
