import type { Album } from "@/content/gallery";
import { vendorCategories } from "@/content/vendors";

// Any of her preferred vendors (Red Ring Studio is listed under Videographers).
const vendors = vendorCategories.flatMap((c) => c.vendors);

// An album's "<place> · Photos by <photographer> · 56 photos" line, on the Gallery page and each album page.
// A photographer from her preferred vendors links to their own website (new tab).
export function AlbumCredit({ album }: { album: Album }) {
  const url = vendors.find((v) => v.name === album.credit)?.url;
  return (
    <p className="text-meta text-pretty text-ink/70">
      {/* Each "·" stays on the same line as the item after it, so no line ends on a dot. */}
      {album.place}{" "}
      {album.credit && (
        <>
          <span className="whitespace-nowrap">
            · Photos by{" "}
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" className="link-draw font-medium text-gold-deep">
                {album.credit}
              </a>
            ) : (
              album.credit
            )}
          </span>{" "}
        </>
      )}
      <span className="whitespace-nowrap">· {album.photos.length} photos</span>
    </p>
  );
}
