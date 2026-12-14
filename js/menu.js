/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { addEventOnElements } from "./utils/event.js";

/**
 * Add dropdown menu functionality with outside-click dismissal
 * @param {HTMLElement} $menuWrapper
 * @param {Function} [callback]
 */
export const menu = function ($menuWrapper, callback) {
  const $menu = $menuWrapper.querySelector("[data-menu]");
  const $menuTogglers = $menuWrapper.querySelectorAll("[data-menu-toggler]");
  const $menuItems = $menuWrapper.querySelectorAll("[data-menu-item]");

  if (!$menu) return;

  addEventOnElements($menuTogglers, "click", (e) => {
    e.stopPropagation();
    document.querySelectorAll("[data-menu].expanded").forEach(($openMenu) => {
      if ($openMenu !== $menu) $openMenu.classList.remove("expanded");
    });
    $menu.classList.toggle("expanded");
  });

  addEventOnElements($menuItems, "click", function () {
    $menu.classList.remove("expanded");
    if (callback) callback(this.dataset.menuItem);
  });

  document.addEventListener("click", (e) => {
    if (!$menuWrapper.contains(e.target)) {
      $menu.classList.remove("expanded");
    }
  });
};
