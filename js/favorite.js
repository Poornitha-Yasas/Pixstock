/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "./api_configure.js";

const DEFAULT_STORE = { photos: {}, videos: {} };

export const getFavoriteStore = () => {
  try {
    const raw = window.localStorage.getItem("favorite");
    if (!raw) {
      window.localStorage.setItem("favorite", JSON.stringify(DEFAULT_STORE));
      return { photos: {}, videos: {} };
    }
    const parsed = JSON.parse(raw);
    return {
      photos: parsed?.photos && typeof parsed.photos === "object" ? parsed.photos : {},
      videos: parsed?.videos && typeof parsed.videos === "object" ? parsed.videos : {}
    };
  } catch {
    return { photos: {}, videos: {} };
  }
};

export const saveFavoriteStore = (store) => {
  try {
    window.localStorage.setItem("favorite", JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
};

let toastTimeout = null;
const showToast = (message) => {
  let $toast = document.querySelector("[data-pixstock-toast]");
  if (!$toast) {
    $toast = document.createElement("div");
    $toast.className = "pixstock-toast";
    $toast.setAttribute("data-pixstock-toast", "");
    $toast.setAttribute("role", "status");
    $toast.setAttribute("aria-live", "polite");
    document.body.appendChild($toast);
  }
  $toast.textContent = message;
  $toast.classList.add("show");
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    $toast.classList.remove("show");
  }, 2200);
};

/**
 * Add to favorite or remove from favorite
 * @param {HTMLElement} $element
 * @param {"photos"|"videos"} type
 * @param {string|number} id
 * @param {Object|null} [itemData] Optional full item object to save without extra fetch
 * @param {Function|null} [onChange] Optional callback(isActive)
 */
export const favorite = ($element, type, id, itemData = null, onChange = null) => {
  if (!$element) return;

  $element.addEventListener("click", (e) => {
    e.stopPropagation();
    $element.setAttribute("disabled", "");

    const favoriteObj = getFavoriteStore();

    if (favoriteObj[type][id]) {
      $element.classList.remove("active");
      $element.removeAttribute("disabled");
      delete favoriteObj[type][id];
      saveFavoriteStore(favoriteObj);
      showToast("Removed from Favorites");
      if (typeof onChange === "function") onChange(false);
    } else if (itemData) {
      $element.classList.add("active");
      $element.removeAttribute("disabled");
      favoriteObj[type][id] = itemData;
      saveFavoriteStore(favoriteObj);
      showToast("Saved to Favorites");
      if (typeof onChange === "function") onChange(true);
    } else {
      client[type].detail(id, (data) => {
        $element.classList.add("active");
        $element.removeAttribute("disabled");
        favoriteObj[type][id] = data;
        saveFavoriteStore(favoriteObj);
        showToast("Saved to Favorites");
        if (typeof onChange === "function") onChange(true);
      });
    }
  });
};
