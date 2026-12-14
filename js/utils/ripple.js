/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

/**
 * Add material ripple feedback to an interactive element
 * @param {HTMLElement} $rippleElem
 */
export const ripple = function ($rippleElem) {
  if (!$rippleElem) return;

  $rippleElem.addEventListener("pointerdown", function (e) {
    e.stopImmediatePropagation();

    const $ripple = document.createElement("div");
    $ripple.classList.add("ripple");

    this.appendChild($ripple);

    const removeRipple = () => {
      $ripple.animate(
        { opacity: 0 },
        { fill: "forwards", duration: 200 }
      );
      setTimeout(() => $ripple.remove(), 400);
    };

    this.addEventListener("pointerup", removeRipple, { once: true });
    this.addEventListener("pointerleave", removeRipple, { once: true });

    const isNotIconButton = !this.classList.contains("icon-btn");

    if (isNotIconButton) {
      const rippleSize = Math.max(this.clientWidth, this.clientHeight);
      $ripple.style.top = `${e.layerY}px`;
      $ripple.style.left = `${e.layerX}px`;
      $ripple.style.width = `${rippleSize}px`;
      $ripple.style.height = `${rippleSize}px`;
    }
  });
};
