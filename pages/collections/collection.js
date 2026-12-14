/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "../../js/api_configure.js";
import { collectionCard } from "../../js/collection_card.js";

const $collectionGrid = document.querySelector("[data-collection-grid]");
const $loader = document.querySelector("[data-loader]");
const perPage = 36;
let currentPage = 1;
let totalPage = 0;
let isLoaded = false;

const loadCollections = function (page) {
  client.collections.featured({ per_page: perPage, page }, (data) => {
    const collections = Array.isArray(data?.collections) ? data.collections : [];
    totalPage = Math.max(1, Math.ceil((data?.total_results || collections.length) / perPage));

    collections.forEach((collection) => {
      const $collectionCard = collectionCard(collection);
      $collectionGrid.appendChild($collectionCard);
    });

    isLoaded = true;
    if (page >= totalPage && $loader) $loader.style.display = "none";
  });
};

loadCollections(currentPage);

window.addEventListener("scroll", () => {
  if (
    $loader &&
    $loader.style.display !== "none" &&
    $loader.getBoundingClientRect().top < window.innerHeight * 2 &&
    currentPage < totalPage &&
    isLoaded
  ) {
    currentPage++;
    isLoaded = false;
    loadCollections(currentPage);
  }
});
