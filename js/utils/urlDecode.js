/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Convert a URL query string into a plain object
 * @param {string} urlString
 * @returns {Object}
 */
export const urlDecode = (urlString = "") => {
  if (!urlString) return {};
  const params = new URLSearchParams(urlString);
  const result = {};
  for (const [key, value] of params.entries()) {
    result[key] = value;
  }
  return result;
};
