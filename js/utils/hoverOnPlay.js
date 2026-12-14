/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

export const hoverOnPlay = function ($card) {
  const $cardVideo = $card.querySelector("[data-video]");
  const $cardBadge = $card.querySelector("[data-card-badge]");
  if (!$cardVideo || !$cardBadge) return;

  let isPlaying = false;
  let playTimeout;

  $card.addEventListener("pointerover", function () {
    playTimeout = setTimeout(() => {
      $cardBadge.style.display = "none";
      $cardVideo
        .play()
        .then(() => {
          isPlaying = true;
        })
        .catch(() => {
          isPlaying = false;
        });
    }, 350);
  });

  $card.addEventListener("pointerout", function () {
    if (playTimeout) clearTimeout(playTimeout);
    $cardBadge.style.display = "grid";
    if (isPlaying) {
      $cardVideo.pause();
      isPlaying = false;
    }
  });
};
