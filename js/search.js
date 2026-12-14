/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { ripple } from "./utils/ripple.js";
import { addEventOnElements } from "./utils/event.js";
import { segment } from "./segment_btn.js";
import { updateUrl } from "./utils/updateUrl.js";
import { urlDecode } from "./utils/urlDecode.js";

/**
 * Search view toggle in small devices
 */
const $searchTogglers = document.querySelectorAll("[data-search-toggler]");
const $searchView = document.querySelector("[data-search-view]");
const $searchField = document.querySelector("[data-search-field]");
const $searchClearBtn = document.querySelector("[data-search-clear-btn]");
const $searchSegment = document.querySelector("[data-segment='search']");
const $searchBtn = document.querySelector("[data-search-btn]");
const $searchList = document.querySelector("[data-search-list]");

if ($searchView && $searchField && $searchBtn) {
  addEventOnElements($searchTogglers, "click", () => {
    $searchView.classList.toggle("show");
    if ($searchView.classList.contains("show")) {
      $searchField.focus();
    }
  });

  /**
   * Search clear
   */
  $searchClearBtn?.addEventListener("click", () => {
    $searchField.value = "";
    $searchField.focus();
  });

  /**
   * Search type (photos / videos)
   */
  const $activeSegmentBtn = $searchSegment?.querySelector("[data-segment-btn].selected");
  window.searchType = $activeSegmentBtn?.dataset.segmentValue || "photos";

  if ($searchSegment) {
    segment($searchSegment, (segmentValue) => {
      window.searchType = segmentValue;
    });
  }

  /**
   * Search history
   */
  let searchHistory = { items: [] };

  try {
    const stored = window.localStorage.getItem("search_history");
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed?.items)) searchHistory = parsed;
    } else {
      window.localStorage.setItem("search_history", JSON.stringify(searchHistory));
    }
  } catch {
    searchHistory = { items: [] };
  }

  const updateSearchHistory = (searchValue) => {
    const existingIdx = searchHistory.items.indexOf(searchValue);
    if (existingIdx !== -1) {
      searchHistory.items.splice(existingIdx, 1);
    }
    searchHistory.items.unshift(searchValue);
    searchHistory.items = searchHistory.items.slice(0, 8);
    try {
      window.localStorage.setItem("search_history", JSON.stringify(searchHistory));
    } catch {
      // Ignore storage errors
    }
  };

  /**
   * Search submit
   */
  const submitSearch = () => {
    const searchValue = $searchField.value.trim();
    if (searchValue) {
      updateSearchHistory(searchValue);
      window.filterObj = window.filterObj || {};
      window.filterObj.query = searchValue;
      updateUrl(window.filterObj, window.searchType);
    }
  };

  $searchBtn.addEventListener("click", submitSearch);

  $searchField.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && $searchField.value.trim()) {
      submitSearch();
    } else if (e.key === "Escape") {
      $searchField.blur();
      $searchView.classList.remove("show");
    }
  });

  /**
   * Render search history items safely
   */
  const renderHistory = () => {
    if (!$searchList) return;
    $searchList.innerHTML = "";

    const items = searchHistory.items.slice(0, 6);
    if (items.length === 0) return;

    items.forEach((term) => {
      const $listItem = document.createElement("button");
      $listItem.classList.add("list-item");
      $listItem.type = "button";

      const $icon = document.createElement("span");
      $icon.className = "material-symbols-outlined leading-icon";
      $icon.setAttribute("aria-hidden", "true");
      $icon.textContent = "history";

      const $text = document.createElement("span");
      $text.className = "body-large text";
      $text.textContent = term;

      const $stateLayer = document.createElement("div");
      $stateLayer.className = "state-layer";

      $listItem.append($icon, $text, $stateLayer);
      ripple($listItem);

      $listItem.addEventListener("click", () => {
        $searchField.value = term;
        submitSearch();
      });

      $searchList.appendChild($listItem);
    });
  };

  renderHistory();

  /**
   * Show searched value in search field after reload
   */
  const search = urlDecode(window.location.search.slice(1));
  if (search.query) $searchField.value = search.query;
}
