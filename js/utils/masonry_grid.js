/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Initialize masonry columns
 * @param {HTMLElement} $gridContainer
 * @returns {{ $columns: HTMLElement[], columnsHeight: number[] }}
 */
export const gridInit = function ($gridContainer) {
  const $columns = [];
  const columnsHeight = [];

  const computedCols = Number(getComputedStyle($gridContainer).getPropertyValue("--column-count"));
  const columnCount = Number.isFinite(computedCols) && computedCols > 0 ? computedCols : 2;

  for (let i = 0; i < columnCount; i++) {
    const $column = document.createElement("div");
    $column.classList.add("column");
    $gridContainer.appendChild($column);
    $columns.push($column);
    columnsHeight.push(0);
  }

  return { $columns, columnsHeight };
};

/**
 * Append a card to the shortest masonry column
 * @param {HTMLElement} $card
 * @param {number[]} columnsHeight
 * @param {HTMLElement[]} $columns
 */
export const updateGrid = function ($card, columnsHeight, $columns) {
  if (!$card || !$columns.length) return;

  const minColumnHeight = Math.min(...columnsHeight);
  const minColumnIndex = columnsHeight.indexOf(minColumnHeight);

  $columns[minColumnIndex].appendChild($card);
  columnsHeight[minColumnIndex] = $columns[minColumnIndex].offsetHeight;
};
