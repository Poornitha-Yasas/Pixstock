# Pixstock

A sleek, gallery-grade stock media web application for discovering, previewing, filtering, and saving high-resolution stock photos, HD videos, and curated collections.

## Features

- **Resilient Media Engine**: Connects to the live Pexels API with automatic timeout protection and seamlessly falls back to a built-in curated library of high-resolution photos, local HD videos, and themed collections — ensuring zero broken or blank pages even when API rate limits are reached.
- **Responsive Masonry Gallery**: Fluid 2–4 column masonry layout across mobile, tablet, desktop, and ultra-wide displays.
- **Instant Lightbox & Full Detail Views**: Quick-preview any photo or video in a high-contrast gallery lightbox with metadata pills, direct download, and favorite controls, or open the dedicated detail page with multi-resolution download menus and similar media recommendations.
- **Smart Search & Filtering**: Search across photos and videos with persisted search history, interactive category chips, and orientation, size, and color filters.
- **Persistent Favorites & Theme**: Save favorite photos and videos in `localStorage` and switch seamlessly between crisp Light and Dark themes (persisted in `localStorage` with system preference detection).
- **Zero Build Dependencies**: Pure semantic HTML5, modern CSS custom properties, and modular ES6 JavaScript.

## Project Structure

```text
Pixstock/
├── index.html                  # Home showcase (banners, featured photos, videos & collections)
├── favicon.svg                 # Adaptive light/dark geometric PX brand icon
├── css/
│   └── style.css               # Design tokens, responsive layout, lightbox & component styles
├── js/
│   ├── api_configure.js        # Pexels API client with timeout & curated fallback
│   ├── fallback_data.js        # Built-in curated photos, videos, collections & client-side filters
│   ├── app.js                  # Home page gallery & category chip controller
│   ├── lightbox.js             # High-contrast media preview lightbox modal
│   ├── photo_card.js           # Photo masonry card component
│   ├── video_card.js           # Video masonry card component with hover-to-play
│   ├── collection_card.js      # Collection card component
│   ├── favorite.js             # LocalStorage favorites manager & toast feedback
│   ├── filter.js               # Orientation, size & color filter controller
│   ├── search.js               # Search bar, type segment & persisted search history
│   ├── theme.js                # Persistent light/dark theme toggle
│   ├── global.js               # Header scroll state, mobile navigation & URL filter hydration
│   ├── menu.js                 # Dropdown menu component
│   ├── segment_btn.js          # Segmented control component
│   └── utils/                  # Masonry grid, URL encode/decode, ripple & hover-play utilities
├── pages/
│   ├── photos/                 # Photos explorer & photo detail pages
│   ├── videos/                 # Videos explorer & video detail pages
│   ├── collections/            # Collections index & collection detail pages
│   └── favorite/               # Saved favorites gallery
└── assets/
    ├── images/                 # Curated photographic banners & gallery media
    └── videos/                 # Curated HD video clips
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Poornitha-Yasas/Pixstock.git
   cd Pixstock
   ```
2. Serve the project with any static server (required for ES modules):
   ```bash
   npx serve .
   ```
   Or open with VS Code **Live Server** and visit `http://localhost:3000`.

## Author

**Poornitha Yasas** — [GitHub](https://github.com/Poornitha-Yasas)

## License

This project is licensed under the [MIT License](./LICENSE).
