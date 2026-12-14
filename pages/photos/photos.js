/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "../../js/api_configure.js";
import { gridInit, updateGrid } from "../../js/utils/masonry_grid.js";
import { photoCard } from "../../js/photo_card.js";
import { updateUrl } from "../../js/utils/updateUrl.js";
import { urlDecode } from "../../js/utils/urlDecode.js";
import { filter } from "../../js/filter.js";

/**
 * Show filter bar
 */
const $filterBar = document.querySelector("[data-filter-bar]");
if ($filterBar) $filterBar.style.display = "flex";

/**
 * Init filter dropdowns
 */
const $filterWrappers = document.querySelectorAll("[data-filter]");
$filterWrappers.forEach(($filterWrapper) => {
  filter($filterWrapper, window.filterObj, (newObj) => {
    window.filterObj = newObj;
    updateUrl(newObj, "photos");
  });
});

/**
 * Quick category chips
 */
const $categoryChips = document.querySelectorAll("[data-category-chip]");
const searchUrl = window.location.search.slice(1);
const searchObj = searchUrl ? urlDecode(searchUrl) : null;
const hasFilters = Boolean(searchObj && Object.keys(searchObj).length > 0);
const activeQuery = (searchObj?.query || "").toLowerCase();

$categoryChips.forEach(($chip) => {
  const val = $chip.dataset.categoryChip;
  if ((!activeQuery && val === "all") || (activeQuery && activeQuery === val)) {
    $chip.classList.add("active");
  } else {
    $chip.classList.remove("active");
  }

  $chip.addEventListener("click", () => {
    const nextFilter = { ...window.filterObj };
    if (val === "all") {
      delete nextFilter.query;
    } else {
      nextFilter.query = val;
    }
    updateUrl(nextFilter, "photos");
  });
});

/**
 * Render curated or searched photos
 */
const $photoGrid = document.querySelector("[data-photo-grid]");
const $title = document.querySelector("[data-title]");
const $loader = document.querySelector("[data-loader]");
const photoGrid = gridInit($photoGrid);
const perPage = 30;
let currentPage = 1;
let totalPage = 0;
let isLoaded = true;

const title = searchObj?.query ? `${searchObj.query} photos` : "Curated photos";
if ($title) $title.textContent = title;
document.title = `${title} — Pixstock`;

const renderPhotos = function (page) {
  const method = hasFilters ? "search" : "curated";
  const params = hasFilters
    ? { query: searchObj.query || "all", ...searchObj, per_page: perPage, page }
    : { per_page: perPage, page };

  client.photos[method](params, (data) => {
    const photos = Array.isArray(data?.photos) ? data.photos : [];
    totalPage = Math.max(1, Math.ceil((data?.total_results || photos.length) / perPage));

    photos.forEach((photo) => {
      const $photoCard = photoCard(photo);
      updateGrid($photoCard, photoGrid.columnsHeight, photoGrid.$columns);
    });

    isLoaded = true;
    if (page >= totalPage && $loader) $loader.style.display = "none";
  });
};

renderPhotos(currentPage);

/**
 * Infinite scroll
 */
window.addEventListener("scroll", function () {
  if (
    $loader &&
    $loader.style.display !== "none" &&
    $loader.getBoundingClientRect().top < window.innerHeight * 2 &&
    currentPage < totalPage &&
    isLoaded
  ) {
    currentPage++;
    isLoaded = false;
    renderPhotos(currentPage);
  }
});
