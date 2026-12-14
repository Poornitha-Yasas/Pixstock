/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { gridInit, updateGrid } from "../../js/utils/masonry_grid.js";
import { segment } from "../../js/segment_btn.js";
import { photoCard } from "../../js/photo_card.js";
import { videoCard } from "../../js/video_card.js";
import { getFavoriteStore } from "../../js/favorite.js";

const $favoriteSegment = document.querySelector("[data-segment='favorite']");
const $favGrid = document.querySelector("[data-fav-grid]");
let favType = "photos";

const renderEmptyState = (type) => {
  const isPhoto = type === "photos";
  const targetUrl = isPhoto ? "../photos/photos.html" : "../videos/videos.html";
  const label = isPhoto ? "photos" : "videos";

  $favGrid.innerHTML = `
    <div class="empty-state">
      <div class="empty-state-icon">
        <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
      </div>
      <h3 class="title-large">No saved ${label} yet</h3>
      <p class="body-large empty-state-text">
        Tap the heart icon on any ${isPhoto ? "photo" : "video"} to build your personal gallery.
      </p>
      <a href="${targetUrl}" class="btn btn-primary">
        <span class="label-large text">Explore ${label}</span>
        <div class="state-layer"></div>
      </a>
    </div>
  `;
};

const loadFav = function (type) {
  $favGrid.innerHTML = "";
  const favData = getFavoriteStore();
  const items = Object.values(favData[type] || {});

  if (items.length === 0) {
    renderEmptyState(type);
    return;
  }

  const favGridItem = gridInit($favGrid);

  items.forEach((item) => {
    const $card = type === "photos" ? photoCard(item) : videoCard(item);
    updateGrid($card, favGridItem.columnsHeight, favGridItem.$columns);
  });
};

if ($favoriteSegment) {
  segment($favoriteSegment, (segmentValue) => {
    favType = segmentValue;
    loadFav(favType);
  });
}

loadFav(favType);
