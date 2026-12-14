/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Convert an object into a URL query string
 * @param {Object} urlObj
 * @returns {string}
 */
export const urlEncode = (urlObj = {}) => {
  const params = new URLSearchParams();
  Object.entries(urlObj).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, String(value));
    }
  });
  return params.toString();
};
