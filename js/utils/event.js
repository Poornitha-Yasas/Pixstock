/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Add event listener on multiple elements
 * @param {NodeList|Array} $elements
 * @param {string} eventType
 * @param {Function} callback
 */
export const addEventOnElements = function ($elements, eventType, callback) {
  $elements.forEach(($element) => $element.addEventListener(eventType, callback));
};
