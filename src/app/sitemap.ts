import type { MetadataRoute } from "next";
import { albums } from "@/content/gallery";
import { siteUrl } from "@/content/site";

// /sitemap.xml: every page on the site, for Google and other search engines (also linked from
// /robots.txt). New pages go here too. Each page carries the date its content last changed, so
// search engines know what to look at again: update the date when you change a page's content.
// Album pages (and the Gallery) also list their photos, so they can show up in image search.
// Hidden albums are left out automatically.

const updated = {
  home: "2026-12-01", // portfolio grid photos from the albums
  about: "2026-11-06",
  services: "2026-11-30", // new day-of, partial and full coordination prices
  license: "2026-11-19", // its own page, with Hawaii's age rule
  vendors: "2026-12-01", // officiants: Brutus La Benz in, Kalehua Featheran out
  gallery: "2026-12-01", // venues and photo credits, Katelyn + Cy and Kyllie + Kaiea added
  contact: "2026-11-23", // the site's own inquiry form
  legal: "2026-11-06",
};

// The 1600 px ready-made file of a gallery photo (scripts/gallery-images.mjs).
const photoUrl = (src: string) => `${siteUrl}${src}-1600.webp`;

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, lastModified: string, images?: string[]) => ({
    url: `${siteUrl}${path === "/" ? "" : path}`,
    lastModified,
    ...(images?.length ? { images } : {}),
  });
  return [
    page("/", updated.home),
    page("/about", updated.about),
    page("/services", updated.services),
    page("/marriage-license", updated.license),
    page("/vendors", updated.vendors),
    page("/gallery", updated.gallery, albums.map((a) => photoUrl(a.photos[0].src))),
    ...albums.map((a) => page(`/gallery/${a.slug}`, updated.gallery, a.photos.map((p) => photoUrl(p.src)))),
    page("/contact", updated.contact),
    page("/privacy-policy", updated.legal),
    page("/terms-and-conditions", updated.legal),
  ];
}
