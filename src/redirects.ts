import type { NextConfig } from "next";

type Redirect = Awaited<ReturnType<NonNullable<NextConfig["redirects"]>>>[number];

// Every address on her old Wix site that the new site doesn't have, sent to its new home, so
// Google results, bookmarks and links from other sites keep working once the domain moves here.
// Full inventory and reasoning: content/old-site/pages.md.

// Pages with a clear new home: permanent (308), so Google moves their ranking over.
const pages: Redirect[] = [
  { source: "/about-5", destination: "/about", permanent: true },
  { source: "/about-3-1", destination: "/gallery", permanent: true },
  { source: "/packages", destination: "/services", permanent: true },
  { source: "/news-all", destination: "/vendors", permanent: true },
  { source: "/team-1", destination: "/vendors", permanent: true },
  { source: "/form-submitted", destination: "/contact", permanent: true },
  { source: "/copy-of-terms-and-conditions", destination: "/privacy-policy", permanent: true },
];

// Her blog isn't moving to the new site (user decision, 2026-11-06): each post goes to the page
// closest to its topic, permanently (308). Their text stays saved in content/old-site/blog/.
const blog: Redirect[] = [
  { source: "/blog", destination: "/", permanent: true },
  {
    source: "/post/hawaii-wedding-permits-in-2026-what-destination-couples-actually-need-to-know",
    destination: "/marriage-license",
    permanent: true,
  },
  {
    source: "/post/how-to-plan-a-hawaii-elopement-in-2027-a-5-step-guide-for-mainland-couples",
    destination: "/services#elopement",
    permanent: true,
  },
  {
    source: "/post/aimsleigh-carter-an-intimate-lanikuhonua-elopement-in-paradise",
    destination: "/gallery",
    permanent: true,
  },
  // The other posts (and any post added later) are about planning and coordination.
  { source: "/post/:slug", destination: "/services", permanent: true },
  { source: "/blog/:path*", destination: "/", permanent: true },
];

// Gallery albums taken down (Yanicke, 2026-11-19: only two photos each), sent to the gallery.
const removedAlbums: Redirect[] = [
  { source: "/gallery/chaeli-ryan", destination: "/gallery", permanent: true },
  { source: "/gallery/serena-bradley", destination: "/gallery", permanent: true },
];

// Always on: they only apply on whatever domain serves this site, so they can't touch her Wix
// site, and nothing needs switching on when the domain moves here.
// Albums hidden for now (user, 2026-12-01), sent to the gallery. Temporary (307), so search
// engines keep the address in case the album comes back.
const hiddenAlbums: Redirect[] = [{ source: "/gallery/more-love-stories", destination: "/gallery", permanent: false }];

export const oldSiteRedirects: Redirect[] = [...pages, ...blog, ...removedAlbums, ...hiddenAlbums];
