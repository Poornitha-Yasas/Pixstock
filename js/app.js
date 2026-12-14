/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "./api_configure.js";
import { photoCard } from "./photo_card.js";
import { gridInit, updateGrid } from "./utils/masonry_grid.js";
import { videoCard } from "./video_card.js";
import { collectionCard } from "./collection_card.js";

/**
 * Render curated or category-filtered photos on home page
 */
const $photoGrid = document.querySelector("[data-photo-grid]");
const $categoryChips = document.querySelectorAll("[data-category-chip]");

const loadHomePhotos = (category = "all") => {
  if (!$photoGrid) return;
  $photoGrid.innerHTML = `<div class="skeleton"></div>`.repeat(12);

  const onData = (data) => {
    $photoGrid.innerHTML = "";
    const photoGrid = gridInit($photoGrid);
    const photos = Array.isArray(data?.photos) ? data.photos : [];

    photos.forEach((photo) => {
      const $photoCard = photoCard(photo);
      updateGrid($photoCard, photoGrid.columnsHeight, photoGrid.$columns);
    });
  };

  if (category && category !== "all") {
    client.photos.search({ query: category, page: 1, per_page: 20 }, onData);
  } else {
    client.photos.curated({ page: 1, per_page: 20 }, onData);
  }
};

$categoryChips.forEach(($chip) => {
  $chip.addEventListener("click", () => {
    $categoryChips.forEach((c) => c.classList.remove("active"));
    $chip.classList.add("active");
    loadHomePhotos($chip.dataset.categoryChip);
  });
});

loadHomePhotos("all");

/**
 * Render popular videos on home page
 */
const $videoGrid = document.querySelector("[data-video-grid]");

if ($videoGrid) {
  $videoGrid.innerHTML = `<div class="skeleton"></div>`.repeat(10);

  client.videos.popular({ per_page: 16 }, (data) => {
    $videoGrid.innerHTML = "";
    const videoGrid = gridInit($videoGrid);
    const videos = Array.isArray(data?.videos) ? data.videos : [];

    videos.forEach((video) => {
      const $videoCard = videoCard(video);
      updateGrid($videoCard, videoGrid.columnsHeight, videoGrid.$columns);
    });
  });
}

/**
 * Render featured collections on home page
 */
const $collectionGrid = document.querySelector("[data-collection-grid]");

if ($collectionGrid) {
  client.collections.featured({ per_page: 12 }, (data) => {
    $collectionGrid.innerHTML = "";
    const collections = Array.isArray(data?.collections) ? data.collections : [];

    collections.forEach((collection) => {
      const $collectionCard = collectionCard(collection);
      $collectionGrid.appendChild($collectionCard);
    });
  });
}
