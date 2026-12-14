/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

const $HTML = document.documentElement;
const THEME_KEY = "pixstock_theme";

const getInitialTheme = () => {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

const applyTheme = (theme) => {
  $HTML.dataset.theme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage access errors
  }
};

applyTheme(getInitialTheme());

const toggleTheme = () => {
  const current = $HTML.dataset.theme === "dark" ? "dark" : "light";
  applyTheme(current === "dark" ? "light" : "dark");
};

window.addEventListener("DOMContentLoaded", () => {
  const $themeBtn = document.querySelector("[data-theme-toggler]");
  if ($themeBtn) {
    $themeBtn.addEventListener("click", toggleTheme);
  }
});
