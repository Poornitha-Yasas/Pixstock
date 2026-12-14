/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { urlEncode } from "./utils/urlEncode.js";
import {
  FALLBACK_PHOTOS,
  FALLBACK_VIDEOS,
  FALLBACK_COLLECTIONS,
  filterFallbackMedia,
  paginate,
  getFallbackCollectionMedia
} from "./fallback_data.js";

const API_KEY = "cfnEDD0M9CRWCQCKqjVAhcpFSuLgziRRX0AyX38eGwY1tNsJe0AsLKDs";
const FETCH_TIMEOUT_MS = 4500;

const headers = new Headers();
headers.append("Authorization", API_KEY);

const root = {
  default: "https://api.pexels.com/v1/",
  videos: "https://api.pexels.com/videos/"
};

/**
 * Fetch data from Pexels API with timeout and automatic curated fallback
 * @param {string} url Fetch URL
 * @param {Function} successCallback Success callback
 * @param {Function} fallbackFactory Returns fallback payload when API is unavailable
 */
const fetchData = async function (url, successCallback, fallbackFactory) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(url, { headers, signal: controller.signal });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      if (data && typeof data === "object") {
        successCallback(data);
        return;
      }
    }
  } catch {
    clearTimeout(timeoutId);
  }

  if (typeof fallbackFactory === "function") {
    successCallback(fallbackFactory());
  }
};

/**
 * Look up a saved favorite by type and id if present in localStorage
 */
const findInFavorites = (type, id) => {
  try {
    const raw = window.localStorage.getItem("favorite");
    if (!raw) return null;
    const fav = JSON.parse(raw);
    return fav?.[type]?.[id] || null;
  } catch {
    return null;
  }
};

export const client = {
  photos: {
    search(parameters = {}, callback) {
      const url = `${root.default}search?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const filtered = filterFallbackMedia(FALLBACK_PHOTOS, parameters);
        const { slice, page, per_page, total_results } = paginate(
          filtered,
          parameters.page,
          parameters.per_page
        );
        return { photos: slice, page, per_page, total_results, isFallback: true };
      });
    },

    curated(parameters = {}, callback) {
      const url = `${root.default}curated?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const { slice, page, per_page, total_results } = paginate(
          FALLBACK_PHOTOS,
          parameters.page,
          parameters.per_page
        );
        return { photos: slice, page, per_page, total_results, isFallback: true };
      });
    },

    detail(id, callback) {
      const strId = String(id || "");
      const localMatch = FALLBACK_PHOTOS.find((p) => String(p.id) === strId);
      if (localMatch) {
        callback(localMatch);
        return;
      }

      fetchData(`${root.default}photos/${encodeURIComponent(strId)}`, callback, () => {
        return findInFavorites("photos", strId) || FALLBACK_PHOTOS[0];
      });
    }
  },

  videos: {
    search(parameters = {}, callback) {
      const url = `${root.videos}search?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const filtered = filterFallbackMedia(FALLBACK_VIDEOS, parameters);
        const { slice, page, per_page, total_results } = paginate(
          filtered,
          parameters.page,
          parameters.per_page
        );
        return { videos: slice, page, per_page, total_results, isFallback: true };
      });
    },

    popular(parameters = {}, callback) {
      const url = `${root.videos}popular?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const { slice, page, per_page, total_results } = paginate(
          FALLBACK_VIDEOS,
          parameters.page,
          parameters.per_page
        );
        return { videos: slice, page, per_page, total_results, isFallback: true };
      });
    },

    detail(id, callback) {
      const strId = String(id || "");
      const localMatch = FALLBACK_VIDEOS.find((v) => String(v.id) === strId);
      if (localMatch) {
        callback(localMatch);
        return;
      }

      fetchData(`${root.videos}videos/${encodeURIComponent(strId)}`, callback, () => {
        return findInFavorites("videos", strId) || FALLBACK_VIDEOS[0];
      });
    }
  },

  collections: {
    featured(parameters = {}, callback) {
      const url = `${root.default}collections/featured?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const { slice, page, per_page, total_results } = paginate(
          FALLBACK_COLLECTIONS,
          parameters.page,
          parameters.per_page
        );
        return { collections: slice, page, per_page, total_results, isFallback: true };
      });
    },

    detail(id, parameters = {}, callback) {
      const strId = String(id || "");
      if (strId.startsWith("pxc-")) {
        const media = getFallbackCollectionMedia(strId);
        const { slice, page, per_page, total_results } = paginate(
          media,
          parameters.page,
          parameters.per_page
        );
        callback({ id: strId, media: slice, page, per_page, total_results, isFallback: true });
        return;
      }

      const url = `${root.default}collections/${encodeURIComponent(strId)}?${urlEncode(parameters)}`;
      fetchData(url, callback, () => {
        const media = getFallbackCollectionMedia(strId);
        const { slice, page, per_page, total_results } = paginate(
          media,
          parameters.page,
          parameters.per_page
        );
        return { id: strId, media: slice, page, per_page, total_results, isFallback: true };
      });
    }
  }
};
