/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { favorite, getFavoriteStore } from "./favorite.js";
import { ripple } from "./utils/ripple.js";

let $lightbox = null;
let keyHandler = null;

const ensureLightbox = () => {
  if ($lightbox) return $lightbox;

  $lightbox = document.createElement("div");
  $lightbox.className = "lightbox";
  $lightbox.setAttribute("role", "dialog");
  $lightbox.setAttribute("aria-modal", "true");
  $lightbox.setAttribute("aria-label", "Media preview");
  $lightbox.innerHTML = `
    <div class="lightbox-backdrop" data-lightbox-close></div>
    <div class="lightbox-dialog">
      <div class="lightbox-header">
        <div class="lightbox-author">
          <span class="material-symbols-outlined" aria-hidden="true">photo_camera</span>
          <span class="title-small" data-lb-author></span>
        </div>
        <div class="lightbox-actions">
          <button class="icon-btn" aria-label="Toggle favorite" data-ripple data-lb-fav>
            <span class="material-symbols-outlined" aria-hidden="true">favorite</span>
            <div class="state-layer"></div>
          </button>
          <a class="btn btn-primary lightbox-download" download target="_blank" rel="noopener" data-ripple data-lb-download>
            <span class="material-symbols-outlined" aria-hidden="true">download</span>
            <span class="label-large text">Download</span>
            <div class="state-layer"></div>
          </a>
          <a class="icon-btn" aria-label="Open full detail page" title="Open detail page" data-ripple data-lb-detail>
            <span class="material-symbols-outlined" aria-hidden="true">open_in_new</span>
            <div class="state-layer"></div>
          </a>
          <button class="icon-btn" aria-label="Close preview" data-ripple data-lightbox-close>
            <span class="material-symbols-outlined" aria-hidden="true">close</span>
            <div class="state-layer"></div>
          </button>
        </div>
      </div>
      <div class="lightbox-media" data-lb-media></div>
      <div class="lightbox-footer">
        <p class="body-medium lightbox-caption" data-lb-caption></p>
        <div class="lightbox-meta" data-lb-meta></div>
      </div>
    </div>
  `;

  document.body.appendChild($lightbox);

  $lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  $lightbox.querySelectorAll("[data-ripple]").forEach((el) => ripple(el));

  return $lightbox;
};

export const closeLightbox = () => {
  if (!$lightbox) return;
  const $video = $lightbox.querySelector("video");
  if ($video) $video.pause();
  $lightbox.classList.remove("open");
  document.body.style.overflow = "";
  if (keyHandler) {
    document.removeEventListener("keydown", keyHandler);
    keyHandler = null;
  }
};

/**
 * Open high-contrast media preview lightbox
 * @param {"photos" | "videos"} type
 * @param {Object} item
 * @param {HTMLElement} [$cardFavBtn] Optional card favorite button to keep in sync
 */
export const openLightbox = (type, item, $cardFavBtn = null) => {
  const $modal = ensureLightbox();
  const root = window.location.origin;

  const $author = $modal.querySelector("[data-lb-author]");
  const $media = $modal.querySelector("[data-lb-media]");
  const $caption = $modal.querySelector("[data-lb-caption]");
  const $meta = $modal.querySelector("[data-lb-meta]");
  const $download = $modal.querySelector("[data-lb-download]");
  const $detail = $modal.querySelector("[data-lb-detail]");
  const $oldFav = $modal.querySelector("[data-lb-fav]");

  // Replace fav button node to reset previous click listener cleanly
  const $fav = $oldFav.cloneNode(true);
  $oldFav.replaceWith($fav);
  ripple($fav);

  const favStore = getFavoriteStore();
  const isFav = Boolean(favStore[type]?.[item.id]);
  $fav.classList.toggle("active", isFav);

  favorite($fav, type, item.id, item, (nowActive) => {
    if ($cardFavBtn) $cardFavBtn.classList.toggle("active", nowActive);
  });

  if (type === "photos") {
    const srcUrl = item.src?.large2x || item.src?.large || item.src?.original || "";
    const dlUrl = item.src?.original || srcUrl;
    $author.textContent = item.photographer || "Pixstock Creator";
    $caption.textContent = item.alt || "Curated stock photograph";
    $download.href = dlUrl;
    $detail.href = `${root}/pages/photos/photo_detail.html?id=${encodeURIComponent(item.id)}`;

    $media.innerHTML = `
      <img src="${srcUrl}" alt="${(item.alt || "Stock photo").replace(/"/g, "&quot;")}" class="lightbox-img" style="background-color: ${item.avg_color || "#1e293b"}">
    `;

    $meta.innerHTML = `
      <span class="meta-pill">${item.width || 1600} × ${item.height || 1067}</span>
      ${item.avg_color ? `<span class="meta-pill"><span class="color-dot" style="background:${item.avg_color}"></span>${item.avg_color}</span>` : ""}
    `;
  } else {
    const files = Array.isArray(item.video_files) ? item.video_files : [];
    const hdVideo = files.find((f) => f.quality === "hd") || files[0] || {};
    const authorName = item.user?.name || "Pixstock Creator";

    $author.textContent = authorName;
    $caption.textContent = item.alt || `Stock video by ${authorName}`;
    $download.href = hdVideo.link || "#";
    $detail.href = `${root}/pages/videos/video_detail.html?id=${encodeURIComponent(item.id)}`;

    $media.innerHTML = `
      <video poster="${item.image || ""}" controls autoplay muted playsinline class="lightbox-video">
        ${hdVideo.link ? `<source src="${hdVideo.link}" type="${hdVideo.file_type || "video/mp4"}">` : ""}
      </video>
    `;

    $meta.innerHTML = `
      <span class="meta-pill">${item.width || 1280} × ${item.height || 720}</span>
      ${item.duration ? `<span class="meta-pill">${item.duration}s</span>` : ""}
      <span class="meta-pill">${(hdVideo.quality || "HD").toUpperCase()}</span>
    `;
  }

  $modal.classList.add("open");
  document.body.style.overflow = "hidden";

  keyHandler = (e) => {
    if (e.key === "Escape") closeLightbox();
  };
  document.addEventListener("keydown", keyHandler);
};
