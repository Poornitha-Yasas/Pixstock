/**
 * @copyright Poornitha Yasas 2026
 * @author Poornitha Yasas <https://github.com/Poornitha-Yasas>
 */

"use strict";

const resolveAsset = (relativePath) => new URL(`../assets/${relativePath}`, import.meta.url).href;

const makePhotoSrc = (url, unsplashBase = null) => {
  if (unsplashBase) {
    return {
      original: `${unsplashBase}&w=2400&q=85`,
      large2x: `${unsplashBase}&w=1600&q=82`,
      large: `${unsplashBase}&w=1080&q=80`,
      medium: `${unsplashBase}&w=720&q=78`,
      small: `${unsplashBase}&w=480&q=75`,
      portrait: `${unsplashBase}&w=800&h=1200&fit=crop&q=80`,
      landscape: `${unsplashBase}&w=1200&h=800&fit=crop&q=80`,
      tiny: `${unsplashBase}&w=280&q=70`
    };
  }
  return {
    original: url,
    large2x: url,
    large: url,
    medium: url,
    small: url,
    portrait: url,
    landscape: url,
    tiny: url
  };
};

export const FALLBACK_PHOTOS = [
  {
    id: "px-101",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Elena Rostova",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#2E4746",
    alt: "Minimalist architectural facade with crisp daylight shadows",
    category: "architecture",
    size: "large",
    tags: ["architecture", "minimal", "building", "facade", "modern", "shadow", "urban"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-1.jpg"))
  },
  {
    id: "px-102",
    type: "Photo",
    width: 1600,
    height: 1100,
    photographer: "Marcus Vance",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#1F3B4D",
    alt: "Serene ocean horizon at twilight with calm turquoise ripples",
    category: "ocean",
    size: "large",
    tags: ["ocean", "sea", "water", "nature", "calm", "blue", "coastal", "landscape"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-2.jpg"))
  },
  {
    id: "px-103",
    type: "Photo",
    width: 1200,
    height: 1500,
    photographer: "Aria Lindqvist",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#3A5A40",
    alt: "Lush misty evergreen forest valley at golden sunrise",
    category: "nature",
    size: "large",
    tags: ["nature", "forest", "trees", "green", "mist", "mountain", "outdoor"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-3.jpg"))
  },
  {
    id: "px-104",
    type: "Photo",
    width: 1400,
    height: 1400,
    photographer: "Kenji Takahashi",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#8C583A",
    alt: "Warm sunlit editorial studio composition with natural textures",
    category: "minimal",
    size: "medium",
    tags: ["minimal", "warm", "editorial", "aesthetic", "interior", "texture", "studio"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-4.jpg"))
  },
  {
    id: "px-105",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Soraia Mendes",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#222938",
    alt: "Contemporary city skyline illuminated by dusk reflections",
    category: "urban",
    size: "large",
    tags: ["urban", "city", "skyline", "night", "lights", "architecture", "street"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-5.jpg"))
  },
  {
    id: "px-106",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Liam O'Connor",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#52463E",
    alt: "Natural light editorial portrait with soft shallow depth of field",
    category: "portraits",
    size: "medium",
    tags: ["portrait", "portraits", "people", "fashion", "editorial", "studio"],
    src: makePhotoSrc(resolveAsset("images/photo-banner-6.jpg"))
  },
  {
    id: "px-107",
    type: "Photo",
    width: 1200,
    height: 1500,
    photographer: "Nadia Al-Mansoor",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#2A4A53",
    alt: "Abstract fluid light refraction with emerald and teal waves",
    category: "abstract",
    size: "large",
    tags: ["abstract", "gradient", "teal", "light", "art", "wallpaper", "creative"],
    src: makePhotoSrc(resolveAsset("images/card-media-1.jpg"))
  },
  {
    id: "px-108",
    type: "Photo",
    width: 1600,
    height: 1120,
    photographer: "Devon Brooks",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#433E3B",
    alt: "Clean creative desk workspace with laptop and coffee cup",
    category: "technology",
    size: "medium",
    tags: ["technology", "workspace", "desk", "minimal", "office", "laptop", "creative"],
    src: makePhotoSrc(resolveAsset("images/card-media-2.jpg"))
  },
  {
    id: "px-109",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Clara Moreau",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#765341",
    alt: "Golden hour desert dunes sculpted by coastal wind",
    category: "nature",
    size: "large",
    tags: ["nature", "desert", "dunes", "sunset", "golden", "sand", "travel"],
    src: makePhotoSrc(resolveAsset("images/card-media-3.jpg"))
  },
  {
    id: "px-110",
    type: "Photo",
    width: 1500,
    height: 1100,
    photographer: "Tarek Haddad",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#263849",
    alt: "Geometric concrete bridge spanning calm alpine waters",
    category: "architecture",
    size: "large",
    tags: ["architecture", "bridge", "geometry", "concrete", "water", "modern"],
    src: makePhotoSrc(resolveAsset("images/card-media-4.jpg"))
  },
  {
    id: "px-111",
    type: "Photo",
    width: 1200,
    height: 1550,
    photographer: "Hana Sato",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#31493C",
    alt: "Botanical monstera leaves glistening with morning dew",
    category: "nature",
    size: "small",
    tags: ["nature", "botanical", "leaves", "green", "plant", "macro", "minimal"],
    src: makePhotoSrc(resolveAsset("images/card-media-5.jpg"))
  },
  {
    id: "px-112",
    type: "Photo",
    width: 1600,
    height: 1080,
    photographer: "Mateo Silva",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#1B2A38",
    alt: "Moody neon reflections across rain-slicked city street",
    category: "urban",
    size: "medium",
    tags: ["urban", "neon", "night", "rain", "street", "city", "cyber"],
    src: makePhotoSrc(resolveAsset("images/card-media-6.jpg"))
  },
  {
    id: "px-113",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Freya Lind",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#69777D",
    alt: "Scandinavian minimalist interior bathed in soft north light",
    category: "minimal",
    size: "medium",
    tags: ["minimal", "interior", "design", "architecture", "home", "clean"],
    src: makePhotoSrc(resolveAsset("images/card-media-7.jpg"))
  },
  {
    id: "px-114",
    type: "Photo",
    width: 1500,
    height: 1500,
    photographer: "Julian Mercer",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#4F3B5E",
    alt: "Vibrant prism light trails on deep matte studio backdrop",
    category: "abstract",
    size: "small",
    tags: ["abstract", "prism", "color", "light", "art", "purple", "studio"],
    src: makePhotoSrc(resolveAsset("images/card-media-8.jpg"))
  },
  {
    id: "px-115",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Amara Okafor",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#1E4D5C",
    alt: "Aerial view of turquoise coastal cliffs and crashing foam",
    category: "ocean",
    size: "large",
    tags: ["ocean", "aerial", "coast", "beach", "water", "travel", "nature"],
    src: makePhotoSrc(resolveAsset("images/card-media-9.jpg"))
  },
  {
    id: "px-116",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Viktor Novak",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#3B3734",
    alt: "Classic monochrome architectural staircase spiral from below",
    category: "architecture",
    size: "medium",
    tags: ["architecture", "spiral", "stairs", "minimal", "monochrome", "geometry"],
    src: makePhotoSrc(resolveAsset("images/card-media-10.jpg"))
  },
  {
    id: "px-117",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Ines Kowalski",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#2E4F4F",
    alt: "Curated gallery moodboard with sculptural ceramics and foliage",
    category: "minimal",
    size: "medium",
    tags: ["minimal", "gallery", "ceramic", "art", "design", "still life"],
    src: makePhotoSrc(resolveAsset("images/collection-banner-1.jpg"))
  },
  {
    id: "px-118",
    type: "Photo",
    width: 1200,
    height: 1500,
    photographer: "Theo Laurent",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#7D5A44",
    alt: "Warm golden hour silhouette against dramatic canyon ridges",
    category: "nature",
    size: "large",
    tags: ["nature", "canyon", "sunset", "warm", "travel", "adventure"],
    src: makePhotoSrc(resolveAsset("images/collection-banner-3.jpg"))
  },
  {
    id: "px-119",
    type: "Photo",
    width: 1400,
    height: 1400,
    photographer: "Zara Patel",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#2C3E50",
    alt: "Precision studio macro of brushed aluminum and optical glass",
    category: "technology",
    size: "small",
    tags: ["technology", "macro", "glass", "metal", "hardware", "minimal"],
    src: makePhotoSrc(resolveAsset("images/collection-banner-4.jpg"))
  },
  {
    id: "px-120",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Lucas Bennett",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#1B4332",
    alt: "Alpine lake mirroring snow-dusted mountain peaks at dawn",
    category: "nature",
    size: "large",
    tags: ["nature", "mountains", "lake", "reflection", "landscape", "travel"],
    src: makePhotoSrc(
      resolveAsset("images/photo-banner-3.jpg"),
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop"
    )
  },
  {
    id: "px-121",
    type: "Photo",
    width: 1200,
    height: 1600,
    photographer: "Sofia Rossi",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#2B3A42",
    alt: "Modern curved glass tower reflecting clear morning sky",
    category: "architecture",
    size: "large",
    tags: ["architecture", "glass", "building", "sky", "modern", "urban"],
    src: makePhotoSrc(
      resolveAsset("images/photo-banner-1.jpg"),
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop"
    )
  },
  {
    id: "px-122",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Noah Lindholm",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#0F3D4C",
    alt: "Deep azure ocean swell captured from above in crisp detail",
    category: "ocean",
    size: "large",
    tags: ["ocean", "waves", "blue", "water", "aerial", "nature"],
    src: makePhotoSrc(
      resolveAsset("images/photo-banner-2.jpg"),
      "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop"
    )
  },
  {
    id: "px-123",
    type: "Photo",
    width: 1200,
    height: 1500,
    photographer: "Maya Chen",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#1C1F26",
    alt: "Minimal developer workstation with ambient monitor glow",
    category: "technology",
    size: "medium",
    tags: ["technology", "coding", "desk", "setup", "minimal", "dark"],
    src: makePhotoSrc(
      resolveAsset("images/card-media-2.jpg"),
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop"
    )
  },
  {
    id: "px-124",
    type: "Photo",
    width: 1600,
    height: 1067,
    photographer: "Oliver Grant",
    photographer_url: "https://github.com/Poornitha-Yasas",
    avg_color: "#3D2C2E",
    alt: "Atmospheric evening avenue in Tokyo with glowing signage",
    category: "urban",
    size: "large",
    tags: ["urban", "city", "tokyo", "night", "street", "travel", "lights"],
    src: makePhotoSrc(
      resolveAsset("images/photo-banner-5.jpg"),
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop"
    )
  }
];

const makeVideoFiles = (url, width, height) => [
  {
    id: `${width}x${height}-hd`,
    quality: "hd",
    file_type: "video/mp4",
    width,
    height,
    link: url
  },
  {
    id: `${width}x${height}-sd`,
    quality: "sd",
    file_type: "video/mp4",
    width: Math.min(width, 720),
    height: Math.min(height, 720),
    link: url
  }
];

export const FALLBACK_VIDEOS = [
  {
    id: "pxv-201",
    type: "Video",
    width: 720,
    height: 960,
    duration: 14,
    image: resolveAsset("images/photo-banner-2.jpg"),
    user: { name: "Marcus Vance", url: "https://github.com/Poornitha-Yasas" },
    alt: "Slow motion coastal waves rolling over dark volcanic sand",
    category: "ocean",
    size: "medium",
    tags: ["ocean", "waves", "water", "nature", "calm", "aerial"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-1.mp4"), 720, 960)
  },
  {
    id: "pxv-202",
    type: "Video",
    width: 720,
    height: 1280,
    duration: 18,
    image: resolveAsset("images/photo-banner-3.jpg"),
    user: { name: "Aria Lindqvist", url: "https://github.com/Poornitha-Yasas" },
    alt: "Morning mist drifting through sunlit pine woodland",
    category: "nature",
    size: "large",
    tags: ["nature", "forest", "trees", "mist", "morning", "vertical"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-2.mp4"), 720, 1280)
  },
  {
    id: "pxv-203",
    type: "Video",
    width: 1280,
    height: 720,
    duration: 12,
    image: resolveAsset("images/photo-banner-5.jpg"),
    user: { name: "Soraia Mendes", url: "https://github.com/Poornitha-Yasas" },
    alt: "Urban timelapse of golden sunset transitioning into city lights",
    category: "urban",
    size: "large",
    tags: ["urban", "city", "timelapse", "night", "traffic", "architecture"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-3.mp4"), 1280, 720)
  },
  {
    id: "pxv-204",
    type: "Video",
    width: 720,
    height: 1280,
    duration: 15,
    image: resolveAsset("images/card-media-1.jpg"),
    user: { name: "Nadia Al-Mansoor", url: "https://github.com/Poornitha-Yasas" },
    alt: "Liquid metallic ink swirling in smooth abstract macro motion",
    category: "abstract",
    size: "medium",
    tags: ["abstract", "ink", "motion", "fluid", "art", "macro"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-4.mp4"), 720, 1280)
  },
  {
    id: "pxv-205",
    type: "Video",
    width: 1280,
    height: 720,
    duration: 21,
    image: resolveAsset("images/card-media-9.jpg"),
    user: { name: "Amara Okafor", url: "https://github.com/Poornitha-Yasas" },
    alt: "Aerial drone flight gliding along emerald mountain ridges",
    category: "nature",
    size: "large",
    tags: ["nature", "aerial", "drone", "mountains", "landscape", "travel"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-5.mp4"), 1280, 720)
  },
  {
    id: "pxv-206",
    type: "Video",
    width: 1280,
    height: 720,
    duration: 11,
    image: resolveAsset("images/photo-banner-1.jpg"),
    user: { name: "Elena Rostova", url: "https://github.com/Poornitha-Yasas" },
    alt: "Architectural light play shifting across minimalist gallery walls",
    category: "architecture",
    size: "medium",
    tags: ["architecture", "minimal", "light", "shadows", "modern"],
    video_files: makeVideoFiles(resolveAsset("videos/video-banner-6.mp4"), 1280, 720)
  },
  {
    id: "pxv-207",
    type: "Video",
    width: 720,
    height: 960,
    duration: 16,
    image: resolveAsset("images/collection-banner-1.jpg"),
    user: { name: "Ines Kowalski", url: "https://github.com/Poornitha-Yasas" },
    alt: "Editorial studio motion reel with soft botanical shadows",
    category: "minimal",
    size: "small",
    tags: ["minimal", "editorial", "studio", "botanical", "aesthetic"],
    video_files: makeVideoFiles(resolveAsset("videos/collection-banner-2.mp4"), 720, 960)
  },
  {
    id: "pxv-208",
    type: "Video",
    width: 1280,
    height: 720,
    duration: 19,
    image: resolveAsset("images/card-media-2.jpg"),
    user: { name: "Devon Brooks", url: "https://github.com/Poornitha-Yasas" },
    alt: "Creative studio desk workflow in crisp natural daylight",
    category: "technology",
    size: "medium",
    tags: ["technology", "workspace", "creative", "design", "office"],
    video_files: makeVideoFiles(resolveAsset("videos/collection-banner-5.mp4"), 1280, 720)
  },
  {
    id: "pxv-209",
    type: "Video",
    width: 1280,
    height: 720,
    duration: 24,
    image: resolveAsset("images/card-media-6.jpg"),
    user: { name: "Mateo Silva", url: "https://github.com/Poornitha-Yasas" },
    alt: "Atmospheric evening street lights and smooth bokeh motion",
    category: "urban",
    size: "large",
    tags: ["urban", "night", "bokeh", "lights", "city", "cinematic"],
    video_files: makeVideoFiles(resolveAsset("videos/collection-banner-6.mp4"), 1280, 720)
  }
];

export const FALLBACK_COLLECTIONS = [
  {
    id: "pxc-minimal-arch",
    title: "Minimalist Architecture",
    description: "Clean lines, geometric forms, and modern facades.",
    media_count: 14,
    photos_count: 11,
    videos_count: 3,
    tags: ["architecture", "minimal"]
  },
  {
    id: "pxc-golden-nature",
    title: "Golden Hour Landscapes",
    description: "Misty forests, alpine lakes, and sunlit desert dunes.",
    media_count: 18,
    photos_count: 14,
    videos_count: 4,
    tags: ["nature", "ocean"]
  },
  {
    id: "pxc-urban-motion",
    title: "Urban After Dark",
    description: "Neon reflections, city skylines, and nocturnal energy.",
    media_count: 12,
    photos_count: 9,
    videos_count: 3,
    tags: ["urban", "technology"]
  },
  {
    id: "pxc-coastal-calm",
    title: "Coastal Calm",
    description: "Turquoise horizons, aerial cliffs, and tranquil ocean swells.",
    media_count: 15,
    photos_count: 12,
    videos_count: 3,
    tags: ["ocean", "nature"]
  },
  {
    id: "pxc-creative-studio",
    title: "Creative Workspaces",
    description: "Editorial studios, minimal desks, and precision hardware.",
    media_count: 11,
    photos_count: 8,
    videos_count: 3,
    tags: ["technology", "minimal"]
  },
  {
    id: "pxc-abstract-light",
    title: "Abstract Light & Color",
    description: "Fluid motion, prism refractions, and bold textures.",
    media_count: 10,
    photos_count: 8,
    videos_count: 2,
    tags: ["abstract"]
  },
  {
    id: "pxc-editorial-portraits",
    title: "Editorial Portraits",
    description: "Natural light storytelling and contemporary fashion studies.",
    media_count: 9,
    photos_count: 7,
    videos_count: 2,
    tags: ["portraits", "minimal"]
  },
  {
    id: "pxc-botanical-textures",
    title: "Botanical Textures",
    description: "Lush foliage, organic details, and serene green palettes.",
    media_count: 13,
    photos_count: 10,
    videos_count: 3,
    tags: ["nature", "minimal"]
  }
];

/**
 * Helper to compute RGB distance between two hex colors
 */
const hexToRgb = (hex) => {
  if (!hex || typeof hex !== "string") return null;
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return null;
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
};

const colorDistance = (hexA, hexB) => {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return 999;
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};

const getOrientation = (width, height) => {
  if (!width || !height) return "landscape";
  const ratio = width / height;
  if (ratio > 1.12) return "landscape";
  if (ratio < 0.88) return "portrait";
  return "square";
};

export const filterFallbackMedia = (items, params = {}) => {
  const query = (params.query || "").trim().toLowerCase();
  const orientation = (params.orientation || "").trim().toLowerCase();
  const size = (params.size || "").trim().toLowerCase();
  const color = (params.color || "").trim().toLowerCase();

  let result = [...items];

  if (query && query !== "all") {
    const terms = query.split(/\s+/).filter(Boolean);
    const matched = result.filter((item) => {
      const haystack = [
        item.alt,
        item.category,
        item.photographer,
        item.user?.name,
        ...(item.tags || [])
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return terms.some((t) => haystack.includes(t));
    });
    result = matched.length > 0 ? matched : result.slice(0, 8);
  }

  if (orientation) {
    const byOrientation = result.filter(
      (item) => getOrientation(item.width, item.height) === orientation
    );
    if (byOrientation.length > 0) result = byOrientation;
  }

  if (size) {
    const bySize = result.filter((item) => item.size === size);
    if (bySize.length > 0) result = bySize;
  }

  if (color && color.startsWith("#")) {
    result.sort((a, b) => colorDistance(a.avg_color, color) - colorDistance(b.avg_color, color));
  }

  return result;
};

export const paginate = (items, page = 1, perPage = 20) => {
  const p = Math.max(1, Number(page) || 1);
  const pp = Math.max(1, Number(perPage) || 20);
  const start = (p - 1) * pp;
  return {
    slice: items.slice(start, start + pp),
    page: p,
    per_page: pp,
    total_results: items.length
  };
};

export const getFallbackCollectionMedia = (collectionId) => {
  const collection = FALLBACK_COLLECTIONS.find((c) => c.id === collectionId);
  const tags = collection ? collection.tags : ["nature", "architecture"];

  const photos = FALLBACK_PHOTOS.filter(
    (p) => tags.includes(p.category) || p.tags.some((t) => tags.includes(t))
  );
  const videos = FALLBACK_VIDEOS.filter(
    (v) => tags.includes(v.category) || v.tags.some((t) => tags.includes(t))
  );

  const combined = [];
  const maxLen = Math.max(photos.length, videos.length);
  for (let i = 0; i < maxLen; i++) {
    if (photos[i]) combined.push(photos[i]);
    if (videos[i]) combined.push(videos[i]);
  }
  return combined.length > 0 ? combined : [...FALLBACK_PHOTOS.slice(0, 8), ...FALLBACK_VIDEOS.slice(0, 4)];
};
