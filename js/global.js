/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { ripple } from "./utils/ripple.js";
import { addEventOnElements } from "./utils/event.js";
import { urlDecode } from "./utils/urlDecode.js";
import { getFavoriteStore } from "./favorite.js";

/**
 * Header on-scroll state
 */
const $header = document.querySelector("[data-header]");
if ($header) {
  window.addEventListener("scroll", () => {
    $header.classList[window.scrollY > 32 ? "add" : "remove"]("active");
  });
}

/**
 * Add ripple effect
 */
const $rippleElems = document.querySelectorAll("[data-ripple]");
$rippleElems.forEach(($rippleElem) => ripple($rippleElem));

/**
 * Navbar toggle for mobile screen
 */
const $navTogglers = document.querySelectorAll("[data-nav-toggler]");
const $navbar = document.querySelector("[data-navigation]");
const $scrim = document.querySelector("[data-scrim]");

if ($navbar && $scrim) {
  addEventOnElements($navTogglers, "click", function () {
    $navbar.classList.toggle("show");
    $scrim.classList.toggle("active");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $navbar.classList.contains("show")) {
      $navbar.classList.remove("show");
      $scrim.classList.remove("active");
    }
  });
}

/**
 * Filter functionality state restored from URL query parameters
 */
window.filterObj = {};

if (window.location.search.slice(1)) {
  const search = urlDecode(window.location.search.slice(1));

  Object.entries(search).forEach(([filterKey, filterValue]) => {
    window.filterObj[filterKey] = filterValue;

    if (filterKey !== "query") {
      const $filterItem = document.querySelector(`[data-filter="${filterKey}"]`);
      $filterItem?.querySelector("[data-filter-chip]")?.classList.add("selected");

      const $filterValueEl = $filterItem?.querySelector("[data-filter-value]");
      if ($filterValueEl) $filterValueEl.textContent = filterValue;
    }
  });
}

/**
 * Ensure favorite object exists in localStorage
 */
getFavoriteStore();
