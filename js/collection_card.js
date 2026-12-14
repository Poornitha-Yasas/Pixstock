/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { ripple } from "./utils/ripple.js";

/**
 * Create collection card
 * @param {Object} collection Collection object
 * @returns {HTMLElement}
 */
export const collectionCard = (collection) => {
  const root = window.location.origin;

  const {
    id,
    title = "Curated Collection",
    description = "",
    media_count = 0
  } = collection;

  const safeTitle = String(title).replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeDesc = String(description).replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const $card = document.createElement("div");
  $card.classList.add("grid-card", "two-line", "list-item");
  $card.setAttribute("title", title);

  $card.innerHTML = `
    <div class="collection-card-body">
      <div class="collection-card-icon">
        <span class="material-symbols-outlined" aria-hidden="true">auto_awesome_mosaic</span>
      </div>
      <div class="collection-card-meta">
        <h3 class="body-large">${safeTitle}</h3>
        ${safeDesc ? `<p class="body-small collection-desc">${safeDesc}</p>` : ""}
        <p class="body-medium label">${media_count} media</p>
      </div>
    </div>

    <span class="material-symbols-outlined collection-arrow" aria-hidden="true">arrow_forward</span>

    <a href="${root}/pages/collections/collection_detail.html?collectionId=${encodeURIComponent(id)}&title=${encodeURIComponent(title)}" class="state-layer" aria-label="Open collection ${safeTitle}"></a>
  `;

  ripple($card);

  return $card;
};
