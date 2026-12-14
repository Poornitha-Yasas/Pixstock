/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { ripple } from "./utils/ripple.js";
import { favorite, getFavoriteStore } from "./favorite.js";
import { openLightbox } from "./lightbox.js";

const LOCAL_FALLBACK_IMG = new URL("../assets/images/photo-banner-1.jpg", import.meta.url).href;

/**
 * Create photo card
 * @param {Object} photo Photo object
 * @returns {HTMLElement}
 */
export const photoCard = (photo) => {
  const root = window.location.origin;

  const {
    alt = "Stock photograph",
    avg_color: backdropColor = "#1e293b",
    width = 1200,
    height = 1500,
    id,
    photographer = "Pixstock Creator",
    src = {}
  } = photo;

  const large = src.large || src.medium || src.original || LOCAL_FALLBACK_IMG;

  const $card = document.createElement("div");
  $card.classList.add("card", "grid-item");
  $card.style.backgroundColor = backdropColor;

  const favoriteObj = getFavoriteStore();
  const safeAlt = String(alt).replace(/"/g, "&quot;");
  const safePhotographer = String(photographer).replace(/</g, "&lt;").replace(/>/g, "&gt;");

  $card.innerHTML = `
    <figure class="card-banner" style="--width: ${width}; --height: ${height};">
      <img src="${large}" width="${width}" height="${height}" loading="lazy" alt="${safeAlt}"
        class="img-cover">
    </figure>

    <div class="card-content">
      <span class="card-author label-medium">${safePhotographer}</span>

      <div class="card-actions">
        <button class="icon-btn small preview-btn" aria-label="Quick preview" title="Quick preview" data-ripple data-preview-btn>
          <span class="material-symbols-outlined" aria-hidden="true">open_in_full</span>
          <div class="state-layer"></div>
        </button>

        <button class="icon-btn small ${favoriteObj.photos[id] ? "active" : ""}" aria-label="Add to favorite" title="Save to favorites" data-ripple data-favorite-btn>
          <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
          <div class="state-layer"></div>
        </button>
      </div>
    </div>

    <a href="${root}/pages/photos/photo_detail.html?id=${encodeURIComponent(id)}" class="state-layer" aria-label="View photo details: ${safeAlt}"></a>
  `;

  const $cardBanner = $card.querySelector("img");
  $cardBanner.style.opacity = 0;

  const revealImg = () => {
    $cardBanner.animate({ opacity: 1 }, { duration: 350, fill: "forwards" });
  };

  if ($cardBanner.complete && $cardBanner.naturalWidth > 0) {
    revealImg();
  } else {
    $cardBanner.addEventListener("load", revealImg, { once: true });
    $cardBanner.addEventListener(
      "error",
      () => {
        if ($cardBanner.src !== LOCAL_FALLBACK_IMG) {
          $cardBanner.src = LOCAL_FALLBACK_IMG;
        }
        revealImg();
      },
      { once: true }
    );
  }

  $card.querySelectorAll("[data-ripple]").forEach(($el) => ripple($el));
  ripple($card);

  const $favoriteBtn = $card.querySelector("[data-favorite-btn]");
  favorite($favoriteBtn, "photos", id, photo);

  const $previewBtn = $card.querySelector("[data-preview-btn]");
  $previewBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openLightbox("photos", photo, $favoriteBtn);
  });

  return $card;
};
