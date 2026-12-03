/* Western Foulath – entry point.
   Modules that listen for "hub:change" are set up before the hub itself,
   so they also receive the initial tab (e.g. a shared /#order link). */

import { initNav } from "./modules/nav.js";
import { initCarousel } from "./modules/carousel.js";
import { initCatalog } from "./modules/catalog.js";
import { initOrder } from "./modules/order.js";
import { initCareers } from "./modules/careers.js";
import { initHub } from "./modules/hub.js";

initNav();
initCarousel();
initCatalog();
initOrder();
initCareers();
initHub();

const year = document.querySelector("[data-year]");
if (year) year.textContent = new Date().getFullYear();
