/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "../../js/api_configure.js";
import { gridInit, updateGrid } from "../../js/utils/masonry_grid.js";
import { photoCard } from "../../js/photo_card.js";
import { videoCard } from "../../js/video_card.js";
import { urlDecode } from "../../js/utils/urlDecode.js";

const $collectionGrid = document.querySelector("[data-collection-grid]");
const $title = document.querySelector("[data-title]");
const $loader = document.querySelector("[data-loader]");
const collectionGrid = gridInit($collectionGrid);
const perPage = 30;
let currentPage = 1;
let totalPage = 0;
let isLoaded = true;

const collectionObj = urlDecode(window.location.search.slice(1));
const collectionTitle = collectionObj.title || "Featured";
const collectionId = collectionObj.collectionId || "pxc-minimal-arch";

if ($title) $title.textContent = `${collectionTitle} collection`;
document.title = `${collectionTitle} collection — Pixstock`;

const loadCollection = function (page) {
  client.collections.detail(collectionId, { per_page: perPage, page }, (data) => {
    const media = Array.isArray(data?.media) ? data.media : [];
    totalPage = Math.max(1, Math.ceil((data?.total_results || media.length) / perPage));

    media.forEach((item) => {
      let $card = null;
      const mediaType = (item.type || "").toLowerCase();

      if (mediaType === "photo") {
        $card = photoCard(item);
      } else if (mediaType === "video") {
        $card = videoCard(item);
      }

      if ($card) {
        updateGrid($card, collectionGrid.columnsHeight, collectionGrid.$columns);
      }
    });

    isLoaded = true;
    if (page >= totalPage && $loader) $loader.style.display = "none";
  });
};

loadCollection(currentPage);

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
    loadCollection(currentPage);
  }
});
