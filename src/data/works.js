/**
 * poster — image in /public/works/ or external URL
 * preview — optional muted loop for hover (desktop)
 * video — local mp4/webm for seamless lightbox (preferred over embed)
 * url — original platform link / YouTube
 * span — 12-col grid span on desktop
 */
export const works = [
  {
    id: "fonts-motion",
    title: { ru: "Fonts + Motion", en: "Fonts + Motion" },
    tag: { ru: "Motion", en: "Motion" },
    poster: "/works/fonts-motion.jpg",
    preview: null,
    video: "/works/fonts-motion.mp4",
    url: null,
    vertical: true,
    span: 7,
  },
  {
    id: "qwiz-ny",
    title: { ru: "Qwiz NY", en: "Qwiz NY" },
    tag: { ru: "Квиз", en: "Quiz" },
    poster: "/works/qwiz-ny-cover.webp",
    preview: null,
    video: "https://github.com/huanmrvz/huanmrvz.github.io/releases/download/portfolio-media-v1/qwiz_NY.mp4",
    url: null,
    vertical: true,
    span: 5,
  },
  {
    id: "glidex",
    title: { ru: "Glidex", en: "Glidex" },
    tag: { ru: "Reel", en: "Reel" },
    poster: "/works/glidex.png",
    preview: "/works/glidex-prewiew.mp4",
    video: "/works/glidex.mp4",
    url: "https://www.instagram.com/reel/DbGSFgFhdCK/",
    vertical: true,
    span: 5,
  },
  {
    id: "hair-care",
    title: { ru: "Hair Care", en: "Hair Care — Shampoo Ad" },
    tag: { ru: "Реклама", en: "Commercial" },
    poster: "/works/hair_care_prew.jpg",
    preview: null,
    video: "/works/hair_care.mp4",
    url: null,
    vertical: true,
    span: 5,
  },
  {
    id: "svoya-igra",
    title: { ru: "Своя игра", en: "Jeopardy" },
    tag: { ru: "Квиз", en: "Quiz" },
    poster: null,
    preview: null,
    video: "https://raw.githubusercontent.com/huanmrvz/huanmrvz.github.io/main/%D1%81%D0%B2%D0%BE%D1%8F%20%D0%B8%D0%B3%D1%80%D0%B0%20%D0%BD%D0%B3_2_compressed.mp4",
    url: null,
    vertical: true,
    span: 5,
  },
  {
    id: "burger-cut",
    title: { ru: "Burger Cut", en: "Burger Cut" },
    tag: { ru: "Стиль", en: "Style" },
    poster: "/works/burger-cut.png",
    preview: null,
    video: "/works/burger-cut.mp4",
    url: "https://www.tiktok.com/@huanmrvz/video/7661282048660868373",
    span: 8,
  },
];

export function toEmbedUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const id = u.searchParams.get("v");
      if (id) return `https://www.youtube.com/embed/${id}`;
    }
    if (u.hostname === "youtu.be") {
      return `https://www.youtube.com/embed/${u.pathname.slice(1)}`;
    }
    if (u.hostname.includes("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      if (id) return `https://player.vimeo.com/video/${id}`;
    }
    if (u.hostname.includes("tiktok.com")) {
      const match = u.pathname.match(/\/video\/(\d+)/);
      if (match) return `https://www.tiktok.com/embed/v2/${match[1]}`;
    }
    if (u.hostname.includes("instagram.com")) {
      const match = u.pathname.match(/\/(reel|p|tv)\/([^/?]+)/);
      if (match) return `https://www.instagram.com/${match[1]}/${match[2]}/embed`;
    }
  } catch {
    /* ignore */
  }
  return null;
}

export function isVerticalWork(workOrFlag) {
  if (typeof workOrFlag === "boolean") return workOrFlag;
  if (workOrFlag?.vertical) return true;
  const embed = workOrFlag?.embed;
  return Boolean(
    embed &&
      (embed.includes("tiktok.com") || embed.includes("instagram.com")),
  );
}
