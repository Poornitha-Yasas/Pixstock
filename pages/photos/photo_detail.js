/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "../../js/api_configure.js";
import { ripple } from "../../js/utils/ripple.js";
import { gridInit, updateGrid } from "../../js/utils/masonry_grid.js";
import { photoCard } from "../../js/photo_card.js";
import { menu } from "../../js/menu.js";
import { favorite, getFavoriteStore } from "../../js/favorite.js";
import { urlDecode } from "../../js/utils/urlDecode.js";

/**
 * Add ripple effect
 */
document.querySelectorAll("[data-ripple]").forEach(($el) => ripple($el));

/**
 * Menu toggle
 */
document.querySelectorAll("[data-menu-wrapper]").forEach(($menuWrapper) => {
  menu($menuWrapper);
});

/**
 * Header on-scroll state
 */
const $header = document.querySelector("[data-header]");
if ($header) {
  window.addEventListener("scroll", () => {
    $header.classList[window.scrollY > 32 ? "add" : "remove"]("active");
  });
}

/**
 * Parse photo ID & initialize favorite button
 */
const params = urlDecode(window.location.search.slice(1));
const photoId = params.id || "px-101";
const favoritePhotos = getFavoriteStore().photos;
const $favoriteBtn = document.querySelector("[data-add-favorite]");

if ($favoriteBtn) {
  $favoriteBtn.classList.toggle("active", Boolean(favoritePhotos[photoId]));
}

/**
 * Render photo detail data
 */
const $detailWrapper = document.querySelector("[data-detail-wrapper]");
const $downloadLink = document.querySelector("[data-download-link]");
const $downloadMenu = document.querySelector("[data-download-menu]");
const $photoGrid = document.querySelector("[data-photo-grid]");
const $loader = document.querySelector("[data-loader]");
const photoGrid = $photoGrid ? gridInit($photoGrid) : null;

const loadSimilar = function (data) {
  const photos = Array.isArray(data?.photos) ? data.photos : [];
  if (photos.length === 0) {
    if ($loader) $loader.style.display = "none";
    if ($photoGrid) $photoGrid.innerHTML = `<p class="body-large empty-note">No similar photos found.</p>`;
    return;
  }

  photos.forEach((photo) => {
    if (String(photo.id) === String(photoId)) return;
    const $card = photoCard(photo);
    updateGrid($card, photoGrid.columnsHeight, photoGrid.$columns);
  });

  if ($loader) $loader.style.display = "none";
};

client.photos.detail(photoId, (data) => {
  const {
    avg_color = "#1e293b",
    height = 1067,
    width = 1600,
    photographer = "Pixstock Creator",
    alt = "Stock photograph",
    src = {}
  } = data || {};

  if ($favoriteBtn) {
    favorite($favoriteBtn, "photos", photoId, data);
  }

  document.title = `${alt} — Pixstock`;

  if ($downloadLink) {
    $downloadLink.href = src.original || src.large2x || src.large || "#";
  }

  if ($downloadMenu) {
    $downloadMenu.innerHTML = "";
    Object.entries(src).forEach(([key, value]) => {
      const $item = document.createElement("a");
      $item.href = value;
      $item.setAttribute("download", "");
      $item.target = "_blank";
      $item.rel = "noopener";
      $item.className = "menu-item";
      $item.setAttribute("data-ripple", "");
      $item.setAttribute("data-menu-item", "");
      $item.innerHTML = `
        <span class="label-large text">${key}</span>
        <div class="state-layer"></div>
      `;
      ripple($item);
      $downloadMenu.appendChild($item);
    });
  }

  const safeAlt = String(alt).replace(/"/g, "&quot;");
  const safeAuthor = String(photographer).replace(/</g, "&lt;").replace(/>/g, "&gt;");

  if ($detailWrapper) {
    $detailWrapper.innerHTML = `
      <figure class="detail-banner" style="aspect-ratio: ${width} / ${height}; background-color: ${avg_color}">
        <img src="${src.large2x || src.large || src.original}" width="${width}" height="${height}" alt="${safeAlt}" class="img-cover">
      </figure>

      <div class="detail-meta-bar">
        <p class="title-small">Photograph by <span class="color-primary">${safeAuthor}</span></p>
        <div class="lightbox-meta">
          <span class="meta-pill">${width} × ${height}</span>
          <span class="meta-pill"><span class="color-dot" style="background:${avg_color}"></span>${avg_color}</span>
        </div>
      </div>
    `;

    const $detailImg = $detailWrapper.querySelector("img");
    $detailImg.style.opacity = 0;

    const onImgReady = () => {
      $detailImg.animate({ opacity: 1 }, { duration: 350, fill: "forwards" });
      if (alt) {
        client.photos.search({ query: alt.split(" ").slice(0, 3).join(" "), page: 1, per_page: 24 }, loadSimilar);
      } else {
        client.photos.curated({ page: 1, per_page: 18 }, loadSimilar);
      }
    };

    if ($detailImg.complete && $detailImg.naturalWidth > 0) {
      onImgReady();
    } else {
      $detailImg.addEventListener("load", onImgReady, { once: true });
      $detailImg.addEventListener("error", onImgReady, { once: true });
    }
  }
});
