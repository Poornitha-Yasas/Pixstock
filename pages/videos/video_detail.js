/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { client } from "../../js/api_configure.js";
import { ripple } from "../../js/utils/ripple.js";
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
 * Parse video ID & initialize favorite button
 */
const params = urlDecode(window.location.search.slice(1));
const videoId = params.id || "pxv-201";
const favoriteVideos = getFavoriteStore().videos;
const $favoriteBtn = document.querySelector("[data-add-favorite]");

if ($favoriteBtn) {
  $favoriteBtn.classList.toggle("active", Boolean(favoriteVideos[videoId]));
}

/**
 * Render video detail data
 */
const $detailWrapper = document.querySelector("[data-detail-wrapper]");
const $downloadLink = document.querySelector("[data-download-link]");
const $downloadMenu = document.querySelector("[data-download-menu]");

client.videos.detail(videoId, (data) => {
  const {
    width = 1280,
    height = 720,
    duration,
    image = "",
    user = {},
    video_files = []
  } = data || {};

  if ($favoriteBtn) {
    favorite($favoriteBtn, "videos", videoId, data);
  }

  const author = String(user?.name || "Pixstock Creator")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const hdVideo =
    video_files.find((item) => item.quality === "hd") ||
    video_files[0] ||
    { file_type: "video/mp4", link: "" };

  const { file_type, link } = hdVideo;

  document.title = `Video by ${author} — Pixstock`;

  if ($downloadLink) {
    $downloadLink.href = link || "#";
  }

  if ($downloadMenu) {
    $downloadMenu.innerHTML = "";
    video_files.forEach((item) => {
      const $item = document.createElement("a");
      $item.href = item.link;
      $item.setAttribute("download", "");
      $item.target = "_blank";
      $item.rel = "noopener";
      $item.className = "menu-item";
      $item.setAttribute("data-ripple", "");
      $item.innerHTML = `
        <span class="label-large text">${(item.quality || "HD").toUpperCase()}</span>
        <span class="label-large trailing-text">${item.width || width}×${item.height || height}</span>
        <div class="state-layer"></div>
      `;
      ripple($item);
      $downloadMenu.appendChild($item);
    });
  }

  if ($detailWrapper) {
    $detailWrapper.innerHTML = `
      <div class="detail-banner" style="aspect-ratio: ${width} / ${height};">
        <video poster="${image}" controls playsinline class="img-cover" data-video>
          ${link ? `<source src="${link}" type="${file_type || "video/mp4"}">` : ""}
        </video>
      </div>

      <div class="detail-meta-bar">
        <p class="title-small">Video by <span class="color-primary">${author}</span></p>
        <div class="lightbox-meta">
          <span class="meta-pill">${width} × ${height}</span>
          ${duration ? `<span class="meta-pill">${duration}s</span>` : ""}
        </div>
      </div>
    `;
  }
});
