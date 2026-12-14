/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { ripple } from "./utils/ripple.js";
import { favorite, getFavoriteStore } from "./favorite.js";
import { hoverOnPlay } from "./utils/hoverOnPlay.js";
import { openLightbox } from "./lightbox.js";

/**
 * Create video card
 * @param {Object} video Video object
 * @returns {HTMLElement}
 */
export const videoCard = (video) => {
  const root = window.location.origin;

  const {
    height = 720,
    width = 1280,
    id,
    image = "",
    duration,
    user = {},
    video_files = []
  } = video;

  const sdVideo =
    video_files.find((item) => item.quality === "sd" && item.width < 1000) ||
    video_files.find((item) => item.quality === "sd") ||
    video_files[0] ||
    { file_type: "video/mp4", link: "" };

  const { file_type, link } = sdVideo;
  const authorName = String(user?.name || "Pixstock Creator")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const $card = document.createElement("div");
  $card.classList.add("card", "grid-item", "video");

  const favoriteObj = getFavoriteStore();

  $card.innerHTML = `
    <div class="card-banner" style="--width: ${width}; --height: ${height}">
      <video poster="${image}" muted loop playsinline preload="none" class="img-cover" data-video>
        ${link ? `<source src="${link}" type="${file_type || "video/mp4"}">` : ""}
      </video>
    </div>

    <div class="card-content">
      <span class="card-author label-medium">${authorName}</span>

      <div class="card-actions">
        <button class="icon-btn small preview-btn" aria-label="Quick preview" title="Quick preview" data-ripple data-preview-btn>
          <span class="material-symbols-outlined" aria-hidden="true">open_in_full</span>
          <div class="state-layer"></div>
        </button>

        <button class="icon-btn small ${favoriteObj.videos[id] ? "active" : ""}" aria-label="Add to favorite" title="Save to favorites" data-ripple data-favorite-btn>
          <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
          <div class="state-layer"></div>
        </button>
      </div>
    </div>

    <span class="card-badge" data-card-badge>
      <span class="material-symbols-outlined" aria-hidden="true">play_arrow</span>
      ${duration ? `<span class="badge-duration">${duration}s</span>` : ""}
    </span>

    <a href="${root}/pages/videos/video_detail.html?id=${encodeURIComponent(id)}" class="state-layer" aria-label="View video by ${authorName}"></a>
  `;

  $card.querySelectorAll("[data-ripple]").forEach(($el) => ripple($el));
  ripple($card);

  const $favoriteBtn = $card.querySelector("[data-favorite-btn]");
  favorite($favoriteBtn, "videos", id, video);

  const $previewBtn = $card.querySelector("[data-preview-btn]");
  $previewBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox("videos", video, $favoriteBtn);
  });

  hoverOnPlay($card);

  return $card;
};
