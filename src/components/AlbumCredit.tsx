import type { Album } from "@/content/gallery";
import { vendorCategories } from "@/content/vendors";

const photographers = vendorCategories.find((c) => c.id === "photographers")?.vendors ?? [];

// An album's "Photos by <photographer> · 56 photos" line, on the Gallery page and each album page.
// A photographer from her preferred vendors links to their own website (new tab).
export function AlbumCredit({ album }: { album: Album }) {
  const url = photographers.find((v) => v.name === album.credit)?.url;
  return (
    <p className="text-meta text-ink/70">
      {album.credit && (
        <>
          Photos by{" "}
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer" className="link-draw font-medium text-gold-deep">
              {album.credit}
            </a>
          ) : (
            album.credit
          )}
          {" · "}
        </>
      )}
      {album.photos.length} photos
    </p>
  );
}
