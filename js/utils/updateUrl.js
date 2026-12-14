/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

import { urlEncode } from "./urlEncode.js";

/**
 * Navigate to search/filter results URL
 * @param {Object} filterObj Filter object
 * @param {string} searchType Search type e.g. 'videos' or 'photos'
 */
export const updateUrl = (filterObj, searchType) => {
  setTimeout(() => {
    const root = window.location.origin;
    const searchQuery = urlEncode(filterObj);
    const suffix = searchQuery ? `?${searchQuery}` : "";
    window.location = `${root}/pages/${searchType}/${searchType}.html${suffix}`;
  }, 120);
};
